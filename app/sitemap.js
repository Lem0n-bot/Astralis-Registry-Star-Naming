/**
 * /sitemap.xml
 *
 * The home page, the occasion hub and its eight landing pages, and the six
 * information pages. Submit this in Google Search Console — nothing here gets
 * discovered quickly without it.
 *
 * Adding a slug to OCCASION_SLUGS or PAGE_SLUGS is enough; it appears here
 * automatically. EVERY URL LISTED MUST RETURN 200 — a sitemap that advertises a
 * 404 is the fastest way to lose a crawler's trust in the whole file, which is
 * why this is generated from the same slug lists the routes are generated from
 * (`/occasions/[slug]` prerenders exactly OCCASION_SLUGS via
 * generateStaticParams and 404s on anything else; each PAGE_SLUGS entry has its
 * own app/<slug>/page.js) rather than from a hand-kept list that can drift.
 *
 * LASTMOD IS A CONTENT DATE, NOT A BUILD DATE. This used to be `new Date()`,
 * evaluated once per build and given to all sixteen URLs, so every page claimed
 * to have changed every time anything was deployed. Google discounts a lastmod
 * it catches lying, and the pages we most wanted recrawled were the ones whose
 * claim was least believable. The dates now live next to the copy they describe
 * (`updated` in occasions.js and site-pages.js) and change only when it does.
 */
import { PAGE_SLUGS, SITE_PAGES } from './lib/site-pages.js';
import { OCCASION_SLUGS, OCCASIONS, OCCASIONS_HUB_UPDATED } from './lib/occasions.js';
import { SITE_URL } from './lib/site-url.js';

/**
 * When public/index.html last changed materially. It is not imported from
 * anywhere — the home page is a static file with no module to hang a date on —
 * so it is declared here and must be bumped by hand when the marketing copy,
 * packages or pricing change.
 */
const HOME_UPDATED = '2026-12-15';

// Legal/support copy changes rarely; the home page carries the live promo.
const PRIORITY = { faq: 0.8, about: 0.6, contact: 0.6, terms: 0.3, privacy: 0.3, refunds: 0.4 };
const FREQUENCY = { faq: 'monthly', about: 'yearly', contact: 'yearly', terms: 'yearly', privacy: 'yearly', refunds: 'yearly' };

/**
 * 'YYYY-MM-DD' -> Date, at UTC midnight.
 *
 * A missing or malformed date falls back to the home page's, which keeps the
 * entry in the sitemap: a page that is reachable but undated is still a page we
 * want crawled, and dropping it here would be a self-inflicted 404 report. The
 * `new Date('YYYY-MM-DD')` form is parsed as UTC by spec, so the serialised
 * lastmod does not shift a day backwards for a reader west of Greenwich.
 */
const on = (iso) => {
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(iso || '') ? iso : HOME_UPDATED);
  return Number.isNaN(d.getTime()) ? new Date(HOME_UPDATED) : d;
};

export default function sitemap() {
  return [
    {
      url: `${SITE_URL}/`,
      lastModified: on(HOME_UPDATED),
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      // The commercial hub — second only to the home page.
      url: `${SITE_URL}/occasions`,
      lastModified: on(OCCASIONS_HUB_UPDATED),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...OCCASION_SLUGS.map((slug) => ({
      url: `${SITE_URL}/occasions/${slug}`,
      lastModified: on(OCCASIONS[slug]?.updated),
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    ...PAGE_SLUGS.map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified: on(SITE_PAGES[slug]?.updated),
      changeFrequency: FREQUENCY[slug],
      priority: PRIORITY[slug],
    })),
  ];
}
