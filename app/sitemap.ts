// Destination: app/sitemap.ts
// - Calculator home pages (/en, /ar, /ur): listed only when the admin has made the calculator public.
// - Business Setup Guide pages: always listed.
// Each entry tells Google about the other two languages (hreflang).
import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n';
import { isCalculatorPublic, SITE_URL } from '@/lib/visibility';
import { GUIDE_SLUGS, LAST_CHECKED } from '@/lib/guide';

function entriesFor(path: string, priority: number, lastModified: Date): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}${path}`]));
  return LOCALES.map((l) => ({
    url: `${SITE_URL}/${l}${path}`,
    lastModified,
    changeFrequency: 'weekly' as const,
    priority: l === 'en' ? priority : Math.round((priority - 0.1) * 10) / 10,
    alternates: { languages },
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const guideDate = new Date(`${LAST_CHECKED}T00:00:00Z`);
  const entries: MetadataRoute.Sitemap = [];

  if (await isCalculatorPublic()) entries.push(...entriesFor('', 1, new Date()));

  entries.push(...entriesFor('/guide', 0.9, guideDate));
  for (const slug of GUIDE_SLUGS) entries.push(...entriesFor(`/guide/${slug}`, 0.8, guideDate));

  return entries;
}
