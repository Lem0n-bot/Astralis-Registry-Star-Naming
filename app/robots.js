/**
 * /robots.txt
 *
 * The site previously had no robots.txt and no sitemap at all. Crawl the
 * marketing pages; keep the private, token-gated and transactional surfaces
 * out. Every path disallowed here also carries an X-Robots-Tag from
 * next.config.mjs — this is the polite request, that is the enforcement, and
 * the two lists must be kept in step. Search Console reported these under
 * "4xx and private pages".
 *
 * Note what a Disallow does and does not do: it stops the fetch, not the
 * indexing. A URL that is linked from somewhere else can still be listed
 * without its content, and a crawler forbidden to fetch it can never see the
 * noindex header either. That trade is right for these paths — they are private
 * or transactional and the priority is that they are not requested at all — but
 * if one of them ever has to be removed from an index it has already entered,
 * the Disallow is what has to come off first so the noindex can be read.
 */
import { SITE_URL } from './lib/site-url.js';

export default function robots() {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [
          '/api',       // every endpoint, including the bare path
          '/admin',     // private certificate generator, behind a password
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
