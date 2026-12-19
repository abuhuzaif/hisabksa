// Destination: lib/guide/index.ts
import type { Locale } from '@/lib/i18n';
import type { GuideContent, GuideGroup } from './types';
import { guideEn } from './en';
import { guideAr } from './ar';
import { guideUr } from './ur';

/** Update this date whenever the guide is re-checked against official sources. */
export const LAST_CHECKED = '2026-12-19';

/** Reading order of the detailed pages (also used for Next / Previous links). */
export const GUIDE_SLUGS = [
  'can-expats-own-business',
  'company-types',
  'capital-and-restricted-activities',
  'misa-registration',
  'commercial-registration',
  'chamber-of-commerce',
  'ejar-national-address',
  'balady-civil-defense',
  'business-bank-account',
  'zatca-zakat-vat',
  'staff-qiwa-gosi-muqeem',
  'iqama-and-visas',
  'yearly-checklist',
] as const;

export const GROUP_ORDER: GuideGroup[] = ['basics', 'setup', 'types', 'help'];

const guides: Record<Locale, GuideContent> = { en: guideEn, ar: guideAr, ur: guideUr };

export const getGuide = (lang: Locale): GuideContent => guides[lang];

/** The date a page was last checked (its own date, or the guide-wide date). */
export const topicChecked = (t: { lastChecked?: string }): string => t.lastChecked ?? LAST_CHECKED;

/** Newest check date across all pages — used as the guide's version for the app. */
export function guideVersion(lang: Locale): string {
  const g = guides[lang];
  return GUIDE_SLUGS.map((s) => topicChecked(g.topics[s])).sort().at(-1) ?? LAST_CHECKED;
}

/** Pages with a rule change, newest first (for "Recent rule changes"). */
export function recentChanges(lang: Locale, limit = 5) {
  const g = guides[lang];
  return GUIDE_SLUGS.filter((s) => g.topics[s].changedOn)
    .map((slug) => ({ slug, topic: g.topics[slug], date: g.topics[slug].changedOn as string }))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, limit);
}

export const isGuideSlug = (slug: string): boolean => (GUIDE_SLUGS as readonly string[]).includes(slug);

/** Date in the reader's language, e.g. "19 December 2026" / "١٩ ديسمبر ٢٠٢٦" */
export function formatDate(iso: string, lang: Locale): string {
  const locale = lang === 'ar' ? 'ar-SA-u-ca-gregory' : lang === 'ur' ? 'ur-PK' : 'en-GB';
  return new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(
    new Date(`${iso}T00:00:00Z`),
  );
}

export type { GuideContent, GuideTopic } from './types';
