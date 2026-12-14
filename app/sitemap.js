/**
 * /sitemap.xml
 *
 * The home page, the occasion hub and its eight landing pages, and the six
 * information pages. Submit this in Google Search Console — nothing here gets
 * discovered quickly without it.
 *
 * Adding a slug to OCCASION_SLUGS or PAGE_SLUGS is enough; it appears here
 * automatically.
 */
import { PAGE_SLUGS } from './lib/site-pages.js';
import { OCCASION_SLUGS } from './lib/occasions.js';
import { SITE_URL } from './lib/site-url.js';

// Legal/support copy changes rarely; the home page carries the live promo.
const PRIORITY = { faq: 0.8, about: 0.6, contact: 0.6, terms: 0.3, privacy: 0.3, refunds: 0.4 };
const FREQUENCY = { faq: 'monthly', about: 'yearly', contact: 'yearly', terms: 'yearly', privacy: 'yearly', refunds: 'yearly' };

export default function sitemap() {
  const lastModified = new Date();
  return [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 1,
    },
    {
      // The commercial hub — second only to the home page.
      url: `${SITE_URL}/occasions`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...OCCASION_SLUGS.map((slug) => ({
      url: `${SITE_URL}/occasions/${slug}`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
    ...PAGE_SLUGS.map((slug) => ({
      url: `${SITE_URL}/${slug}`,
      lastModified,
      changeFrequency: FREQUENCY[slug],
      priority: PRIORITY[slug],
    })),
  ];
}
