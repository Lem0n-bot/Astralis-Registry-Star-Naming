/**
 * Shared shell for the occasion landing pages (/occasions/<slug>) and the hub
 * at /occasions. Content lives in app/lib/occasions.js.
 *
 * Reuses PAGE_CSS from site-page.js — these are the same site as /faq and
 * /terms — and adds only what the occasion pages need on top: the icon header,
 * the conversion CTA, and the sibling-occasion grid that gives the set its
 * internal linking.
 *
 * Server-rendered with no client JavaScript and no Three.js: the galaxy
 * explorer lives at `/`, and a landing page that pulled 580KB of Three.js to
 * show a page of text would undo the point of having the page.
 */
import { OCCASIONS, OCCASION_SLUGS, getOccasion } from './occasions.js';
import { PAGE_SLUGS, SITE_PAGES } from './site-pages.js';
import { PAGE_CSS, JsonLd, breadcrumbs } from './site-page.js';
import { SITE_URL } from './site-url.js';

/** Canonical/OG metadata for one occasion page. */
export function occasionMetadata(slug) {
  const o = getOccasion(slug);
  if (!o) return {};
  const url = `${SITE_URL}/occasions/${slug}`;
  return {
    title: o.metaTitle,
    description: o.description,
    alternates: { canonical: url },
    openGraph: {
      title: o.metaTitle,
      description: o.description,
      url,
      siteName: 'Astralis',
      type: 'article',
      locale: 'en_AU',
      images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: 'Astralis — name a star for someone special' }],
    },
    twitter: { card: 'summary_large_image', title: o.metaTitle, description: o.description, images: [`${SITE_URL}/og.png`] },
  };
}

const EXTRA_CSS = `
.occ-hero{display:flex;align-items:center;gap:1rem;margin-bottom:.2rem}
.occ-hero .ic{font-size:2.2rem;line-height:1;flex:none}
.occ-cta{display:flex;flex-wrap:wrap;gap:.9rem;align-items:center;
  border:1px solid var(--line);border-radius:16px;background:rgba(217,185,108,.06);
  padding:1.3rem 1.5rem;margin:2.4rem 0 1rem}
.occ-cta .t{flex:1;min-width:240px}
.occ-cta .t strong{display:block;font-family:var(--display);font-size:1.25rem;
  color:var(--gold-bright);font-weight:600;margin-bottom:.2rem}
.occ-cta .t span{font-size:.86rem;color:var(--mute)}
.sub-art .occ-note{font-size:.82rem;color:var(--mute);line-height:1.7;
  border-left:2px solid var(--glass-brd);padding:.2rem 0 .2rem 1.1rem;margin:2rem 0 0}
.occ-cta .btn-gold{text-decoration:none;color:#1a1405}
.occ-cta .btn-gold:hover{color:#1a1405}
.occ-sibs{margin:2.8rem 0 0;padding-top:1.6rem;border-top:1px solid rgba(255,255,255,.07)}
.occ-sibs h2{font-family:var(--display);font-size:1.2rem;color:var(--star);margin:0 0 1rem}
.occ-sibs ul{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));
  gap:.7rem;list-style:none;margin:0;padding:0}
.occ-sibs a{display:flex;align-items:center;gap:.7rem;border:1px solid var(--glass-brd);
  border-radius:12px;padding:.8rem 1rem;background:var(--glass);font-size:.88rem;
  color:var(--star);text-decoration:none;transition:border-color .3s}
.occ-sibs a:hover{border-color:var(--gold)}
.occ-sibs .ic{font-size:1.15rem;flex:none}
/* The contextual cross-links are also a <ul> of <a>s inside .occ-sibs, so they
   are deliberately both more specific than the card-grid rules above AND placed
   after them: .occ-sibs ul would otherwise make this list a grid, and
   .occ-sibs a would draw each sentence as a bordered card. */
.occ-sibs .occ-rel{display:block;list-style:none;margin:0 0 1.5rem;padding:0}
.occ-sibs .occ-rel li{display:list-item;font-size:.9rem;color:var(--mute);line-height:1.7;
  margin:0 0 .75rem;padding:.1rem 0 .1rem 1.1rem;border:0;border-left:2px solid var(--glass-brd);
  border-radius:0;background:none}
.occ-sibs .occ-rel a{display:inline;padding:0;border:0;border-radius:0;background:none;
  font-size:inherit;color:var(--gold);text-decoration:underline;text-underline-offset:3px}
.occ-sibs .occ-rel a:hover{color:var(--gold-bright)}
.occ-grid-hub{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));
  gap:1rem;margin:2rem 0 0;list-style:none;padding:0}
.occ-grid-hub li{margin:0}
.occ-grid-hub a{display:block;height:100%;border:1px solid var(--glass-brd);border-radius:16px;
  padding:1.3rem 1.4rem;background:var(--glass);text-decoration:none;transition:border-color .3s}
.occ-grid-hub a:hover{border-color:var(--gold)}
.occ-grid-hub .ic{font-size:1.6rem;display:block;margin-bottom:.6rem}
.occ-grid-hub h2{font-family:var(--display);font-size:1.15rem;color:var(--gold-bright);
  margin:0 0 .3rem;font-weight:600}
.occ-grid-hub p{font-size:.84rem;color:var(--mute);margin:0;line-height:1.6}
`;

const Wordmark = () => (
  <a className="logo" href="/" aria-label="Astralis home">
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" aria-hidden="true">
      <path
        d="M12 2l2.4 6.6L21 11l-6.6 2.4L12 20l-2.4-6.6L3 11l6.6-2.4z"
        stroke="#D9B96C"
        strokeWidth="1.2"
        fill="rgba(217,185,108,.15)"
      />
    </svg>
    Astralis
  </a>
);

/**
 * The symbolic-naming disclosure. Rendered by the shell rather than written
 * into each body so it can never be left off one — see the honest-marketing
 * invariant in CLAUDE.md.
 */
const SymbolicNote = () => (
  <p className="occ-note">
    Astralis star naming is symbolic. Names are recorded permanently in the Astralis Registry, our own private
    commemorative database, and are not recognised by the International Astronomical Union or any scientific
    body. What you receive is a personalised keepsake and a registry entry — read the{' '}
    <a href="/faq">FAQ</a> for the full detail.
  </p>
);

const Cta = ({ label }) => (
  <div className="occ-cta">
    <div className="t">
      <strong>{label}</strong>
      <span>Explore the galaxy, choose a star and preview the certificate before you pay. From $29 AUD.</span>
    </div>
    <a className="btn-gold" href="/#packages">View gift packages</a>
  </div>
);

const Footer = () => (
  <footer className="sub-foot">
    <nav aria-label="Information pages">
      <a href="/occasions">All occasions</a>
      {PAGE_SLUGS.map((s) => (
        <a key={s} href={`/${s}`}>{SITE_PAGES[s].title}</a>
      ))}
    </nav>
    <div className="c">
      © {new Date().getFullYear()} Astralis Celestial Registry · Star naming is symbolic and not recognised by the IAU.
    </div>
  </footer>
);

/** One occasion landing page. */
export default function OccasionPage({ slug }) {
  const o = getOccasion(slug);
  if (!o) return null;
  const siblings = OCCASION_SLUGS.filter((s) => s !== slug);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS + EXTRA_CSS }} />
      <JsonLd
        data={breadcrumbs([
          ['Home', '/'],
          ['Occasions', '/occasions'],
          [o.navLabel, `/occasions/${slug}`],
        ])}
      />
      <div className="sub-head">
        <Wordmark />
        <a className="chip" href="/occasions">All occasions</a>
      </div>

      <article className="sub-art">
        <div className="occ-hero">
          <span className="ic" aria-hidden="true">{o.icon}</span>
          <h1>{o.title}</h1>
        </div>
        <p className="lede">{o.lede}</p>

        {/* First-party static copy from occasions.js — never user input. */}
        <div dangerouslySetInnerHTML={{ __html: o.body }} />

        <Cta label={o.cta} />
        <SymbolicNote />

        <div className="occ-sibs">
          <h2>Other occasions</h2>
          {/*
            The contextual cross-links come before the grid on purpose. Google
            attributes the anchor text of the FIRST link to a given URL on a
            page, so these — which say what the destination page is about — are
            what the sibling URLs get credited with, rather than the one-word
            label in the grid below. They are also the only links here a reader
            has a reason to follow, since each one says why.
          */}
          {o.related?.length > 0 && (
            <ul className="occ-rel">
              {o.related.map(([s, why]) => (
                <li key={s}>
                  <a href={`/occasions/${s}`}>{OCCASIONS[s].title}</a> — {why}
                </li>
              ))}
            </ul>
          )}
          <ul>
            {siblings.map((s) => (
              <li key={s}>
                <a href={`/occasions/${s}`}>
                  <span className="ic" aria-hidden="true">{OCCASIONS[s].icon}</span>
                  {OCCASIONS[s].navLabel}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </article>

      <Footer />
    </>
  );
}

/** The /occasions hub. */
export function OccasionsHub() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS + EXTRA_CSS }} />
      <JsonLd data={breadcrumbs([['Home', '/'], ['Occasions', '/occasions']])} />
      <div className="sub-head">
        <Wordmark />
        <a className="chip" href="/">✕ &nbsp;Back to site</a>
      </div>

      <article className="sub-art">
        <h1>Star Naming Gifts by Occasion</h1>
        <p className="lede">
          A named star suits some moments better than others. Here is what to choose, what to write and when to
          order for each of them.
        </p>
        <p>
          Every Astralis dedication is the same underneath — you choose a star in the interactive registry, name
          it, and receive a personalised certificate bearing that name, its registry ID and its celestial
          coordinates. What changes between occasions is the practical detail: which package suits the moment,
          how long you need to allow for delivery, and what is worth writing in the dedication.
        </p>
        <p>
          Digital certificates arrive by email within minutes. Printed packages are produced and dispatched
          within one to two business days with tracked shipping across Australia.
        </p>

        <ul className="occ-grid-hub">
          {OCCASION_SLUGS.map((s) => (
            <li key={s}>
              <a href={`/occasions/${s}`}>
                <span className="ic" aria-hidden="true">{OCCASIONS[s].icon}</span>
                <h2>{OCCASIONS[s].navLabel}</h2>
                <p>{OCCASIONS[s].cardLine}</p>
              </a>
            </li>
          ))}
        </ul>

        <Cta label="Name a star" />
        <SymbolicNote />
      </article>

      <Footer />
    </>
  );
}
