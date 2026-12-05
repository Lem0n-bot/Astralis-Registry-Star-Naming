/**
 * GET /review/:id?token=…[&rating=N]  — the review form.
 *
 * Reached from the request emailed 30 minutes after an order is delivered. The
 * order's signed (HMAC) token is the credential, the same way the order portal
 * works: holding a real confirmation email is the proof, and nobody has to make
 * an account to leave a review.
 *
 * A valid token is enough on its own. The snapshot is read only to personalise
 * the page and to pre-fill a review they already left, so an unreachable store
 * costs some polish and never the ability to leave the review.
 */
import { verifyToken } from '../../lib/ids.js';
import { getOrder as getSnapshot, getReview } from '../../lib/store.js';
import ReviewForm from './review-form.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
// Reads the store; a framework-cached response would serve one customer's
// snapshot to the next (see lib/store.js on cached store commands).
export const fetchCache = 'force-no-store';
export const metadata = { title: 'Leave a review · Astralis', robots: { index: false, follow: false } };

const C = {
  gold: '#D9B96C',
  star: '#F2ECDD',
  mute: '#99A2C4',
  serif: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
  sans: "'Outfit', -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
};

const page = {
  minHeight: '100svh', margin: 0, padding: '40px 16px', boxSizing: 'border-box',
  background: 'radial-gradient(900px 600px at 70% 8%, rgba(123,92,240,.16), transparent 60%), #070917',
  fontFamily: C.sans, color: C.star,
};
const card = {
  width: 'min(560px, 100%)', margin: '0 auto',
  background: 'linear-gradient(180deg,#10142E,#0A0D20)', border: '1px solid rgba(217,185,108,0.22)',
  borderRadius: 20, padding: '34px 26px', boxShadow: '0 40px 110px rgba(0,0,0,.6)',
};

function Wordmark() {
  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ fontFamily: C.serif, fontSize: 26, fontWeight: 600, letterSpacing: 2, color: C.gold }}>ASTRALIS</div>
      <div style={{ fontSize: 11, letterSpacing: 3, textTransform: 'uppercase', color: C.mute, marginTop: 6 }}>Celestial Registry</div>
    </div>
  );
}

export default async function ReviewPage({ params, searchParams }) {
  const id = params?.id || '';
  const token = searchParams?.token || '';

  if (!verifyToken(id, token)) {
    return (
      <main style={page}>
        <div style={{ ...card, textAlign: 'center' }}>
          <Wordmark />
          <h1 style={{ fontFamily: C.serif, fontSize: 28, fontWeight: 500, margin: '22px 0 10px' }}>This link can’t be opened.</h1>
          <p style={{ color: C.mute, fontSize: 15, lineHeight: 1.6 }}>
            The link may be incomplete or expired. Please use the button in the email we sent you, or write to{' '}
            <a href="mailto:hello@astralisregistry.com" style={{ color: C.gold }}>hello@astralisregistry.com</a>.
          </p>
          <a href="/" style={{ display: 'inline-block', marginTop: 20, padding: '12px 26px', borderRadius: 999, border: '1px solid rgba(217,185,108,0.4)', color: C.star, textDecoration: 'none' }}>Return to Astralis</a>
        </div>
      </main>
    );
  }

  // Enrichment only — both of these are null when the store is down.
  const [order, existing] = await Promise.all([
    getSnapshot(id).catch(() => null),
    getReview(id).catch(() => null),
  ]);

  const r = parseInt(searchParams?.rating, 10);
  const initialRating = Number.isInteger(r) && r >= 1 && r <= 5 ? r : 0;

  const names = (order?.items || []).map((it) => it.name).filter(Boolean);
  const subject =
    names.length === 1 ? names[0] : names.length > 1 ? `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}` : '';

  return (
    <main style={page}>
      <div style={card}>
        <Wordmark />
        <h1 style={{ fontFamily: C.serif, fontSize: 29, fontWeight: 500, margin: '22px 0 8px', textAlign: 'center' }}>
          {existing ? 'Change your review' : 'How did we do?'}
        </h1>
        <p style={{ color: C.mute, fontSize: 15, lineHeight: 1.65, textAlign: 'center', margin: '0 0 22px' }}>
          {subject ? (
            <>
              You named <span style={{ color: C.star }}>{subject}</span>. Tell us honestly how it went — it is the only
              thing the next person has to go on.
            </>
          ) : (
            'Tell us honestly how it went — it is the only thing the next person has to go on.'
          )}
        </p>
        <ReviewForm orderId={id} token={token} initialRating={initialRating} existing={existing} />
      </div>
      {order?.orderNo ? (
        <p style={{ textAlign: 'center', color: '#6E7799', fontSize: 12, marginTop: 18 }}>Order {order.orderNo}</p>
      ) : null}
    </main>
  );
}
