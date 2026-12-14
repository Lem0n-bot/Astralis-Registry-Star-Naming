/**
 * /contact — a real, crawlable URL for content that previously existed only
 * inside the PAGES overlay in public/index.html. The copy and the email card
 * render server-side; only the form itself is a client component.
 * See app/lib/site-pages.js.
 */
import SitePage, { pageMetadata } from '../lib/site-page.js';
import ContactForm from './contact-form.js';

export const metadata = pageMetadata('contact');

export default function Page() {
  return (
    <SitePage slug="contact">
      <ContactForm />
    </SitePage>
  );
}
