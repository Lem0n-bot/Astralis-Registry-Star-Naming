/**
 * /occasions — the hub listing all eight occasion pages.
 *
 * Exists as its own page, not just as a nav menu: it targets the broader
 * "star naming gift ideas" intent and is what links the eight spokes together
 * for a crawler.
 */
import { OccasionsHub } from '../lib/occasion-page.js';
import { SITE_URL } from '../lib/site-url.js';

const title = 'Star Naming Gifts by Occasion · Astralis';
const description =
  "Name a star for a birthday, anniversary, wedding, Valentine's Day, Mother's Day, a new baby or in memory of someone — what to choose and when to order.";

export const metadata = {
  title,
  description,
  alternates: { canonical: `${SITE_URL}/occasions` },
  openGraph: {
    title,
    description,
    url: `${SITE_URL}/occasions`,
    siteName: 'Astralis',
    type: 'website',
    locale: 'en_AU',
    images: [{ url: `${SITE_URL}/og.png`, width: 1200, height: 630, alt: 'Astralis — name a star for someone special' }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [`${SITE_URL}/og.png`] },
};

export default function Page() {
  return <OccasionsHub />;
}
