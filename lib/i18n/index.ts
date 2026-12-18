// Destination: lib/i18n/index.ts
import { en, type Dict } from './en';
import { ar } from './ar';
import { ur } from './ur';

export const LOCALES = ['en', 'ar', 'ur'] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = 'en';

const dictionaries: Record<Locale, Dict> = { en, ar, ur };

export const hasLocale = (value: string): value is Locale => (LOCALES as readonly string[]).includes(value);

export const getDictionary = (locale: Locale): Dict => dictionaries[locale];

export { fill } from './fill';

export type { Dict };
