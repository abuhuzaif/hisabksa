// Destination: app/[lang]/guide/[slug]/page.tsx
// One detailed guide page, e.g. /ur/guide/misa-registration
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SiteHeader, SiteFooter } from '@/components/site/SiteChrome';
import { LOCALES, hasLocale, getDictionary, fill, type Locale } from '@/lib/i18n';
import { SITE_URL } from '@/lib/visibility';
import ReportIssue from '@/components/guide/ReportIssue';
import { getGuide, GUIDE_SLUGS, isGuideSlug, topicChecked, formatDate } from '@/lib/guide';
import styles from '../guide.module.css';

type Props = { params: Promise<{ lang: string; slug: string }> };

export function generateStaticParams() {
  return LOCALES.flatMap((lang) => GUIDE_SLUGS.map((slug) => ({ lang, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isGuideSlug(slug)) return {};
  const t = getGuide(lang).topics[slug];
  const url = `${SITE_URL}/${lang}/guide/${slug}`;
  const languages = {
    ...Object.fromEntries(LOCALES.map((l) => [l, `/${l}/guide/${slug}`])),
    'x-default': `/en/guide/${slug}`,
  };
  const title = `${t.title} | Hisaab KSA`;
  return {
    title: { absolute: title },
    description: t.description,
    alternates: { canonical: url, languages },
    robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1 } },
    openGraph: {
      type: 'article',
      url,
      title,
      description: t.description,
      siteName: 'Hisaab KSA',
      locale: getDictionary(lang).ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => getDictionary(l).ogLocale),
      modifiedTime: topicChecked(t),
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Hisaab KSA — Tax Calculator & Expatriates Business Setup Guide for Saudi Arabia' }],
    },
    twitter: { card: 'summary_large_image', images: ['/og-image.png'], title, description: t.description },
  };
}

export default async function GuideTopicPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!hasLocale(lang) || !isGuideSlug(slug)) notFound();
  const g = getGuide(lang);
  const t = g.topics[slug];
  const ui = g.ui;
  const idx = GUIDE_SLUGS.indexOf(slug as (typeof GUIDE_SLUGS)[number]);
  const prev = idx > 0 ? GUIDE_SLUGS[idx - 1] : null;
  const next = idx < GUIDE_SLUGS.length - 1 ? GUIDE_SLUGS[idx + 1] : null;
  const url = `${SITE_URL}/${lang}/guide/${slug}`;
  const checked = topicChecked(t);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: ui.breadcrumbHome, item: `${SITE_URL}/${lang}` },
          { '@type': 'ListItem', position: 2, name: ui.breadcrumbGuide, item: `${SITE_URL}/${lang}/guide` },
          { '@type': 'ListItem', position: 3, name: t.title, item: url },
        ],
      },
      {
        '@type': 'Article',
        headline: t.title,
        description: t.description,
        inLanguage: lang,
        url,
        dateModified: t.changedOn && t.changedOn > checked ? t.changedOn : checked,
        author: { '@id': `${SITE_URL}/#organization` },
        publisher: { '@id': `${SITE_URL}/#organization` },
        about: { '@type': 'Country', name: 'Saudi Arabia' },
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: t.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <SiteHeader lang={lang} path={`/guide/${slug}`} active="guide" />

      <main className={styles.main}>
        <nav className={styles.crumbs} aria-label="Breadcrumb">
          <Link href={`/${lang}`}>{ui.breadcrumbHome}</Link>
          <span aria-hidden="true">›</span>
          <Link href={`/${lang}/guide`}>{ui.breadcrumbGuide}</Link>
          <span aria-hidden="true">›</span>
          <span aria-current="page" className={styles.crumbLast}>
            {t.title}
          </span>
        </nav>

        <article>
          <header className={styles.topicHead}>
            <span className={styles.stepBadge} dir="ltr">
              {idx + 1} / {GUIDE_SLUGS.length}
            </span>
            <h1>
              <span aria-hidden="true">{t.icon}</span> {t.title}
            </h1>
            <p className={styles.checked}>✓ {fill(ui.lastChecked, { date: formatDate(checked, lang) })}</p>
            {t.changedOn && (
              <span className={styles.updated}>🆕 {fill(ui.updatedLabel, { date: formatDate(t.changedOn, lang) })}</span>
            )}
          </header>

          {t.changeNote && (
            <section className={styles.changeBox}>
              <h2>🆕 {ui.whatChanged}</h2>
              <p>{t.changeNote}</p>
            </section>
          )}

          {/* In short */}
          <section className={styles.inShort}>
            <h2>💡 {ui.inShort}</h2>
            <p>{t.inShort}</p>
          </section>

          {t.whoFor && (
            <section className={styles.card}>
              <h2>👤 {ui.whoFor}</h2>
              <p>{t.whoFor}</p>
            </section>
          )}

          {t.explain && (
            <section className={styles.card}>
              {t.explain.map((para) => (
                <p key={para}>{para}</p>
              ))}
            </section>
          )}

          {t.steps && (
            <section className={styles.card}>
              <h2>🪜 {ui.steps}</h2>
              <ol className={styles.steps}>
                {t.steps.map((s, i) => (
                  <li key={s.title}>
                    <span className={styles.stepNum}>{i + 1}</span>
                    <div>
                      <h3>{s.title}</h3>
                      <p>{s.text}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {t.documents && (
            <section className={styles.card}>
              <h2>📂 {ui.documents}</h2>
              <p className={styles.muted}>{t.documents.title}</p>
              <ul className={styles.checklist}>
                {t.documents.items.map((d) => (
                  <li key={d}>{d}</li>
                ))}
              </ul>
              {t.documents.note && <p className={styles.note}>ℹ️ {t.documents.note}</p>}
            </section>
          )}

          {t.facts && (
            <section className={styles.card}>
              <h2>⏱️ {ui.facts}</h2>
              <dl className={styles.facts}>
                {t.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}

          {t.warnings && (
            <section className={styles.warnBox}>
              <h2>⚠️ {ui.warnings}</h2>
              <ul>
                {t.warnings.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </section>
          )}

          {t.tips && (
            <section className={styles.tipBox}>
              <h2>✅ {ui.tips}</h2>
              <ul>
                {t.tips.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
            </section>
          )}

          <section className={styles.card}>
            <h2>❓ {ui.faq}</h2>
            <div className={styles.faq}>
              {t.faq.map((f, i) => (
                <details key={f.q} open={i === 0}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          <section className={styles.card}>
            <h2>🔗 {ui.officialLinks}</h2>
            <ul className={styles.links}>
              {t.links.map((l) => (
                <li key={l.url}>
                  <a href={l.url} target="_blank" rel="noopener noreferrer">
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </article>

        <ReportIssue lang={lang} slug={slug} labels={ui} />

        <PrevNext lang={lang} prev={prev} next={next} />

        <aside className={styles.calcCta}>
          <span aria-hidden="true">🧮</span>
          <div>
            <strong>{ui.calcCtaTitle}</strong>
            <p>{ui.calcCtaText}</p>
          </div>
          <Link href={`/${lang}`}>{ui.calcCtaButton}</Link>
        </aside>

        <p className={styles.disclaimer}>⚠ {ui.disclaimer}</p>
      </main>

      <SiteFooter lang={lang} />
    </div>
  );
}

function PrevNext({ lang, prev, next }: { lang: Locale; prev: string | null; next: string | null }) {
  const g = getGuide(lang);
  return (
    <nav className={styles.prevNext} aria-label={g.ui.allTopics}>
      {prev ? (
        <Link href={`/${lang}/guide/${prev}`}>
          <small>{g.ui.prevTopic}</small>
          <span>
            {g.topics[prev].icon} {g.topics[prev].title}
          </span>
        </Link>
      ) : (
        <span />
      )}
      <Link href={`/${lang}/guide`} className={styles.allLink}>
        📘 {g.ui.allTopics}
      </Link>
      {next ? (
        <Link href={`/${lang}/guide/${next}`} className={styles.nextLink}>
          <small>{g.ui.nextTopic}</small>
          <span>
            {g.topics[next].icon} {g.topics[next].title}
          </span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
