// Destination: app/[lang]/guide/page.tsx
// Business Setup Guide — main page (/en/guide, /ar/guide, /ur/guide)
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader, SiteFooter } from '@/components/site/SiteChrome';
import { LOCALES, hasLocale, getDictionary, fill } from '@/lib/i18n';
import { SITE_URL } from '@/lib/visibility';
import ReportIssue from '@/components/guide/ReportIssue';
import { getGuide, GUIDE_SLUGS, GROUP_ORDER, guideVersion, recentChanges, formatDate } from '@/lib/guide';
import styles from './guide.module.css';

type Props = { params: Promise<{ lang: string }> };

const LANG_LINKS = { en: '/en/guide', ar: '/ar/guide', ur: '/ur/guide', 'x-default': '/en/guide' };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const g = getGuide(lang);
  const url = `${SITE_URL}/${lang}/guide`;
  return {
    title: { absolute: g.hub.metaTitle },
    description: g.hub.metaDescription,
    alternates: { canonical: url, languages: LANG_LINKS },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1 } },
    openGraph: {
      type: 'website',
      url,
      title: g.hub.metaTitle,
      description: g.hub.metaDescription,
      siteName: 'Hisaab KSA',
      locale: getDictionary(lang).ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => getDictionary(l).ogLocale),
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Hisaab KSA — Tax Calculator & Expatriates Business Setup Guide for Saudi Arabia' }],
    },
    twitter: { card: 'summary_large_image', images: ['/og-image.png'], title: g.hub.metaTitle, description: g.hub.metaDescription },
  };
}

export default async function GuideHome({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const g = getGuide(lang);
  const firstSlug = GUIDE_SLUGS[0];
  const first = g.topics[firstSlug];
  const changes = recentChanges(lang);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: g.ui.breadcrumbHome, item: `${SITE_URL}/${lang}` },
          { '@type': 'ListItem', position: 2, name: g.ui.breadcrumbGuide, item: `${SITE_URL}/${lang}/guide` },
        ],
      },
      {
        '@type': 'ItemList',
        name: g.hub.title,
        inLanguage: lang,
        itemListElement: GUIDE_SLUGS.map((slug, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: g.topics[slug].title,
          url: `${SITE_URL}/${lang}/guide/${slug}`,
        })),
      },
    ],
  };

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader lang={lang} path="/guide" active="guide" />

      <main className={styles.main}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href={`/${lang}`}>{g.ui.breadcrumbHome}</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page">{g.ui.breadcrumbGuide}</span>
        </nav>

        <section className={styles.hero}>
          <span className={styles.heroIcon} aria-hidden="true">
            📘
          </span>
          <h1>{g.hub.title}</h1>
          <p>{g.hub.intro}</p>
          <p className={styles.checked}>✓ {fill(g.ui.lastChecked, { date: formatDate(guideVersion(lang), lang) })}</p>
        </section>

        {/* Start here */}
        <Link href={`/${lang}/guide/${firstSlug}`} className={styles.startHere}>
          <span className={styles.startIcon} aria-hidden="true">
            {first.icon}
          </span>
          <span>
            <strong>{g.hub.startHereTitle}</strong>
            <span>{g.hub.startHereText}</span>
            <em>
              {first.title} →
            </em>
          </span>
        </Link>

        {/* Recent rule changes (only when a page has changedOn) */}
        {changes.length > 0 && (
          <section className={styles.changeBox}>
            <h2>🆕 {g.ui.recentChanges}</h2>
            <ul className={styles.changeList}>
              {changes.map((c) => (
                <li key={c.slug}>
                  <Link href={`/${lang}/guide/${c.slug}`}>
                    {c.topic.icon} {c.topic.title}
                  </Link>
                  <small>{formatDate(c.date, lang)}</small>
                  {c.topic.changeNote && <span>{c.topic.changeNote}</span>}
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* A–Z roadmap */}
        <section className={styles.card}>
          <h2>{g.hub.roadmapTitle}</h2>
          <p className={styles.muted}>{g.hub.roadmapIntro}</p>
          <ol className={styles.roadmap}>
            {g.roadmap.map((step, i) => (
              <li key={step.title}>
                <span className={styles.stepNum}>{i + 1}</span>
                <div>
                  <h3>
                    {step.slug ? <Link href={`/${lang}/guide/${step.slug}`}>{step.title}</Link> : step.title}
                  </h3>
                  <p>{step.text}</p>
                  {step.slug ? (
                    <Link href={`/${lang}/guide/${step.slug}`} className={styles.readLink}>
                      {g.ui.readGuide} →
                    </Link>
                  ) : (
                    <span className={styles.soon}>{g.ui.comingSoon}</span>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Topics by group */}
        <section>
          <h2 className={styles.sectionTitle}>{g.hub.topicsTitle}</h2>
          {GROUP_ORDER.map((group) => {
            const slugs = GUIDE_SLUGS.filter((s) => g.topics[s].group === group);
            if (slugs.length === 0) return null;
            return (
              <div key={group} className={styles.group}>
                <h3 className={styles.groupTitle}>{g.ui.groups[group]}</h3>
                <div className={styles.topicGrid}>
                  {slugs.map((slug) => {
                    const t = g.topics[slug];
                    return (
                      <Link key={slug} href={`/${lang}/guide/${slug}`} className={styles.topicCard}>
                        <span className={styles.topicIcon} aria-hidden="true">
                          {t.icon}
                        </span>
                        <strong>{t.title}</strong>
                        <span>{t.description}</span>
                        <em>{g.ui.readGuide} →</em>
                      </Link>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>

        <CalcCta lang={lang} />
        <ReportIssue lang={lang} slug="_hub" labels={g.ui} />
        <p className={styles.disclaimer}>⚠ {g.ui.disclaimer}</p>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}

function CalcCta({ lang }: { lang: 'en' | 'ar' | 'ur' }) {
  const ui = getGuide(lang).ui;
  return (
    <aside className={styles.calcCta}>
      <span aria-hidden="true">🧮</span>
      <div>
        <strong>{ui.calcCtaTitle}</strong>
        <p>{ui.calcCtaText}</p>
      </div>
      <Link href={`/${lang}`}>{ui.calcCtaButton}</Link>
    </aside>
  );
}
