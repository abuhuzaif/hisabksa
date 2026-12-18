// Destination: proxy.ts  (project root, next to package.json)
// Visiting hisaabksa.com/ sends people to their language:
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
  url.pathname = `/${pickLanguage(request.headers.get('accept-language'))}`;
  return NextResponse.redirect(url, 307);
}

// Only the bare home page "/" — every other URL already has its language.
export const config = { matcher: ['/'] };
