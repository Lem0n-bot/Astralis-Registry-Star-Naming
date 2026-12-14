/**
 * GET /og.png — the 1200x630 social card.
 *
 * og:image was the 1024x1024 logo, which link previews crop or letterbox badly.
 * This renders the card at the right aspect ratio with no binary asset added to
 * the repo, which keeps the "no image assets" invariant intact (textures are
 * painted at runtime; this is painted at request time).
 *
 * Satori (behind ImageResponse) supports only a subset of CSS: flexbox only, no
 * grid, no CSS variables, and any element with more than one child needs an
 * explicit `display: flex`. Keep edits inside that subset. No external font is
 * fetched on purpose — a runtime dependency on Google Fonts would mean a card
 * that fails when fonts.gstatic.com is slow.
 */
import { ImageResponse } from 'next/og';

export const runtime = 'edge';
// The card only changes when this file does.
export const revalidate = false;

const GOLD = '#D9B96C';
const GOLD_BRIGHT = '#F2DCA2';
const STAR = '#F7F4EC';
const MUTE = '#98A0C4';

/** A few fixed stars — deterministic so the card is byte-stable between builds. */
const STARS = [
  [84, 96, 3], [210, 58, 2], [338, 128, 2], [472, 74, 3], [612, 44, 2],
  [742, 112, 2], [880, 66, 3], [1012, 136, 2], [1126, 82, 2], [148, 232, 2],
  [396, 268, 2], [690, 246, 2], [972, 288, 3], [1148, 236, 2], [62, 392, 2],
  [268, 452, 2], [534, 510, 2], [806, 468, 3], [1066, 420, 2], [1160, 548, 2],
  [330, 582, 2], [608, 596, 2], [902, 564, 2],
];

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '1200px',
          height: '630px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          position: 'relative',
          backgroundColor: '#070917',
          backgroundImage:
            'radial-gradient(900px 520px at 72% 12%, rgba(123,92,240,0.28), rgba(7,9,23,0) 62%),' +
            'radial-gradient(760px 460px at 20% 88%, rgba(217,185,108,0.16), rgba(7,9,23,0) 60%)',
        }}
      >
        {STARS.map(([x, y, r], i) => (
          <div
            key={i}
            style={{
              position: 'absolute',
              left: `${x}px`,
              top: `${y}px`,
              width: `${r}px`,
              height: `${r}px`,
              borderRadius: `${r}px`,
              backgroundColor: i % 4 === 0 ? GOLD_BRIGHT : STAR,
              opacity: i % 3 === 0 ? 0.85 : 0.5,
            }}
          />
        ))}

        {/* Wordmark */}
        <div
          style={{
            display: 'flex',
            fontSize: '30px',
            letterSpacing: '16px',
            color: GOLD,
            textTransform: 'uppercase',
            marginBottom: '30px',
            paddingLeft: '16px',
          }}
        >
          Astralis
        </div>

        {/* Headline */}
        <div
          style={{
            display: 'flex',
            fontSize: '76px',
            fontWeight: 600,
            color: STAR,
            textAlign: 'center',
            lineHeight: 1.1,
            maxWidth: '980px',
            paddingLeft: '40px',
            paddingRight: '40px',
          }}
        >
          Name a Star for Someone Special
        </div>

        {/* Rule */}
        <div
          style={{
            display: 'flex',
            width: '140px',
            height: '1px',
            backgroundColor: GOLD,
            opacity: 0.65,
            marginTop: '40px',
            marginBottom: '28px',
          }}
        />

        {/* Subtitle */}
        <div
          style={{
            display: 'flex',
            fontSize: '28px',
            color: MUTE,
            textAlign: 'center',
            maxWidth: '860px',
            lineHeight: 1.45,
            paddingLeft: '40px',
            paddingRight: '40px',
          }}
        >
          A personalised certificate, celestial coordinates and a keepsake to last a lifetime
        </div>

        {/* Honest footer — the same disclosure the site leads with */}
        <div
          style={{
            display: 'flex',
            position: 'absolute',
            bottom: '38px',
            fontSize: '19px',
            color: MUTE,
            opacity: 0.75,
            letterSpacing: '1px',
          }}
        >
          Symbolic star naming · astralisregistry.com
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: {
        'cache-control': 'public, max-age=86400, s-maxage=604800, immutable',
      },
    }
  );
}
