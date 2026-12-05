/**
 * Order-confirmation email — on-brand, table-based, fully inline CSS for broad
 * client compatibility (Gmail / Outlook / Apple Mail). The full-resolution PDF
 * certificates are attached to the message; this body adds a personalised
 * greeting, an order summary, a preview + download link per star, and a button
 * to the no-login order portal where everything can be re-downloaded.
 */
import { formatMoney, orderDiscount, PROMO } from './catalog';

// Shared with ./review-email.js so the two messages cannot drift apart — the
// customer sees them half an hour apart and they have to look like one sender.
export const BG_URL = 'https://astralisregistry.com/email-bg.png';
export const esc = (s) =>
  String(s == null ? '' : s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const PKG_NAMES = { standard: 'Standard', premium: 'Premium', ultimate: 'Ultimate Gift' };

// Derive a friendly first name from the buyer's email (we don't collect a name).
export function greetingName(email) {
  const local = String(email || '').split('@')[0] || '';
  const word = local.replace(/[._-]+/g, ' ').trim().split(' ')[0] || '';
  if (!word || /\d/.test(word) || word.length < 2) return 'customer';
  return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
}

function summaryRow(it) {
  const coords = [it.star?.ra, it.star?.dec].filter(Boolean).join('  ');
  return `
  <tr>
    <td style="padding:14px 0;border-top:1px solid rgba(255,255,255,0.08);">
      <div style="font-family:'Cormorant Garamond',Georgia,serif;font-size:20px;color:#F2ECDD;">${esc(it.name)}</div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#99A2C4;margin-top:3px;">
        ${esc(PKG_NAMES[it.pkg] || it.pkg)} &middot; ${esc(it.theme === 'ivory' ? 'Ivory' : 'Midnight')} finish${
    it.star?.id ? ` &middot; ${esc(it.star.id)}` : ''
  }${it.cons ? ` &middot; ${esc(it.cons)}` : ''}
      </div>
      ${coords ? `<div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;color:#6E7799;margin-top:2px;">${esc(coords)}</div>` : ''}
    </td>
    <td align="right" style="padding:14px 0;border-top:1px solid rgba(255,255,255,0.08);font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#C9D0E6;white-space:nowrap;">
      ${
        it.discountCents
          ? `<span style="text-decoration:line-through;color:#6E7799;">${formatMoney(it.priceCents, '')}</span><br><span style="color:#9FF0B9;">Free</span>`
          : formatMoney(it.priceCents, '')
      }
    </td>
  </tr>`;
}

/**
 * The promo line of the receipt. Printed between the items and the total so the
 * customer can see what came off, rather than being shown a number smaller than
 * the prices above it with no explanation.
 */
function discountRow(order) {
  const off = orderDiscount(order);
  if (!off) return '';
  return `
  <tr>
    <td style="padding:13px 0 0 0;border-top:1px solid rgba(255,255,255,0.08);font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#9FF0B9;">${esc(PROMO.label)}</td>
    <td align="right" style="padding:13px 0 0 0;border-top:1px solid rgba(255,255,255,0.08);font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#9FF0B9;white-space:nowrap;">&minus;${esc(formatMoney(off, ''))}</td>
  </tr>`;
}

// One certificate card: framed preview image + a gold "Download PDF" button.
// Both are optional — a certificate issued by hand has no hosted preview and no
// download route, only the attachment, so the card degrades to a plain label
// rather than rendering a broken image and a dead link.
function certCard(c) {
  const preview = c.pngUrl
    ? `
        <td width="116" valign="top" style="padding:12px;">
          <img src="${esc(c.pngUrl)}" width="100" alt="Certificate for ${esc(c.name)}" style="display:block;width:100px;height:auto;border-radius:8px;border:1px solid rgba(217,185,108,0.3);" />
        </td>`
    : '';
  const button = c.pdfUrl
    ? `
          <a href="${esc(c.pdfUrl)}" style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:600;color:#1a1405;text-decoration:none;background:linear-gradient(135deg,#F2DCA2,#D9B96C);padding:9px 16px;border-radius:999px;">Download certificate (PDF)</a>`
    : `
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#C9D0E6;">Attached to this email as a high-resolution PDF.</div>`;
  return `
  <tr><td style="padding:10px 0;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:rgba(255,255,255,0.03);border:1px solid rgba(217,185,108,0.22);border-radius:14px;">
      <tr>${preview}
        <td valign="middle" style="padding:12px 14px 12px ${preview ? '0' : '14px'};">
          <div style="font-family:'Cormorant Garamond',Georgia,serif;font-size:19px;color:#F2ECDD;">${esc(c.name)}</div>
          <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1px;color:#99A2C4;margin:3px 0 10px;">Certificate ${esc(c.certId)}</div>${button}
        </td>
      </tr>
    </table>
  </td></tr>`;
}

// Standard ($39) is digital-only; Premium ($79) and Ultimate ($139) are printed
// and posted (Ultimate is framed + gift-boxed + priority).
const PHYSICAL_PKGS = new Set(['premium', 'ultimate']);

/**
 * Classify an order's fulfilment so the owner instantly knows whether anything
 * has to be printed and shipped. Mixed carts resolve to the most involved action.
 * @returns {{digitalOnly:boolean, needsShip:boolean, hasPriority:boolean, subject:string, banner:string, color:string, bg:string}}
 */
export function orderFulfilment(order) {
  const items = order.items || [];
  const hasPriority = items.some((it) => it.pkg === 'ultimate');
  const needsShip = items.some((it) => PHYSICAL_PKGS.has(it.pkg));
  if (!needsShip) return { digitalOnly: true, needsShip: false, hasPriority, subject: 'Digital only · no shipping', banner: 'DIGITAL ONLY — nothing to print or post', color: '#1f7a4d', bg: '#e7f6ee' };
  if (hasPriority) return { digitalOnly: false, needsShip: true, hasPriority: true, subject: 'PRIORITY ship', banner: 'PRIORITY — print, frame & post (gift box)', color: '#6b21a8', bg: '#f3e9fb' };
  return { digitalOnly: false, needsShip: true, hasPriority: false, subject: 'Print & ship', banner: 'PRINT & SHIP this order', color: '#9a6a00', bg: '#fbf2dc' };
}

/**
 * What the buyer should expect next, worded to match the promises already made
 * on the site (FAQ "How quickly will the gift arrive?" and the Shipping page):
 * digital within minutes, printed dispatched within 1–2 business days with
 * tracked Australian shipping, Ultimate prioritised. Keep these in sync — this
 * is a commitment to a paying customer, not marketing copy.
 */
export function deliveryEstimate(order) {
  const f = orderFulfilment(order);
  if (f.digitalOnly) {
    return {
      heading: 'Delivered instantly',
      body: 'Your certificate is attached to this email as a high-resolution PDF — there is nothing to wait for. Print it at home, or keep the download link handy.',
    };
  }
  if (f.hasPriority) {
    return {
      heading: 'Dispatch: 1–2 business days (priority)',
      body: 'Your digital certificate is attached and ready now. Your framed keepsake and gift box are prioritised in production and dispatched within 1–2 business days, with tracked shipping across Australia. We will email your tracking number as soon as it ships.',
    };
  }
  return {
    heading: 'Dispatch: 1–2 business days',
    body: 'Your digital certificate is attached and ready now. Your printed keepsake is produced and dispatched within 1–2 business days, with tracked shipping across Australia. We will email your tracking number as soon as it ships.',
  };
}

function itemFulfilment(pkg) {
  if (pkg === 'ultimate') return { label: 'Framed · gift box · priority', color: '#6b21a8', bg: '#f3e9fb' };
  if (pkg === 'premium') return { label: 'Printed · post', color: '#9a6a00', bg: '#fbf2dc' };
  return { label: 'Digital only', color: '#1f7a4d', bg: '#e7f6ee' };
}

/**
 * Internal "new order" notification for the registry owner — a single scannable
 * summary with the buyer's name, phone, full delivery address and the purchased
 * items. A coloured banner + per-item tags make the fulfilment action obvious:
 * digital-only orders need nothing posted; Premium/Ultimate must be printed and
 * shipped. Sent to ENV.ORDER_NOTIFY_EMAIL, separate from the customer's email.
 * The rendered certificates are attached to this message (and linked below) so
 * printing can start straight from the inbox without hunting for files.
 * @param {object} order  fulfilled order snapshot (email, delivery, items, totals)
 * @param {{certificates?:Array<{certId,name,pdfUrl,pngUrl}>, portalUrl?:string}} [opts]
 */
export function fulfillmentNotificationHtml(order, opts = {}) {
  const certs = opts.certificates || [];
  const portalUrl = opts.portalUrl || '';
  // Operational warning banner, e.g. "the durable store was unreachable, replay
  // this order once it is back". The customer's own receipt never carries it.
  const notice = opts.notice || '';
  const d = order.delivery || {};
  const f = orderFulfilment(order);
  const when = new Date(order.paidAt || order.createdAt || Date.now()).toLocaleString('en-AU', { timeZone: 'Australia/Sydney' });
  const addr = [d.address1, d.address2, [d.suburb, d.city].filter(Boolean).join(', '), [d.state, d.postcode].filter(Boolean).join(' '), d.country]
    .filter(Boolean)
    .map(esc)
    .join('<br>');
  const row = (label, value) => `
    <tr>
      <td style="padding:7px 16px 7px 0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#6E7799;white-space:nowrap;vertical-align:top;">${esc(label)}</td>
      <td style="padding:7px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.5;color:#0b1020;">${value}</td>
    </tr>`;
  const items = order.items
    .map((it) => {
      const coords = [it.star?.ra, it.star?.dec].filter(Boolean).join('   ');
      const t = itemFulfilment(it.pkg);
      return `<li style="margin-bottom:12px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#0b1020;">
        <b>${esc(it.name)}</b> — ${esc(PKG_NAMES[it.pkg] || it.pkg)} &middot; ${esc(it.theme === 'ivory' ? 'Ivory' : 'Midnight')}${it.star?.id ? ` &middot; ${esc(it.star.id)}` : ''}${it.cons ? ` &middot; ${esc(it.cons)}` : ''}
        <span style="display:inline-block;margin-left:4px;padding:1px 9px;border-radius:999px;font-size:11px;font-weight:bold;background:${t.bg};color:${t.color};">${esc(t.label)}</span>
        ${it.discountCents ? '<span style="display:inline-block;margin-left:4px;padding:1px 9px;border-radius:999px;font-size:11px;font-weight:bold;background:#e7f6ee;color:#1f7a4d;">FREE</span>' : ''}
        ${coords ? `<br><span style="color:#6E7799;font-size:12px;">${esc(coords)}</span>` : ''}
      </li>`;
    })
    .join('');

  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="color-scheme" content="light"></head>
<body style="margin:0;padding:24px;background:#f4f5fa;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e3e6f0;border-radius:14px;overflow:hidden;">
    <tr><td style="padding:20px 26px;background:#0b1020;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:#D9B96C;">Astralis &middot; New order</div>
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:21px;color:#ffffff;margin-top:5px;">${esc(order.orderNo)} &middot; ${esc(formatMoney(order.totalCents, order.currency))}</div>
      ${
        orderDiscount(order)
          ? `<div style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#9FF0B9;margin-top:4px;">${esc(PROMO.label)} &middot; &minus;${esc(formatMoney(orderDiscount(order), ''))} (still print and post every star below)</div>`
          : ''
      }
    </td></tr>
    <tr><td style="padding:13px 26px;background:${f.bg};">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:bold;letter-spacing:.4px;color:${f.color};">${f.digitalOnly ? '&#10003; ' : '&#10148; '}${f.banner}</div>
    </td></tr>
    ${
      notice
        ? `<tr><td style="padding:12px 26px;background:#FFF4E5;border-top:1px solid #F0D9B5;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.55;color:#7C4A03;">&#9888; ${esc(notice)}</div>
    </td></tr>`
        : ''
    }
    <tr><td style="padding:18px 26px 6px;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#99A2C4;margin-bottom:6px;">${f.digitalOnly ? 'Customer' : 'Ship to'}</div>
      <table role="presentation" cellpadding="0" cellspacing="0" border="0">
        ${row('Name', '<b>' + esc(d.name || '&mdash;') + '</b>')}
        ${row('Address', addr || '&mdash;')}
        ${row('Phone', d.phone ? `<a href="tel:${esc(d.phone)}" style="color:#0b1020;text-decoration:none;">${esc(d.phone)}</a>` : '&mdash;')}
        ${row('Email', `<a href="mailto:${esc(order.email)}" style="color:#0b1020;">${esc(order.email)}</a>`)}
        ${row('Placed', esc(when))}
      </table>
    </td></tr>
    <tr><td style="padding:14px 26px 6px;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#99A2C4;margin-bottom:8px;">Items (${order.items.length})</div>
      <ul style="margin:0;padding-left:18px;">${items}</ul>
    </td></tr>
    ${
      certs.length
        ? `<tr><td style="padding:8px 26px 24px;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1.5px;text-transform:uppercase;color:#99A2C4;margin-bottom:8px;">Print files${f.digitalOnly ? '' : ' &middot; attached to this email'}</div>
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
        ${certs
          .map(
            (c) => `<tr>
          <td style="padding:6px 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#0b1020;border-top:1px solid #e3e6f0;">
            <b>${esc(c.name)}</b> <span style="color:#6E7799;font-size:11px;">${esc(c.certId)}</span>
          </td>
          <td align="right" style="padding:6px 0;border-top:1px solid #e3e6f0;white-space:nowrap;">
            <a href="${esc(c.pdfUrl)}" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:bold;color:#0b1020;">PDF</a>
            ${c.pngUrl ? `&nbsp;&middot;&nbsp;<a href="${esc(c.pngUrl)}" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#6E7799;">PNG</a>` : ''}
          </td></tr>`
          )
          .join('')}
      </table>
      ${portalUrl ? `<div style="margin-top:12px;"><a href="${esc(portalUrl)}" style="font-family:Arial,Helvetica,sans-serif;font-size:12px;color:#6E7799;">Open full order &rarr;</a></div>` : ''}
    </td></tr>`
        : `<tr><td style="padding:8px 26px 24px;">
      <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#b91c1c;font-family:Arial,Helvetica,sans-serif;">&#9888; No certificate was rendered for this order — check the function logs before printing.</div>
    </td></tr>`
    }
  </table>
</body></html>`;
}

/**
 * @param {object} order
 * @param {{certificates?:Array<{certId,name,pngUrl,pdfUrl}>, portalUrl?:string,
 *   certViewUrl?:string, manual?:boolean}} [opts]
 *   `manual` is for a certificate issued by hand from /admin/certificate: there
 *   is no payment, no order number, no delivery address and no order portal, so
 *   the receipt blocks are dropped rather than printed with empty or zero
 *   values. Everything else — branding, layout, the attached PDF — is identical,
 *   because this is the email a customer already recognises.
 */
export function orderConfirmationHtml(order, opts = {}) {
  const certificates = opts.certificates || [];
  const manual = !!opts.manual;
  const portalUrl = opts.portalUrl || '';
  const viewUrl = opts.certViewUrl || portalUrl;   // client-rendered viewer (falls back to portal)
  const name = greetingName(order.email);
  const d = order.delivery || {};
  const addr = [d.address1, d.address2, [d.suburb, d.city].filter(Boolean).join(', '), [d.state, d.postcode].filter(Boolean).join(' '), d.country]
    .filter(Boolean)
    .map(esc)
    .join('<br>');
  const plural = order.items.length > 1;
  const est = deliveryEstimate(order);

  return `<!doctype html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><meta name="color-scheme" content="dark">
<title>Your Astralis certificates are ready</title></head>
<body style="margin:0;padding:0;background-color:#070917;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#070917;">
  <tr><td align="center" background="${BG_URL}" style="padding:32px 16px;background-color:#070917;background-image:url('${BG_URL}');background-repeat:no-repeat;background-position:top center;background-size:cover;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;width:100%;background:rgba(13,17,40,0.82);border:1px solid rgba(217,185,108,0.22);border-radius:18px;overflow:hidden;">
      <tr><td align="center" style="padding:34px 28px 6px 28px;">
        <div style="font-family:'Cormorant Garamond',Georgia,serif;font-size:26px;font-weight:600;letter-spacing:2px;color:#D9B96C;">ASTRALIS</div>
        <div style="font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#99A2C4;margin-top:6px;">Celestial Registry</div>
      </td></tr>
      <tr><td align="center" style="padding:18px 32px 2px 32px;font-family:'Cormorant Garamond',Georgia,serif;font-size:24px;color:#F2ECDD;">${plural ? 'Their stars are named.' : 'Their star is named.'}</td></tr>
      <tr><td align="left" style="padding:12px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;font-size:14px;line-height:1.6;color:#C9D0E6;">
        Dear ${esc(name)},<br><br>
        ${
          manual
            ? `Your personalised certificate${plural ? 's are' : ' is'} attached to this email as a high-resolution PDF, ready to print or keep.`
            : `Thank you for your support. Your payment was successful and your order is confirmed. Your personalised certificate${plural ? 's are' : ' is'} attached to this email as a high-resolution PDF, and you can download ${plural ? 'them' : 'it'} any time below.`
        }
      </td></tr>
      ${
        manual || !order.orderNo
          ? ''
          : `<tr><td align="left" style="padding:10px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:#99A2C4;">
        Order <b style="color:#D9B96C;">${esc(order.orderNo)}</b>
      </td></tr>`
      }

      ${certificates.length ? `
      <tr><td style="padding:6px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#99A2C4;">Your certificate${plural ? 's' : ''}</td></tr>
      <tr><td style="padding:4px 32px 6px 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">${certificates.map(certCard).join('')}</table>
      </td></tr>` : ''}

      ${viewUrl ? `
      <tr><td align="center" style="padding:8px 32px 20px 32px;">
        <a href="${esc(viewUrl)}" style="display:inline-block;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:600;color:#1a1405;text-decoration:none;background:linear-gradient(135deg,#F2DCA2,#D9B96C);padding:13px 30px;border-radius:999px;">View your certificate${plural ? 's' : ''}</a>
      </td></tr>` : ''}

      ${
        manual
          ? ''
          : `<tr><td style="padding:6px 32px 0 32px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#99A2C4;">Order summary</td></tr>
      <tr><td style="padding:4px 32px 8px 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
          ${order.items.map(summaryRow).join('')}
          ${discountRow(order)}
          <tr><td style="padding:14px 0 0 0;border-top:1px solid rgba(217,185,108,0.3);font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#F2ECDD;">Total</td>
          <td align="right" style="padding:14px 0 0 0;border-top:1px solid rgba(217,185,108,0.3);font-family:'Cormorant Garamond',Georgia,serif;font-size:20px;color:#D9B96C;white-space:nowrap;">${esc(formatMoney(order.totalCents, order.currency))}</td></tr>
        </table>
      </td></tr>

      <tr><td style="padding:10px 32px 4px 32px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#99A2C4;">Delivery</td></tr>
      <tr><td style="padding:0 32px 18px 32px;font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#C9D0E6;">${addr || '&mdash;'}</td></tr>
      <tr><td style="padding:10px 32px 4px 32px;font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#99A2C4;">What happens next</td></tr>
      <tr><td style="padding:0 32px 18px 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:rgba(217,185,108,0.07);border:1px solid rgba(217,185,108,0.22);border-radius:12px;">
          <tr><td style="padding:14px 16px;">
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:bold;color:#D9B96C;">${esc(est.heading)}</div>
            <div style="font-family:Arial,Helvetica,sans-serif;font-size:13px;line-height:1.6;color:#C9D0E6;margin-top:5px;">${esc(est.body)}</div>
          </td></tr>
        </table>
      </td></tr>`
      }
      <tr><td align="center" style="padding:0 32px 26px 32px;font-family:Arial,Helvetica,sans-serif;font-size:12px;line-height:1.6;color:#6E7799;">
        ${
          manual
            ? `Keep this email — the attached PDF is your certificate.`
            : `Keep this email — your certificate link${plural ? 's stay' : ' stays'} live in the registry.`
        }
      </td></tr>
      <tr><td align="center" style="padding:16px 32px;border-top:1px solid rgba(255,255,255,0.06);font-family:Arial,Helvetica,sans-serif;font-size:11px;letter-spacing:1px;color:#6E7799;">
        Astralis Celestial Registry &middot; astralisregistry.com
      </td></tr>
    </table>
  </td></tr>
</table>
</body></html>`;
}
