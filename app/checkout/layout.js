/**
 * Layout for /checkout/success and /checkout/cancel.
 *
 * It exists only to carry `robots: { index: false }`. The success page is a
 * client component ('use client' — it polls /api/checkout/order and fires the
 * GA4 purchase event), and a client component cannot export `metadata`, so
 * without this layout the one page in the funnel that is reached with a
 * ?session_id in the URL had no noindex at all. next.config.mjs sends the
 * matching X-Robots-Tag for /checkout/:path*, and robots.txt disallows
 * /checkout/ — this is the in-page copy of the same instruction, for the case
 * where a crawler has the URL from a referrer and fetches it anyway.
 *
 * Nothing else is added: both pages render their own full-bleed <main>, and a
 * wrapper element here would change their layout.
 */
export const metadata = {
  robots: { index: false, follow: false },
};

export default function CheckoutLayout({ children }) {
  return children;
}
