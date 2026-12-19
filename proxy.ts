// Destination: proxy.ts  (project root, next to package.json)
// Visiting hisaabksa.com/ (or /guide, /guide/<topic>) sends people to their language:
//   browser in Arabic → /ar,  in Urdu → /ur,  anything else → /en
import { NextResponse, type NextRequest } from 'next/server';

function pickLanguage(acceptLanguage: string | null): 'en' | 'ar' | 'ur' {
  const langs = (acceptLanguage ?? '')
    .split(',')
    .map((part) => {
      const [tag, q] = part.trim().split(';q=');
      return { tag: tag.toLowerCase(), q: q ? parseFloat(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);

  for (const { tag } of langs) {
    if (tag.startsWith('ar')) return 'ar';
    if (tag.startsWith('ur')) return 'ur';
    if (tag.startsWith('en')) return 'en';
  }
  return 'en';
}

export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  const lang = pickLanguage(request.headers.get('accept-language'));
  const path = request.nextUrl.pathname === '/' ? '' : request.nextUrl.pathname;
  url.pathname = `/${lang}${path}`;
  return NextResponse.redirect(url, 307);
}

// Only URLs without a language. Every other URL already has its language.
export const config = { matcher: ['/', '/guide', '/guide/:slug'] };
