/**
 * The canonical public origin, with no trailing slash.
 *
 * Kept in its own module so robots.txt and sitemap.xml can read it without
 * importing the page shell (and its JSX) just to get a string.
 *
 * The literal fallback matches `publicBase()` in lib/fulfill.js and the one in
 * api/checkout/create-session — it is the live domain, and it must stay in step
 * with CANONICAL_HOST in middleware.js, the www redirect in next.config.mjs,
 * and the <link rel="canonical"> / og:url tags in public/index.html.
 */
import { ENV } from './env.js';

export const SITE_URL = (ENV.SITE_URL || 'https://astralisregistry.com').replace(/\/+$/, '');
