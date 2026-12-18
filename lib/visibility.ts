// Destination: lib/visibility.ts
// Server-side read of the shared admin switch siteSettings/taxCalculator { isPublic }.
// Cached with the "minutes" profile (re-checked about every minute). Any error = hidden.
import { cacheLife } from 'next/cache';

const PROJECT_ID = 'riyadhconnect-9520a';
const SETTINGS_URL = `https://firestore.googleapis.com/v1/projects/${PROJECT_ID}/databases/(default)/documents/siteSettings/taxCalculator`;

export const SITE_URL = 'https://www.hisaabksa.com';

export async function isCalculatorPublic(): Promise<boolean> {
  'use cache';
  cacheLife('minutes');
  try {
    const res = await fetch(SETTINGS_URL);
    if (!res.ok) return false;
    const data = await res.json();
    return data?.fields?.isPublic?.booleanValue === true;
  } catch {
    return false;
  }
}
