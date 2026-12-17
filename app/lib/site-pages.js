/**
 * Content for the six standing information pages (FAQ, About, Contact, Terms,
 * Privacy, Refunds), rendered as real, crawlable routes by app/<slug>/page.js.
 *
 * WHY THIS EXISTS: these pages used to live only inside the `PAGES` object in
 * public/index.html, injected by openSubpage() behind an href="#" click
 * handler. That gave them no URL at all, so the site's most search-relevant
 * copy (what naming is, what you receive, how long delivery takes) was
 * invisible to search engines and unreachable by a direct link.
 *
 * DUPLICATE-CONTENT WARNING: public/index.html still carries its own copy in
 * `PAGES` to drive the in-site overlay, which must keep working with zero
 * tooling when the file is opened directly. The two copies must be edited
 * together - the same rule as the astralis.html / public/index.html pair.
 *
 * `body` is trusted, first-party HTML authored here. It is rendered with
 * dangerouslySetInnerHTML and must never interpolate user input.
 *
 * `updated` is not copy: it is the date the page's content last materially
 * changed (YYYY-MM-DD), published as <lastmod> by app/sitemap.js. Edit it when
 * you edit the copy, and leave it alone when you do not — every URL used to
 * report the build timestamp, which told a crawler nothing except that we
 * deploy often.
 */

/** Nav/footer and sitemap order. */
export const PAGE_SLUGS = ["faq", "about", "contact", "terms", "privacy", "refunds"];

export const SITE_PAGES = {
  faq: {
    title: `Frequently Asked Questions`,
    lede: `Everything you might like to know before, during and after naming a star with Astralis.`,
    description: `Answers about symbolic star naming with Astralis: what you receive, delivery times, certificate details, personalisation and support.`,
    updated: '2026-12-14',
    body: `<h2>What is Astralis?</h2><p>Astralis is a premium celestial gifting company. We help people dedicate a star to someone special through a beautifully personalised certificate, precise celestial coordinates and a luxury keepsake experience designed to be treasured for a lifetime.</p>
<h2>How does symbolic star naming work?</h2><p>You explore our interactive galaxy, choose an unnamed star, and give it a name of your choosing. We record the name, the star's catalogue reference and its coordinates permanently in the Astralis Registry, then craft your personalised certificate and star map.</p>
<h2>Is the star name officially recognised by scientific organisations?</h2><p>No, and we believe in being completely upfront about this. Astralis star naming is symbolic. Names are recorded in our own private registry and are not recognised by the International Astronomical Union or the scientific community. What you're giving is a meaningful gesture and a beautiful keepsake, not a scientific designation.</p>
<h2>What do customers receive?</h2><p>Every package includes a personalised certificate bearing the star's name, registry ID, celestial coordinates and star details. Depending on your package, you may also receive a custom star map, a museum-quality printed certificate in a luxury presentation folder, or a framed certificate inside a keepsake gift box.</p>
<h2>How long does delivery take?</h2><p>Digital certificates arrive in your inbox within minutes of ordering. Printed packages are produced and dispatched within 1 to 2 business days, with tracked shipping across Australia. Ultimate Gift orders receive priority processing. We currently ship within Australia only.</p>
<h2>What information is included on the certificate?</h2><p>The star's dedicated name, the recipient and occasion, your personal message, right ascension and declination, constellation, apparent magnitude, spectral class, galactic sector, a unique registry ID with verification QR code, and the official Astralis seal and registrar signatures.</p>
<h2>Can I choose my own star?</h2><p>Absolutely, and it's the best part. Our Astralis Registry explorer lets you fly through an interactive galaxy and personally discover your star, viewing its constellation, brightness and distance before you claim it. If you prefer, we can also allocate a beautiful star on your behalf.</p>
<h2>Can I personalise the certificate?</h2><p>Yes. You choose the star name, the recipient, the occasion and a personal message, and you can preview the certificate live as you type. Certificates are available in two finishes: Midnight (deep navy) and Ivory (classic light).</p>
<h2>What occasions are suitable for naming a star?</h2><p>Birthdays, anniversaries, weddings, Valentine's Day, Mother's Day, Father's Day, the arrival of a new baby, graduations, and memorial tributes. Truly, any moment you want to make permanent.</p>
<h2>What if I entered incorrect information?</h2><p>Contact us as soon as possible at <b>help.astralis@gmail.com</b>. If production of your certificate has not yet begun, we'll happily correct any details free of charge. Once a personalised item has entered production, changes are no longer possible, so please double-check spelling at checkout.</p>
<h2>What is included in digital and physical packages?</h2><p><b>Standard (digital)</b> includes the personalised certificate and star map as high-resolution PDFs, delivered instantly. <b>Premium</b> adds a museum-quality printed certificate and luxury presentation folder. <b>Ultimate Gift</b> includes everything in Premium plus a framed certificate, luxury gift box and priority processing.</p>
<h2>How can I contact support?</h2><p>Email us at <b>help.astralis@gmail.com</b>. Our support team typically responds within 1 to 2 business days.</p>
<p class="meta">Still curious? Visit our Contact page and we'll be happy to help.</p>`,
  },
  about: {
    title: `About Astralis`,
    lede: `A luxury celestial gifting house, born from the simple act of looking up.`,
    description: `Astralis is a premium celestial gifting house. Learn what we stand for, how each dedication is crafted, and why we are upfront that naming is symbolic.`,
    updated: '2026-12-14',
    body: `<p>Astralis began with a belief: the most meaningful gifts aren't things, they're moments made permanent. We are a premium celestial gifting company that allows you to symbolically dedicate a star to someone special, captured in a beautifully personalised certificate and keepsake experience.</p>
<p>Every Astralis dedication starts in our interactive registry, where you personally discover a star among thousands, learn its constellation and character, and give it a name that matters. From there, our team crafts your certificate with the care of a fine atelier: archival materials, gold detailing, precise celestial coordinates and your own words at the centre of it all.</p>
<div class="mission">"Our mission is to help people celebrate meaningful relationships and unforgettable moments through timeless celestial gifts inspired by the wonder of the night sky."</div>
<h2>What we stand for</h2>
<ul>
<li><b>Meaningful gifts, lasting memories.</b> A star dedication is a story the recipient keeps forever, with a permanent record in the Astralis Registry.</li>
<li><b>Life's most important moments.</b> From weddings and new arrivals to quiet tributes, we design for the occasions that deserve more than the ordinary.</li>
<li><b>Elegant presentation, premium quality.</b> Heavyweight archival papers, gold foil detailing, luxury folders and framed keepsakes, finished to gallery standard.</li>
<li><b>Personal in every detail.</b> Your star, your words, your choice of Midnight or Ivory finish, previewed live before you order.</li>
<li><b>Honesty as luxury.</b> Star naming is symbolic, and we say so plainly. We believe transparency is part of what makes a gift trustworthy and truly premium.</li>
</ul>
<h2>The experience</h2>
<p>We obsess over the moment of giving: the warp through the galaxy to find the star, the certificate unveiled from tissue inside its navy folder, the coordinates that mean you can point to the sky and say <b>that one is yours</b>. That feeling is our product. Everything else is craft in its service.</p>
<p class="meta">Astralis · Made under the southern sky · Melbourne, Australia</p>`,
  },
  contact: {
    title: `Contact Us`,
    lede: `Questions about an order, a star, or a surprise in progress? We would love to help.`,
    description: `Get in touch with Astralis support about an order, a star or a gift in progress. We typically reply within 1 to 2 business days.`,
    updated: '2026-12-14',
    body: `<div class="contact-cards">
<a href="mailto:help.astralis@gmail.com"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg><span><span class="k">Email</span><br><span class="v">help.astralis@gmail.com</span></span></a>
</div>`,
  },
  terms: {
    title: `Terms & Conditions`,
    lede: `Please read these terms carefully before purchasing. They keep things fair, clear and beautiful for everyone.`,
    description: `Astralis Terms & Conditions: the symbolic nature of star naming, personalisation accuracy, delivery, pricing, refunds and acceptable naming.`,
    updated: '2026-12-14',
    body: `<h2>1. About our service</h2><p>Astralis provides symbolic star naming services and commemorative products, including personalised certificates, star maps and keepsake packaging. By placing an order, you agree to these Terms & Conditions.</p>
<h2>2. Symbolic nature of star naming</h2><p>Star names dedicated through Astralis are symbolic. A dedication does not grant ownership of, or any legal rights over, any celestial body, and is not recognised by the International Astronomical Union or any scientific organisation. All registrations are maintained exclusively within the Astralis Registry, our private commemorative database.</p>
<h2>3. Personalisation accuracy</h2><p>Customers are responsible for providing accurate personalisation information, including star names, recipient names, messages and delivery details. Please review all details carefully before completing checkout. Once production of a personalised item begins, personalisation details cannot be changed.</p>
<h2>4. Acceptable naming</h2><p>Astralis reserves the right to refuse, cancel or amend any naming request that is inappropriate, offensive, defamatory, infringing or otherwise unlawful, at our sole discretion. Where an order is refused on these grounds prior to production, a full refund will be issued.</p>
<h2>5. Delivery</h2><p>Digital products are typically delivered within minutes of order confirmation. Physical products are dispatched within stated processing times. All delivery timeframes are estimates only and do not constitute a guarantee. Astralis is not liable for delays caused by carriers, customs or events beyond our reasonable control.</p>
<h2>6. Pricing and payment</h2><p>All prices are displayed in Australian dollars (AUD) and include applicable taxes unless stated otherwise. Payment is processed securely at checkout via our third-party payment providers.</p>
<h2>7. Intellectual property</h2><p>All Astralis branding, certificate designs, registry content and website materials remain the property of Astralis and may not be reproduced without written permission.</p>
<h2>8. Refunds</h2><p>Refunds are governed by our Refund Policy, which forms part of these terms, and by your rights under the Australian Consumer Law.</p>
<h2>9. Agreement</h2><p>By purchasing from Astralis, you confirm that you have read, understood and agreed to these Terms & Conditions.</p>
<p class="meta">Last updated: June 2026 · Astralis, Melbourne, Australia</p>`,
  },
  privacy: {
    title: `Privacy Policy`,
    lede: `Your trust matters as much as your star. Here is exactly how we handle your information.`,
    description: `How Astralis collects, uses and protects your information when you place an order or contact us, including payment processing and your rights.`,
    updated: '2026-12-14',
    body: `<h2>1. Information we collect</h2><p>When you place an order or contact us, we collect information you provide, such as your name, email address, phone number, delivery address, personalisation details (including star names, recipient names and messages) and order history.</p>
<h2>2. Order processing</h2><p>We use your information to process orders, produce your personalised products, maintain your entry in the Astralis Registry, arrange delivery and provide order updates.</p>
<h2>3. Payment processing</h2><p>Payments are handled by secure third-party payment providers. Astralis does not store your full card details on our systems.</p>
<h2>4. Customer support</h2><p>When you contact our support team, we keep a record of the communication so we can resolve your enquiry and improve our service.</p>
<h2>5. Website analytics &amp; cookies</h2><p>We use <b>Google Analytics (GA4)</b> to understand how visitors use our website — such as pages viewed and features used — so we can improve the experience. Analytics data is aggregated wherever possible.</p><p>Google Analytics sets cookies <b>only after you accept</b> via our cookie banner. If you decline, no analytics cookies are set and GA4 is never loaded. You can <b>withdraw consent at any time</b> by clearing this site's cookies and site data in your browser; the consent banner will then reappear on your next visit so you can choose again. Essential cookies needed for secure checkout are always active and set no analytics data.</p>
<h2>6. Marketing emails</h2><p>With your consent, we may send occasional emails about new products and offers. Every marketing email includes a one-click unsubscribe link, and you can opt out at any time.</p>
<h2>7. Data security</h2><p>We protect your information with industry-standard measures, including SSL encryption in transit, access controls and secure hosting. No method of storage is completely infallible, but we treat your data with the same care we put into our certificates.</p>
<h2>8. Third-party service providers</h2><p>We share information only with trusted providers who help us operate, such as payment processors, print partners, delivery carriers and email services, and only to the extent needed to fulfil your order.</p>
<h2>9. Your rights</h2><p>In line with the Australian Privacy Principles under the Privacy Act 1988 (Cth), you may request access to, correction of, or deletion of your personal information at any time by contacting <b>help.astralis@gmail.com</b>. We will respond within a reasonable period.</p>
<p class="meta">Last updated: June 2026 · Astralis complies with Australian privacy standards.</p>`,
  },
  refunds: {
    title: `Refund Policy`,
    lede: `Every Astralis piece is made personally for you. Here is how we make things right if something goes wrong.`,
    description: `The Astralis refund policy: when personalised orders can be refunded, damaged or faulty items, and your rights under Australian Consumer Law.`,
    updated: '2026-12-14',
    body: `<p>Because Astralis products are personalised to your exact specifications, they are crafted individually for each order. This policy explains when refunds or replacements apply, alongside your rights under the Australian Consumer Law.</p>
<h2>When we will refund or replace</h2>
<ul>
<li>The delivered item arrives <b>damaged</b>.</li>
<li>The delivered item contains a <b>manufacturing defect</b>.</li>
<li>The delivered item is <b>significantly different</b> from what was ordered.</li>
</ul>
<p>In any of these cases we will offer a replacement or full refund, whichever you prefer, at no cost to you.</p>
<h2>When refunds are not available</h2>
<ul>
<li>Incorrect names submitted by the customer.</li>
<li>Incorrect messages submitted by the customer.</li>
<li>Incorrect star selections made by the customer.</li>
<li>Change of mind.</li>
<li>Personalised products that have already been produced or shipped.</li>
</ul>
<p>Please review all personalisation details carefully before completing your order. If you spot an error, contact us immediately; we can correct details free of charge any time before production begins.</p>
<h2>How to make a claim</h2>
<p>Contact our support team at <b>help.astralis@gmail.com</b> within <b>7 days</b> of receiving a damaged item, including your order number and <b>photographic evidence</b> of the damage or defect. We'll assess your claim promptly and arrange a replacement or refund.</p>
<h2>Digital products</h2><p>If a digital certificate fails to arrive or contains a production error on our part, we will reissue it promptly at no charge.</p>
<p class="meta">This policy operates alongside, and does not limit, your rights under the Australian Consumer Law. Last updated: June 2026.</p>`,
  },
};

export const getPage = (slug) => SITE_PAGES[slug] || null;
