// Destination: app/api/guide/[lang]/route.ts
// JSON feed of the Business Setup Guide for the Hisaab KSA app:
//   https://www.hisaabksa.com/api/guide/en  (also /ar and /ur)
// The app downloads it, keeps a copy for offline use, and only re-downloads when "version" changes.
// Built at deploy time — updating the guide files and pushing updates the feed automatically.
import { LOCALES, hasLocale, getDictionary } from '@/lib/i18n';
import { getGuide, GUIDE_SLUGS, guideVersion, topicChecked } from '@/lib/guide';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export async function GET(_request: Request, { params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!hasLocale(lang)) return Response.json({ error: 'unknown language' }, { status: 404 });

  const g = getGuide(lang);
  const body = {
    schema: 1,
    version: guideVersion(lang),
    lang,
    dir: getDictionary(lang).dir,
    ui: g.ui,
    hub: g.hub,
    roadmap: g.roadmap,
    topics: GUIDE_SLUGS.map((slug) => ({ slug, ...g.topics[slug], lastChecked: topicChecked(g.topics[slug]) })),
  };

  return Response.json(body, {
    headers: { 'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800' },
  });
}
