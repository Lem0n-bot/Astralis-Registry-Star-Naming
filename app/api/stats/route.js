/**
 * GET /api/stats
 *
 * The real numbers behind the home page's registry counters: how many stars
 * have actually been named, and how many reviews customers have actually left.
 *
 * It exists because those two figures used to be invented in the browser — a
 * hardcoded 12,177 that drifted upward with wall-clock time and ticked up every
 * ~30 seconds on a timer. Nobody could trace either number to anything, which
 * for a site that says in its own copy that star naming is symbolic is the wrong
 * kind of fiction. These come from counters that lib/store.js increments at the
 * moment an order is durably fulfilled and a review is durably stored.
 *
 * Two rules the client depends on:
 *   - `ok:false` means the store did not answer. The counts are then absent, NOT
 *     zero, because "0 stars named" is a false claim rather than a missing one.
 *     The page shows an em dash and says nothing.
 *   - `REGISTRY_BASELINE_*` is added on top, for everything delivered before the
 *     counters existed. Real figures the owner looks up once; 0 by default.
 *
 * Public and cacheable: the CDN serves it for a minute so a busy page cannot
 * turn the counters into load against the store, while the route itself always
 * reads through (`fetchCache` off, per the probe-caching note in lib/store.js).
 */
import { getCounts } from '../../lib/store.js';
import { ENV } from '../../lib/env.js';
import { log } from '../../lib/log.js';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
// A framework-cached response would make a repeated read never reach the
// database. Caching for callers is done with Cache-Control below instead.
export const fetchCache = 'force-no-store';

const COUNTERS = ['stars', 'reviews'];

export async function GET() {
  const { ok, store, counts, reason } = await getCounts(COUNTERS);

  if (!ok) {
    log.warn('stats.unavailable', { store, reason: reason || null });
    return Response.json(
      { ok: false, reason: reason || 'unavailable' },
      { status: 200, headers: { 'cache-control': 'no-store' } }
    );
  }

  const body = {
    ok: true,
    stars: counts.stars + ENV.REGISTRY_BASELINE_STARS,
    reviews: counts.reviews + ENV.REGISTRY_BASELINE_REVIEWS,
    source: store,
    asOf: new Date().toISOString(),
  };

  return Response.json(body, {
    status: 200,
    headers: {
      // A minute at the edge, and a stale answer is fine for five more while a
      // fresh one is fetched: this number changes a few times a day at most.
      'cache-control': 'public, max-age=30, s-maxage=60, stale-while-revalidate=300',
    },
  });
}
