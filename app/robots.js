/**
 * /robots.txt
 *
 * The site previously had no robots.txt and no sitemap at all. Crawl the
 * marketing pages; keep the private, token-gated and transactional surfaces
 * out. The admin paths also carry an X-Robots-Tag from next.config.mjs — this
 * is the polite request, that is the enforcement.
 */
import { SITE_URL } from './lib/site-url.js';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api/',
          '/admin',
          '/orders/',   // token-gated order portal
          '/review/',   // token-gated review form
          '/checkout/', // success / cancel landing pages
          '/*?cert=',   // certificate viewer deep links carry a token
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
