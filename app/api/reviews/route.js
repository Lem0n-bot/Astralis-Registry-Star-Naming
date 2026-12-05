/**
 * POST /api/reviews
 * Body: { orderId, token, rating, headline, body, name, publish }
 *
 * Receives the review left from the link emailed 30 minutes after an order is
 * delivered (see lib/fulfill.js → scheduleReviewRequest). The order's signed
 * token is the credential, exactly as it is for the no-login portal: only
 * someone holding a real confirmation email can review an order, and nobody has
 * to make an account to do it.
 *
 * A review is "captured" if it reached EITHER the durable store or the owner's
 * inbox. Only when both fail does this report an error, because that is the
 * only case where the customer has typed something that nothing kept.
 */
import { Resend } from 'resend';
import { verifyToken } from '../../lib/ids.js';
import { getOrder as getSnapshot, putReview, incrWithTtl, countOnce } from '../../lib/store.js';
import { reviewNotificationHtml } from '../../lib/review-email.js';
import { ENV, isResendConfigured } from '../../lib/env.js';
import { withRetry } from '../../lib/retry.js';
import { log, errFields } from '../../lib/log.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
// This route reads and writes the store; a framework-cached response would make
// a repeated command never reach the database (see lib/store.js on probes).
export const fetchCache = 'force-no-store';

const STR = (v, max) => String(v == null ? '' : v).trim().slice(0, max);
/** Submissions allowed per order per hour. The token is unguessable, so this is
 *  only here so a leaked link cannot be used to flood the owner's inbox. */
const MAX_PER_HOUR = 5;

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return Response.json({ error: 'bad_request' }, { status: 400 });
  }

  const orderId = STR(body.orderId, 64);
  const token = STR(body.token, 128);
  if (!orderId || !verifyToken(orderId, token)) {
    log.warn('review.rejected', { orderId: orderId || null, reason: 'invalid_token' });
    return Response.json({ error: 'invalid_link' }, { status: 403 });
  }

  const rating = Number(body.rating);
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
    return Response.json({ error: 'invalid_rating' }, { status: 400 });
  }

  const hits = await incrWithTtl(`review:${orderId}`, 3600);
  if (hits > MAX_PER_HOUR) {
    log.warn('review.rate_limited', { orderId, hits });
    return Response.json({ error: 'too_many_attempts' }, { status: 429 });
  }

  const review = {
    orderId,
    rating,
    headline: STR(body.headline, 120),
    body: STR(body.body, 4000),
    name: STR(body.name, 80),
    publish: !!body.publish,
    submittedAt: Date.now(),
  };

  // Best-effort enrichment: the order number and the buyer's address make the
  // owner's copy useful. An unreachable store answers null, and the review is
  // still recorded and sent — it just carries the raw order id.
  const order = await getSnapshot(orderId);

  // `ok` follows lib/store.js's contract: true when the store accepted it under
  // whatever mode it is in (durable KV, or memory when no KV is configured at
  // all — the documented local-dev mode), false when a configured store refused
  // or could not be reached.
  const stored = await putReview(review).catch((err) => {
    log.error('review.store_failed', { orderId, ...errFields(err) });
    return { ok: false, durable: false };
  });

  // One review per order, so the count is claimed per order id: editing a
  // review overwrites it and must not count twice. Only a stored review counts
  // — an emailed-but-unstored one is in the owner's inbox, not in the registry.
  const counted = stored.ok ? await countOnce(`review:${orderId}`, { reviews: 1 }) : { counted: false };

  const notified = await notifyOwner(review, order);

  log.info('review.received', {
    orderId,
    orderNo: (order && order.orderNo) || null,
    rating,
    publish: review.publish,
    hasComment: !!review.body,
    durable: !!stored.durable,
    counted: !!counted.counted,
    notified,
  });

  // Nothing kept it and nobody was told: say so, so the page can ask them to
  // try again rather than thanking them for something that vanished.
  if (!stored.ok && notified !== 'sent') {
    return Response.json({ error: 'not_recorded' }, { status: 502 });
  }

  return Response.json({ ok: true });
}

/** Email the owner the review. Retried, and never fatal on its own.
 *  @returns {Promise<'sent'|'failed'|'skipped'>} */
async function notifyOwner(review, order) {
  if (!isResendConfigured() || !ENV.ORDER_NOTIFY_EMAIL) return 'skipped';
  const label = (order && order.orderNo) || review.orderId;
  try {
    const resend = new Resend(ENV.RESEND_API_KEY);
    await withRetry(
      async () => {
        const r = await resend.emails.send({
          from: ENV.RESEND_FROM,
          to: ENV.ORDER_NOTIFY_EMAIL,
          // Reply goes straight to the customer, which matters most when the
          // rating is low and the subject line is asking for a reply today.
          ...(order && order.email ? { replyTo: order.email } : {}),
          subject: `${review.rating}/5 review · ${label}${review.rating <= 2 ? ' · NEEDS A REPLY' : ''}`,
          html: reviewNotificationHtml(review, order),
        });
        if (r && r.error) throw new Error(r.error.message || 'resend_error');
        return r;
      },
      { tries: 3, baseDelayMs: 600 }
    );
    return 'sent';
  } catch (err) {
    log.error('review.notify_failed', { orderId: review.orderId, ...errFields(err) });
    return 'failed';
  }
}
