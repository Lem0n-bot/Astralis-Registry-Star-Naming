/**
 * /occasions/<slug> — the eight occasion landing pages.
 *
 * One dynamic route rather than eight folders; generateStaticParams prerenders
 * every slug at build time, so these are static HTML with no runtime cost.
 * An unknown slug 404s rather than rendering an empty shell.
 */
import { notFound } from 'next/navigation';
import OccasionPage, { occasionMetadata } from '../../lib/occasion-page.js';
import { OCCASION_SLUGS, getOccasion } from '../../lib/occasions.js';

export const dynamicParams = false;

export function generateStaticParams() {
  return OCCASION_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  return occasionMetadata(params?.slug);
}

export default function Page({ params }) {
  const slug = params?.slug;
  if (!getOccasion(slug)) notFound();
  return <OccasionPage slug={slug} />;
}
