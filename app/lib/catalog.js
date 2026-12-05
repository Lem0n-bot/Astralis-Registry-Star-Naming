/**
 * Product catalogue + order validation. No SDK imports — this is the pure,
 * security-critical logic (prices + input validation) and is unit-testable on
 * its own. Prices live ONLY here: the client never sends amounts, so a tampered
 * cart can never change what is charged.
 */
export const CURRENCY = 'aud';

/** Server-side price catalogue, in cents. The single source of truth. */
export const PACKAGES = {
  standard: { name: 'Standard Package', priceCents: 3900, desc: 'Digital certificate · instant delivery' },
  premium: { name: 'Premium Package', priceCents: 7900, desc: 'Printed certificate · luxury folder · star map' },
  ultimate: { name: 'Ultimate Gift Package', priceCents: 13900, desc: 'Framed · gift box · priority' },
};

/**
 * Winter special: buy one star, get one free.
 *
 * ONE free star per order — the cheapest one — whenever the cart holds two
 * or more. Deliberately not "one free per pair": the promo block on the site
 * reads "add a second star to your order and it's on us", and this file is the
 * only thing that decides what a customer is actually charged, so the two have
 * to say the same thing. Change them in the same commit, or the site advertises
 * a price it will not honour.
 *
 * The window closes at midnight at the close of Christmas Eve, Sydney time (the
 * business is Australian and every price here is AUD), written as the
 * equivalent UTC instant because the functions run in UTC.
 */
export const PROMO = {
  code: 'WINTER-BOGO-2026',
  label: 'Winter special · second star free',
  minItems: 2,
  endsAt: Date.parse('2026-12-24T13:00:00Z'), // 2026-12-25 00:00 AEDT (UTC+11)
};

/** Is the offer running at `at`? */
export const promoActive = (at = Date.now()) => at < PROMO.endsAt;

/**
 * Apply the promo to an already-priced item list, in place: the cheapest item
 * gets a `discountCents` equal to its own price, i.e. it becomes free. Call it
 * only with catalogue prices already on the items, never with anything the
 * client sent — this is what decides the amount Stripe charges.
 * @returns {number} the discount applied, in cents (0 when the promo is off)
 */
export function applyPromo(items, at = Date.now()) {
  if (!Array.isArray(items) || items.length < PROMO.minItems || !promoActive(at)) return 0;
  let free = 0;
  for (let i = 1; i < items.length; i++) {
    if (items[i].priceCents < items[free].priceCents) free = i;
  }
  items[free].discountCents = items[free].priceCents;
  return items[free].priceCents;
}

/** What one line actually costs once the promo is applied. Never negative. */
export const lineTotal = (it) => Math.max(0, (it?.priceCents || 0) - (it?.discountCents || 0));

/** Total promo discount on an order, in cents. */
export const orderDiscount = (order) =>
  (order?.items || []).reduce((sum, it) => sum + (it.discountCents || 0), 0);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const AU_STATES = ['NSW', 'VIC', 'QLD', 'WA', 'SA', 'TAS', 'ACT', 'NT'];
const MAX_ITEMS = 20;

const STR = (v, max = 200) => String(v == null ? '' : v).trim().slice(0, max);

/**
 * @typedef {{id:string,ra:string,dec:string,cons:string,mag:string,cls:string,sec:string}} Star
 * @typedef {{pkg:string,priceCents:number,discountCents:number,name:string,recip:string,occ:string,msg:string,theme:'midnight'|'ivory',cons:string,star:Star}} OrderItem
 * @typedef {{name:string,address1:string,address2:string,suburb:string,city:string,state:string,postcode:string,phone:string,email:string,country:'Australia'}} Delivery
 * @typedef {{email:string,items:OrderItem[],delivery:Delivery,totalCents:number,currency:string}} ValidatedOrder
 */

/**
 * Validate and normalise an order payload from the client.
 * Returns {ok:true, order} or {ok:false, error} — never throws.
 * @returns {{ok:true, order:ValidatedOrder}|{ok:false, error:string}}
 */
export function validateOrderInput(body) {
  if (!body || typeof body !== 'object') return { ok: false, error: 'invalid_body' };

  const rawItems = Array.isArray(body.items) ? body.items : null;
  if (!rawItems || rawItems.length === 0) return { ok: false, error: 'empty_cart' };
  if (rawItems.length > MAX_ITEMS) return { ok: false, error: 'too_many_items' };

  const email = STR(body.email, 200).toLowerCase();
  if (!EMAIL_RE.test(email)) return { ok: false, error: 'invalid_email' };

  const d = body.delivery && typeof body.delivery === 'object' ? body.delivery : {};
  const delivery = {
    name: STR(d.name, 80),
    address1: STR(d.address1, 120),
    address2: STR(d.address2, 120),
    suburb: STR(d.suburb, 80),
    city: STR(d.city, 80),
    state: STR(d.state, 8).toUpperCase(),
    postcode: STR(d.postcode, 8),
    phone: STR(d.phone, 40),
    email,
    country: 'Australia',
  };
  if (!delivery.name) return { ok: false, error: 'missing_name' };
  if (!delivery.address1) return { ok: false, error: 'missing_address' };
  if (!delivery.suburb || !delivery.city) return { ok: false, error: 'missing_locality' };
  if (!AU_STATES.includes(delivery.state)) return { ok: false, error: 'invalid_state' };
  if (!/^\d{4}$/.test(delivery.postcode)) return { ok: false, error: 'invalid_postcode' };
  if (!delivery.phone) return { ok: false, error: 'missing_phone' };

  const items = [];
  let totalCents = 0;
  for (const it of rawItems) {
    if (!it || typeof it !== 'object') return { ok: false, error: 'invalid_item' };
    const pkg = STR(it.pkg, 20);
    if (!PACKAGES[pkg]) return { ok: false, error: 'invalid_package' };
    const priceCents = PACKAGES[pkg].priceCents;
    totalCents += priceCents;
    const cons = STR(it.cons, 40);
    items.push({
      pkg,
      priceCents,
      // Set by applyPromo() below, once every line has its catalogue price.
      discountCents: 0,
      name: STR(it.name, 60) || 'Unnamed star',
      recip: STR(it.recip, 60),
      occ: STR(it.occ, 40),
      msg: STR(it.msg, 200),
      theme: it.theme === 'ivory' ? 'ivory' : 'midnight',
      cons,
      // star-map seed (matches the live preview the buyer personalised)
      seed: Number.isFinite(+it.seed) ? ((Math.floor(+it.seed) % 1000) + 1000) % 1000 : null,
      star: {
        id: STR(it.id, 30),
        ra: STR(it.ra, 30),
        dec: STR(it.dec, 30),
        cons,
        mag: STR(it.mag, 20),
        cls: STR(it.cls || it.spec, 40),
        sec: STR(it.sec, 40),
      },
    });
  }

  // Discounted last, from the catalogue amounts above and nothing else.
  totalCents -= applyPromo(items);

  return { ok: true, order: { email, items, delivery, totalCents, currency: CURRENCY } };
}

/** Money formatting helper for emails / pages. */
export function formatMoney(cents, currency = CURRENCY) {
  return `$${(cents / 100).toFixed(2)} ${String(currency).toUpperCase()}`;
}
