'use client';

/**
 * The contact form on /contact.
 *
 * Mirrors the handler wired to the in-page overlay in public/index.html: it
 * POSTs { name, email, message } to /api/contact, which relays to the support
 * inbox via Resend. Order number and subject are folded into the message body
 * because the API accepts only those three fields — keep this in step with
 * app/api/contact/route.js if that contract changes.
 */
import { useState } from 'react';

const SUPPORT = 'help.astralis@gmail.com';

export default function ContactForm() {
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState(null); // { kind: 'ok' | 'err', text }

  async function onSubmit(e) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const name = String(f.get('name') || '').trim();
    const email = String(f.get('email') || '').trim();
    const message = String(f.get('message') || '').trim();
    const order = String(f.get('order') || '').trim();
    const subject = String(f.get('subject') || '').trim();

    if (!name || !email || !message) {
      setStatus({ kind: 'err', text: 'Please fill in your name, email and message.' });
      return;
    }

    const header = [
      subject && `Subject: ${subject}`,
      order && `Order number: ${order}`,
    ].filter(Boolean);
    const body = header.length ? `${header.join('\n')}\n\n${message}` : message;

    const form = e.currentTarget;
    setSending(true);
    setStatus(null);
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message: body }),
      });
      if (!r.ok) throw new Error('send_failed');
      form.reset();
      setStatus({
        kind: 'ok',
        text: `Message sent to ${SUPPORT} — we typically reply within 1–2 business days.`,
      });
    } catch {
      setStatus({ kind: 'err', text: `Couldn’t send right now — please email ${SUPPORT} directly.` });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <h2>Send us a message</h2>
      <form onSubmit={onSubmit} noValidate>
        <div className="field">
          <label htmlFor="cf-name">Full name</label>
          <input id="cf-name" name="name" type="text" autoComplete="name" required />
        </div>
        <div className="field">
          <label htmlFor="cf-email">Email address</label>
          <input id="cf-email" name="email" type="email" autoComplete="email" required />
        </div>
        <div className="field">
          <label htmlFor="cf-order">Order number (optional)</label>
          <input id="cf-order" name="order" type="text" placeholder="e.g. AST-ORD-58291" />
        </div>
        <div className="field">
          <label htmlFor="cf-subject">Subject</label>
          <input id="cf-subject" name="subject" type="text" />
        </div>
        <div className="field">
          <label htmlFor="cf-msg">Message</label>
          <textarea id="cf-msg" name="message" rows={5} required />
        </div>
        <button className="btn-gold" type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Send Message'}
        </button>
        <div className={`form-status${status ? ' ' + status.kind : ''}`} role="status" aria-live="polite">
          {status?.text || ''}
        </div>
      </form>

      <div className="support-note">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D9B96C" strokeWidth="1.6" aria-hidden="true">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
        Our support team typically responds within 1–2 business days.
      </div>
    </>
  );
}
