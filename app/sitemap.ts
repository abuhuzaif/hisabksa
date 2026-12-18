// Destination: app/sitemap.ts
// All three language pages, listed only once the admin has made the calculator public.
// Each entry tells Google about the other two languages (hreflang).
import type { MetadataRoute } from 'next';
import { LOCALES } from '@/lib/i18n';
import { isCalculatorPublic, SITE_URL } from '@/lib/visibility';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!(await isCalculatorPublic())) return [];
  const languages = Object.fromEntries(LOCALES.map((l) => [l, `${SITE_URL}/${l}`]));
  return LOCALES.map((l) => ({
    url: `${SITE_URL}/${l}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: l === 'en' ? 1 : 0.9,
    alternates: { languages },
  }));
}
