/**
 * Astralis — production Next.js configuration for Vercel
 * Domain: astralisregistry.com
 *
 * Notes:
 * - SSL certificates are provisioned and renewed automatically by Vercel
 *   (Let's Encrypt) once the domain is added to the project.
 * - Vercel terminates TLS (1.2 / 1.3 only) and redirects HTTP -> HTTPS
 *   at the edge automatically. middleware.js adds a defensive layer.
 */

const securityHeaders = [
  {
    // Enforce HTTPS for 2 years, on all subdomains, eligible for browser preload lists
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=(self)',
  },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
];

// Private surfaces: keep them out of search results and out of shared caches.
const noIndexHeaders = [
  { key: 'X-Robots-Tag', value: 'noindex, nofollow, noarchive, nosnippet' },
  { key: 'Cache-Control', value: 'no-store, max-age=0, must-revalidate' },
];

/**
 * The robots directive on its own, with no Cache-Control.
 *
 * Used for /api, /orders, /review and /checkout. Those surfaces must not be
 * indexed, but several of them set a deliberate Cache-Control of their own that
 * a blanket `no-store` here would overwrite at the proxy: /api/stats caches for
 * 60s at the edge so a crawl of the home page cannot hammer the store, and
 * /api/orders/:id/certificate/:certId sends `private, max-age=86400` so a
 * customer's browser does not re-render a 1.1MB PDF on every click.
 */
const noIndexOnly = [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false, // hide X-Powered-By

  // Chromium + puppeteer-core ship a native binary — keep them external so Next
  // does not try to bundle them into the serverless function.
  experimental: {
    serverComponentsExternalPackages: ['@sparticuz/chromium', 'puppeteer-core'],
    // @sparticuz/chromium loads its binaries (bin/*.br) via fs at runtime, so
    // Next's file tracing can't see them and they go missing on Vercel — which
    // makes the certificate PDF render (and thus the email attachment) fail.
    // Force them into the certificate-rendering functions.
    outputFileTracingIncludes: {
      '/api/webhooks/stripe': ['./node_modules/@sparticuz/chromium/bin/**'],
      '/api/checkout/order': ['./node_modules/@sparticuz/chromium/bin/**'],
      '/api/orders/[id]/certificate/[certId]': ['./node_modules/@sparticuz/chromium/bin/**'],
      // The manual fulfilment replay renders certificates too — without this it
      // would fail exactly when it is needed most (recovering a paid order).
      '/api/admin/fulfill': ['./node_modules/@sparticuz/chromium/bin/**'],
      // The private admin certificate generator renders with the same pipeline.
      '/api/admin/certificate/generate': ['./node_modules/@sparticuz/chromium/bin/**'],
    },
  },

  /**
   * Header rules accumulate and a LATER rule overwrites an earlier one that sets
   * the same key, so this list runs broadest first and most specific last. That
   * is why /api/:path* sits above /api/admin/:path* — the other way round, the
   * broad rule would strip `noarchive, nosnippet` back off the admin paths.
   */
  async headers() {
    return [
      {
        source: '/:path*',
        headers: securityHeaders,
      },
      {
        /**
         * Every deployment also answers on *.vercel.app, which served a byte
         * identical copy of the whole site at a second hostname — Search
         * Console indexed astralis-registry-star-naming.vercel.app and then
         * reported the real pages as duplicates. The `<link rel="canonical">`
         * tags point at the apex, but a canonical is a hint; this is not.
         * Preview deployments want the same treatment, so the rule keys on the
         * hostname, not the environment — and noindex rather than a redirect,
         * because redirecting would make every preview unviewable.
         *
         * `has` host values are anchored by Next, so this matches the whole
         * host and nothing else. middleware.js carries the general case (any
         * host that is not the canonical one); this rule is here as well because
         * header rules apply to the statically served public/index.html whether
         * or not middleware ran for that request.
         */
        source: '/:path*',
        has: [{ type: 'host', value: '.*\\.vercel\\.app' }],
        headers: noIndexOnly,
      },
      {
        // Private and transactional surfaces, reported by Search Console under
        // "4xx and private pages". robots.txt asks crawlers not to fetch these;
        // this is what answers if one does anyway, since a disallowed URL can
        // still be listed from an external link.
        source: '/api/:path*',
        headers: noIndexOnly,
      },
      {
        // Token-gated order portal.
        source: '/orders/:path*',
        headers: noIndexOnly,
      },
      {
        // Token-gated review form.
        source: '/review/:path*',
        headers: noIndexOnly,
      },
      {
        // Stripe's success / cancel landing pages. app/checkout/layout.js
        // carries the matching in-page noindex.
        source: '/checkout/:path*',
        headers: noIndexOnly,
      },
      {
        // The admin pages are private and must never be indexed or cached by a
        // shared proxy. middleware.js is what actually enforces access; this is
        // the belt to its braces, and covers the 200 responses it lets through.
        source: '/admin/:path*',
        headers: noIndexHeaders,
      },
      {
        source: '/api/admin/:path*',
        headers: noIndexHeaders,
      },
    ];
  },

  async redirects() {
    return [
      // Canonical host: www -> apex (permanent, HTTPS)
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.astralisregistry.com' }],
        destination: 'https://astralisregistry.com/:path*',
        permanent: true,
      },
      /**
       * NOTE: the /index.html -> / redirect is deliberately NOT here. It lives
       * in middleware.js, which runs after this list and before the rewrite
       * below, so it can only ever see a genuine inbound /index.html and never
       * the rewrite's internal destination. A redirect in this list would be
       * evaluated in the same phase that the rewrite feeds, and getting that
       * ordering wrong takes down `/` — the one URL the business runs on.
       */
    ];
  },

  async rewrites() {
    return {
      // Serve the static Astralis site (public/index.html) at the root URL.
      // /index.html is redirected back to `/` in middleware.js so the file path
      // is not a second, duplicate address for this same page.
      beforeFiles: [{ source: '/', destination: '/index.html' }],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
