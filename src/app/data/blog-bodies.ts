import { L } from '../core/i18n';
import { BLOG_POSTS } from './blog';

import makingOfDe from '../../content/blog/wie-diese-website-gebaut-ist.de.md';
import makingOfEn from '../../content/blog/wie-diese-website-gebaut-ist.en.md';
import lizenzrisikoDe from '../../content/blog/lizenzrisiko-in-component-libraries.de.md';
import lizenzrisikoEn from '../../content/blog/lizenzrisiko-in-component-libraries.en.md';
import freelancerKiDe from '../../content/blog/was-bleibt-fuer-it-freelancer.de.md';
import freelancerKiEn from '../../content/blog/was-bleibt-fuer-it-freelancer.en.md';
import kostenrechnungDe from '../../content/blog/lohnt-sich-it-freelancing.de.md';
import kostenrechnungEn from '../../content/blog/lohnt-sich-it-freelancing.en.md';
import usaMarktDe from '../../content/blog/usa-als-fruehindikator.de.md';
import usaMarktEn from '../../content/blog/usa-als-fruehindikator.en.md';

/**
 * Artikeltexte pro Slug — als Markdown zur Buildzeit eingebunden (src/content/blog/<slug>.<lang>.md).
 * Nur von der Artikel-Ansicht importiert, damit das Markdown nicht im Startseiten-Bundle landet.
 */
const BODIES: Record<string, L> = {
  'wie-diese-website-gebaut-ist': { de: makingOfDe, en: makingOfEn },
  'lizenzrisiko-in-component-libraries': { de: lizenzrisikoDe, en: lizenzrisikoEn },
  'was-bleibt-fuer-it-freelancer': { de: freelancerKiDe, en: freelancerKiEn },
  'lohnt-sich-it-freelancing': { de: kostenrechnungDe, en: kostenrechnungEn },
  'usa-als-fruehindikator': { de: usaMarktDe, en: usaMarktEn },
};

// Schlägt beim Prerendern (Build) fehl statt still einen leeren Artikel auszuliefern,
// wenn ein Eintrag in blog-posts.json hier keinen Body hat.
for (const post of BLOG_POSTS) {
  if (!BODIES[post.slug]) {
    throw new Error(`Blogpost "${post.slug}" hat keinen Body in blog-bodies.ts`);
  }
}
// Und umgekehrt: ein Body ohne Metadaten (z.B. Tippfehler im Slug) wäre still tot.
for (const slug of Object.keys(BODIES)) {
  if (!BLOG_POSTS.some((post) => post.slug === slug)) {
    throw new Error(`blog-bodies.ts hat einen Body für unbekannten Slug "${slug}"`);
  }
}

export function postBody(slug: string): L | undefined {
  return BODIES[slug];
}
