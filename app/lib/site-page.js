/**
 * Shared shell for the six standing information pages (FAQ, About, Contact,
 * Terms, Privacy, Refunds) — see app/lib/site-pages.js for why they exist as
 * real routes.
 *
 * These render server-side with no JavaScript and no Three.js, so a crawler (or
 * a visitor on a slow connection) gets the full text in the first response. The
 * styling mirrors the `.sub-art` block in public/index.html so a page reached by
 * URL looks like the same site as the in-page overlay; it is deliberately a
 * small, self-contained <style> rather than a shared stylesheet, because the
 * marketing page keeps all of its CSS inline too.
 */
import { getPage, PAGE_SLUGS, SITE_PAGES } from './site-pages.js';
import { SITE_URL } from './site-url.js';

/**
 * Inline JSON-LD. `<` is escaped because a literal "</script>" inside the
 * serialised data would close the tag early — these payloads are all
 * first-party, but the escape makes that structurally impossible.
 */
export const JsonLd = ({ data }) => (
  <script
    type="application/ld+json"
    dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }}
  />
);

/**
 * BreadcrumbList from a [name, path] trail. Google renders these as the
 * breadcrumb line in search results, which is why the occasion pages sit under
 * /occasions rather than at the root.
 */
export const breadcrumbs = (trail) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: trail.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    item: `${SITE_URL}${path}`,
  })),
});

/** Page <title> and canonical/OG metadata for one slug. Used by each route. */
export function pageMetadata(slug) {
  const p = getPage(slug);
  if (!p) return {};
  const url = `${SITE_URL}/${slug}`;
  const title = `${p.title} · Astralis`;
  return {
    title,
    description: p.description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: p.description,
      url,
      siteName: 'Astralis',
      type: 'website',
      locale: 'en_AU',
      images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: 'Astralis — name a star for someone special' }],
    },
    // 'summary', not 'summary_large_image': the only card art is the square
    // logo, which a wide card letterboxes badly.
    twitter: { card: 'summary_large_image', title, description: p.description, images: [`${SITE_URL}/og.png`] },
  };
}

export const PAGE_CSS = `
:root{
  --gold:#D9B96C; --gold-bright:#F2DCA2; --star:#F7F4EC; --mute:#98A0C4;
  --line:rgba(217,185,108,.22); --glass:rgba(16,20,46,.55); --glass-brd:rgba(255,255,255,.09);
  --display:'Cormorant Garamond',Didot,'Bodoni MT','Playfair Display',Georgia,serif;
  --body:'Outfit',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;
  color-scheme:dark;
}
*{box-sizing:border-box}
body{margin:0;background:linear-gradient(180deg,#070917,#0C0F26 45%,#070917);
  font-family:var(--body);color:var(--star);-webkit-font-smoothing:antialiased}
a{color:inherit;text-decoration:none}
.sub-head{position:sticky;top:0;display:flex;justify-content:space-between;align-items:center;
  padding:.9rem 5%;background:rgba(5,7,15,.85);backdrop-filter:blur(16px);
  -webkit-backdrop-filter:blur(16px);border-bottom:1px solid rgba(255,255,255,.07);z-index:2}
.sub-head .logo{display:flex;align-items:center;gap:.5rem;font-family:var(--display);
  font-size:1.25rem;letter-spacing:.14em;color:var(--gold)}
.chip{border:1px solid var(--glass-brd);border-radius:999px;padding:.5rem 1.1rem;
  font-size:.8rem;color:var(--mute);background:var(--glass);transition:border-color .3s,color .3s}
.chip:hover{color:var(--star);border-color:var(--gold)}
.sub-art{width:min(820px,92%);margin:2.6rem auto 4rem}
.sub-art h1{font-family:var(--display);font-size:clamp(2rem,5vw,2.8rem);color:var(--gold-bright);
  margin:0 0 .4rem;font-weight:600;line-height:1.1}
.sub-art .lede{color:var(--mute);margin-bottom:2rem;max-width:640px;line-height:1.7}
.sub-art h2{font-family:var(--display);font-size:1.35rem;margin:2.1rem 0 .5rem;color:var(--star);font-weight:600}
.sub-art p,.sub-art li{color:var(--mute);font-size:.95rem;line-height:1.75}
.sub-art p+p{margin-top:.7rem}
.sub-art ul{margin:.5rem 0 .5rem 1.25rem;padding:0}
.sub-art b{color:var(--star);font-weight:500}
.sub-art a{color:var(--gold);text-decoration:underline;text-underline-offset:3px}
.sub-art .mission{border-left:2px solid var(--gold);padding:1.1rem 1.5rem;
  background:rgba(217,185,108,.06);font-family:var(--display);font-style:italic;
  font-size:1.18rem;color:var(--star);margin:1.8rem 0;border-radius:0 12px 12px 0}
.sub-art .meta{font-size:.76rem;color:var(--mute);margin-top:2.6rem;padding-top:1.1rem;
  border-top:1px solid rgba(255,255,255,.07)}
.contact-cards{display:flex;gap:1rem;flex-wrap:wrap;margin:1.4rem 0 2rem}
.contact-cards a{flex:1;min-width:230px;display:flex;align-items:center;gap:.9rem;
  border:1px solid var(--glass-brd);border-radius:14px;padding:1.1rem 1.3rem;
  background:var(--glass);transition:border-color .3s;text-decoration:none}
.contact-cards a:hover{border-color:var(--gold)}
.contact-cards svg{width:20px;height:20px;color:var(--gold);flex:none}
.contact-cards .k{font-size:.68rem;letter-spacing:.2em;text-transform:uppercase;color:var(--mute)}
.contact-cards .v{font-size:.95rem;color:var(--star)}
.support-note{display:flex;gap:.6rem;align-items:center;font-size:.82rem;color:var(--mute);
  background:rgba(217,185,108,.07);border:1px solid var(--line);border-radius:12px;
  padding:.8rem 1.1rem;margin-top:1.4rem}
.sub-foot{border-top:1px solid rgba(255,255,255,.07);padding:1.6rem 5% 2.4rem;text-align:center}
.sub-foot nav{display:flex;gap:1.2rem;justify-content:center;flex-wrap:wrap;margin-bottom:1rem}
.sub-foot a{font-size:.82rem;color:var(--mute);transition:color .3s}
.sub-foot a:hover{color:var(--gold)}
.sub-foot .c{font-size:.72rem;color:var(--mute);opacity:.7}
.field{margin:0 0 1rem}
.field label{display:block;font-size:.76rem;letter-spacing:.08em;text-transform:uppercase;
  color:var(--mute);margin-bottom:.4rem}
.field input,.field textarea{width:100%;padding:.8rem 1rem;border-radius:12px;
  border:1px solid var(--glass-brd);background:rgba(255,255,255,.04);color:var(--star);
  font-family:var(--body);font-size:.92rem}
.field input:focus,.field textarea:focus{outline:none;border-color:var(--gold)}
.btn-gold{display:inline-block;padding:.85rem 1.9rem;border:0;border-radius:999px;
  font-family:var(--body);font-size:.92rem;font-weight:600;color:#1a1405;cursor:pointer;
  background:linear-gradient(135deg,#F2DCA2,#D9B96C)}
.btn-gold[disabled]{opacity:.45;pointer-events:none}
.form-status{font-size:.82rem;margin-top:.8rem;min-height:1.2em}
.form-status.ok{color:#9ff0b9}
.form-status.err{color:#f29494}
@media (prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}}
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
 * Renders one information page. `children` is appended after the body HTML —
 * /contact uses it for the interactive form.
 */
export default function SitePage({ slug, children }) {
  const p = getPage(slug);
  if (!p) return null;

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: PAGE_CSS }} />
      <JsonLd data={breadcrumbs([['Home', '/'], [p.title, `/${slug}`]])} />
      <div className="sub-head">
        <Wordmark />
        <a className="chip" href="/">✕ &nbsp;Back to site</a>
      </div>

      <article className="sub-art">
        <h1>{p.title}</h1>
        <p className="lede">{p.lede}</p>
        {/* First-party static copy from site-pages.js — never user input. */}
        <div dangerouslySetInnerHTML={{ __html: p.body }} />
        {children}
      </article>

      <footer className="sub-foot">
        <nav aria-label="Information pages">
          {/* Links the information cluster to the occasion cluster. */}
          <a href="/occasions">All occasions</a>
          {PAGE_SLUGS.filter((s) => s !== slug).map((s) => (
            <a key={s} href={`/${s}`}>{SITE_PAGES[s].title}</a>
          ))}
        </nav>
        <div className="c">© {new Date().getFullYear()} Astralis Celestial Registry · Star naming is symbolic and not recognised by the IAU.</div>
      </footer>
    </>
  );
}
