/**
 * The review request sent half an hour after an order is delivered, and the
 * owner's copy of whatever the customer writes back.
 *
 * The request deliberately reuses ./order-email.js's frame, background and
 * greeting: the customer saw that message thirty minutes earlier, so this one
 * has to read as the same sender rather than as a marketing blast. The five
 * stars are links, each carrying its own rating, so the common case — a happy
 * customer who taps five — opens the form already answered and needs one more
 * click to finish.
 */
import { BG_URL, esc, greetingName } from './order-email';

const STAR = '&#9733;';

/** The star row: five links into the form, each pre-selecting its own rating. */
function starRow(reviewUrl) {
  const join = reviewUrl.includes('?') ? '&' : '?';
  const cells = [1, 2, 3, 4, 5]
    .map(
      (n) => `<td align="center" style="padding:0 5px;">
        <a href="${esc(reviewUrl + join + 'rating=' + n)}" title="${n} out of 5" style="display:inline-block;font-size:30px;line-height:1;color:#D9B96C;text-decoration:none;">${STAR}</a>
      </td>`
    )
    .join('');
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 auto;"><tr>${cells}</tr></table>`;
}

/**
 * @param {object} order  fulfilled order snapshot (orderNo, email, items)
 * @param {{reviewUrl:string}} opts
 */
export function reviewRequestHtml(order, opts = {}) {
  const reviewUrl = opts.reviewUrl || '';
  const name = greetingName(order.email);
  const items = order.items || [];
  const plural = items.length > 1;
  // Name their star(s) back to them — it is the reason they bought, and it is
  // what makes this read as a note about their order rather than a form.
  const starNames = items
    .map((it) => it.name)
    .filter(Boolean)
    .slice(0, 3)
    .map(esc)
    .join(', ');

  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="color-scheme" content="dark">
<title>How did we do?</title></head>
<body style="margin:0;padding:0;background-color:#070917;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#070917;">
  <tr><td align="center" background="${BG_URL}" style="padding:32px 16px;background-color:#070917;background-image:url('${BG_URL}');background-repeat:no-repeat;background-position:top center;background-size:cover;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;background:rgba(13,17,40,0.82);border:1px solid rgba(217,185,108,0.22);border-radius:18px;overflow:hidden;">
      <tr><td align="center" style="padding:34px 28px 6px 28px;">
        <div style="font-family:'Cormorant Garamond',Georgia,serif;font-size:26px;font-weight:600;letter-spacing:2px;color:#D9B96C;">ASTRALIS</div>
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#99A2C4;margin-top:6px;">Celestial Registry</div>
      </td></tr>
      <tr><td align="center" style="padding:18px 32px 2px 32px;font-family:'Cormorant Garamond',Georgia,serif;font-size:24px;color:#F2ECDD;">How did we do?</td></tr>
      <tr><td align="left" style="padding:12px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#C9D0E6;">
        Dear ${esc(name)},<br><br>
        Thank you for naming ${starNames ? `<b style="color:#F2ECDD;">${starNames}</b>` : plural ? 'your stars' : 'your star'}.
        We are a small registry, and a few honest words from you help the next person decide whether to trust us with their gift.
      </td></tr>
      <tr><td align="center" style="padding:22px 32px 6px 32px;">
        ${starRow(reviewUrl)}
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1px;color:#6E7799;margin-top:10px;">Tap a star to begin &middot; takes about a minute</div>
      </td></tr>
      ${
        reviewUrl
          ? `<tr><td align="center" style="padding:16px 32px 22px 32px;">
        <a href="${esc(reviewUrl)}" style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:600;color:#1a1405;text-decoration:none;background:linear-gradient(135deg,#F2DCA2,#D9B96C);padding:13px 30px;border-radius:999px;">Write a review</a>
      </td></tr>`
          : ''
      }
      ${
        order.orderNo
          ? `<tr><td align="center" style="padding:0 32px 10px 32px;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#6E7799;">Order ${esc(order.orderNo)}</td></tr>`
          : ''
      }
      <tr><td align="center" style="padding:0 32px 26px 32px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#6E7799;">
        Something not right? Reply to this email and a human will read it.
      </td></tr>
      <tr><td align="center" style="padding:16px 32px;border-top:1px solid rgba(255,255,255,0.06);font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1px;color:#6E7799;">
        Astralis Celestial Registry &middot; astralisregistry.com
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}

/**
 * The owner's copy of a submitted review. Light template, matching the "new
 * order" notification, because both land in the same inbox. A low rating is
 * banded red so an unhappy customer is impossible to scroll past.
 * @param {{orderId:string, rating:number, headline:string, body:string, name:string, publish:boolean, submittedAt:number}} review
 * @param {object|null} order  the order snapshot, when the store could supply one
 */
export function reviewNotificationHtml(review, order) {
  const rating = Math.max(1, Math.min(5, Number(review.rating) || 0));
  const band =
    rating >= 4
      ? { bg: '#e7f6ee', color: '#1f7a4d', label: 'Happy customer' }
      : rating === 3
        ? { bg: '#fbf2dc', color: '#9a6a00', label: 'Lukewarm — worth a reply' }
        : { bg: '#fdecec', color: '#b91c1c', label: 'UNHAPPY — reply today' };
  const stars = `${STAR.repeat(rating)}<span style="color:#c8cde0;">${STAR.repeat(5 - rating)}</span>`;
  const when = new Date(review.submittedAt || Date.now()).toLocaleString('en-AU', { timeZone: 'Australia/Sydney' });
  const row = (label, value) => `
    <tr>
      <td style="padding:7px 16px 7px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#6E7799;white-space:nowrap;vertical-align:top;">${esc(label)}</td>
      <td style="padding:7px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#0b1020;">${value}</td>
    </tr>`;

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:24px;background:#f4f5fa;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e3e6f0;border-radius:14px;overflow:hidden;">
    <tr><td style="padding:20px 26px;background:#0b1020;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#D9B96C;">Astralis &middot; New review</div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:24px;color:#D9B96C;margin-top:6px;letter-spacing:3px;">${stars}</div>
    </td></tr>
    <tr><td style="padding:13px 26px;background:${band.bg};">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;letter-spacing:.4px;color:${band.color};">${rating} / 5 &middot; ${esc(band.label)}</div>
    </td></tr>
    <tr><td style="padding:18px 26px 6px;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
        ${row('Order', order && order.orderNo ? `<b>${esc(order.orderNo)}</b>` : esc(review.orderId))}
        ${row('From', esc(review.name || '(no name given)'))}
        ${row(
          'Email',
          order && order.email ? `<a href="mailto:${esc(order.email)}" style="color:#0b1020;">${esc(order.email)}</a>` : '&mdash;'
        )}
        ${row('Publishable', review.publish ? '<b>Yes</b> — they agreed to it being shown on the site' : 'No — keep this private')}
        ${row('Left', esc(when))}
      </table>
    </td></tr>
    ${
      review.headline
        ? `<tr><td style="padding:12px 26px 0;font-family:'Cormorant Garamond',Georgia,serif;font-size:21px;color:#0b1020;">&ldquo;${esc(review.headline)}&rdquo;</td></tr>`
        : ''
    }
    ${
      review.body
        ? `<tr><td style="padding:10px 26px 24px;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.65;color:#0b1020;white-space:pre-wrap;background:#f7f8fc;border:1px solid #e3e6f0;border-radius:10px;padding:14px 16px;">${esc(review.body)}</div>
    </td></tr>`
        : `<tr><td style="padding:10px 26px 24px;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#6E7799;">They left a rating and no comment.</td></tr>`
    }
  </table>
</body></html>`;
}
