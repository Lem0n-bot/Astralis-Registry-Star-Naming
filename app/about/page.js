/**
 * /about — a real, crawlable URL for content that previously existed only
 * inside the PAGES overlay in public/index.html. Server-rendered, no client
 * JavaScript. See app/lib/site-pages.js.
 */
import SitePage, { pageMetadata } from '../lib/site-page.js';

export const metadata = pageMetadata('about');

export default function Page() {
  return <SitePage slug="about" />;
}
