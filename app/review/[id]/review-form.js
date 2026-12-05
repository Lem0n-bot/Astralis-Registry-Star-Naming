'use client';

/**
 * The review form itself. Split out of page.js because this is the only part
 * that needs to be interactive — the surrounding page stays a server component
 * so the token is verified before anything renders.
 *
 * The rating arrives pre-selected when the customer tapped a star in the email,
 * so the fast path is: open, type nothing, press send.
 */
import { useState } from 'react';

const C = {
  gold: '#D9B96C',
  goldBright: '#F2DCA2',
  star: '#F2ECDD',
  mute: '#99A2C4',
  dim: '#6E7799',
  serif: "'Cormorant Garamond', Georgia, 'Times New Roman', serif",
  sans: "'Outfit', -apple-system, Segoe UI, Roboto, Helvetica, Arial, sans-serif",
};

const LABELS = ['', 'Not good', 'Could be better', 'Good', 'Great', 'Perfect'];

const ERRORS = {
  invalid_link: 'This review link is no longer valid. Please open the link in your email again.',
  invalid_rating: 'Please choose a rating from one to five stars.',
  too_many_attempts: 'That has been sent a few times already. Please try again in an hour.',
  not_recorded: 'We could not save that just now. Please try again in a moment.',
};
const FALLBACK = 'Something went wrong. Please try again, or email hello@astralisregistry.com.';

const field = {
  width: '100%', boxSizing: 'border-box', background: 'rgba(255,255,255,.04)',
  border: '1px solid rgba(217,185,108,0.22)', borderRadius: 12, color: C.star,
  font: `15px ${C.sans}`, padding: '12px 14px', outline: 'none',
};
const label = { display: 'block', fontSize: 11, letterSpacing: 2, textTransform: 'uppercase', color: C.mute, margin: '18px 0 7px' };

export default function ReviewForm({ orderId, token, initialRating = 0, existing = null }) {
  const [rating, setRating] = useState(initialRating || existing?.rating || 0);
  const [hover, setHover] = useState(0);
  const [headline, setHeadline] = useState(existing?.headline || '');
  const [body, setBody] = useState(existing?.body || '');
  const [name, setName] = useState(existing?.name || '');
  const [publish, setPublish] = useState(existing ? !!existing.publish : true);
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    if (!rating) {
      setError('Please choose a rating first.');
      return;
    }
    setStatus('sending');
    setError('');
    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ orderId, token, rating, headline, body, name, publish }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) throw new Error(data.error || 'send_failed');
      setStatus('done');
    } catch (err) {
      setStatus('error');
      setError(ERRORS[err?.message] || FALLBACK);
    }
  }

  if (status === 'done') {
    return (
      <div style={{ textAlign: 'center', padding: '14px 0 4px' }}>
        <div style={{ fontSize: 30, color: C.gold, letterSpacing: 4 }}>{'★'.repeat(rating)}</div>
        <h2 style={{ fontFamily: C.serif, fontSize: 26, fontWeight: 500, margin: '16px 0 10px' }}>Thank you.</h2>
        <p style={{ color: C.mute, fontSize: 15, lineHeight: 1.65, margin: 0 }}>
          {rating <= 2
            ? 'We are sorry this fell short. Someone will read what you wrote and get back to you — you can also reply to the email that brought you here.'
            : 'Your words genuinely help the next person decide. We read every one of them.'}
        </p>
        <a
          href="/"
          style={{ display: 'inline-block', marginTop: 22, padding: '12px 26px', borderRadius: 999, border: '1px solid rgba(217,185,108,0.4)', color: C.star, textDecoration: 'none', fontSize: 14 }}
        >
          Return to Astralis
        </a>
      </div>
    );
  }

  const shown = hover || rating;
  const busy = status === 'sending';

  return (
    <form onSubmit={submit}>
      <div role="radiogroup" aria-label="Rating out of five" style={{ textAlign: 'center', margin: '6px 0 2px' }}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button
            key={n}
            type="button"
            role="radio"
            aria-checked={rating === n}
            aria-label={`${n} out of 5`}
            onClick={() => { setRating(n); setError(''); }}
            onMouseEnter={() => setHover(n)}
            onMouseLeave={() => setHover(0)}
            onFocus={() => setHover(n)}
            onBlur={() => setHover(0)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer', padding: '0 5px',
              fontSize: 40, lineHeight: 1.1,
              color: n <= shown ? C.goldBright : 'rgba(255,255,255,.17)',
              transition: 'color .18s, transform .18s',
              transform: n <= shown ? 'scale(1.04)' : 'none',
            }}
          >
            {'★'}
          </button>
        ))}
        <div style={{ height: 18, marginTop: 4, fontSize: 12, letterSpacing: 1.5, textTransform: 'uppercase', color: shown ? C.gold : 'transparent' }}>
          {LABELS[shown] || ' '}
        </div>
      </div>

      <label style={label} htmlFor="rv-headline">In a few words</label>
      <input
        id="rv-headline" style={field} value={headline} maxLength={120} disabled={busy}
        placeholder="A gift that actually landed" onChange={(e) => setHeadline(e.target.value)}
      />

      <label style={label} htmlFor="rv-body">Your review</label>
      <textarea
        id="rv-body" style={{ ...field, minHeight: 130, resize: 'vertical', lineHeight: 1.6 }}
        value={body} maxLength={4000} disabled={busy}
        placeholder="What was the occasion, and how did it go over?"
        onChange={(e) => setBody(e.target.value)}
      />

      <label style={label} htmlFor="rv-name">Your name (optional)</label>
      <input
        id="rv-name" style={field} value={name} maxLength={80} disabled={busy}
        placeholder="Shown with your review if you let us publish it" onChange={(e) => setName(e.target.value)}
      />

      <label style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginTop: 18, fontSize: 13, lineHeight: 1.55, color: C.mute, cursor: 'pointer' }}>
        <input type="checkbox" checked={publish} disabled={busy} onChange={(e) => setPublish(e.target.checked)} style={{ marginTop: 3, accentColor: C.gold }} />
        <span>Astralis may publish this review, with the name above. Leave it unticked to send it privately to the team.</span>
      </label>

      {error ? (
        <p role="alert" style={{ color: '#FF9B9B', fontSize: 13, lineHeight: 1.55, margin: '16px 0 0' }}>{error}</p>
      ) : null}

      <button
        type="submit"
        disabled={busy}
        style={{
          width: '100%', marginTop: 22, padding: '14px 26px', borderRadius: 999, border: 'none',
          background: busy ? 'rgba(217,185,108,.35)' : `linear-gradient(135deg, ${C.goldBright}, ${C.gold})`,
          color: '#1a1405', fontFamily: C.sans, fontSize: 15, fontWeight: 600,
          cursor: busy ? 'default' : 'pointer',
        }}
      >
        {busy ? 'Sending…' : existing ? 'Update my review' : 'Send my review'}
      </button>

      <p style={{ color: C.dim, fontSize: 12, lineHeight: 1.6, textAlign: 'center', margin: '14px 0 0' }}>
        We never publish your email address.
      </p>
    </form>
  );
}
