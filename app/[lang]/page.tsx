// Destination: app/[lang]/page.tsx
// Home page of www.hisaabksa.com in each language (/en, /ar, /ur).
// Business Setup Guide first (right under the banner), then the Tax Calculator.
// Shared admin switch (siteSettings/taxCalculator.isPublic):
//   hidden → visitors see "Coming soon", admins see the calculator with the admin bar.
import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import TaxCalculatorClient from '@/components/tax/TaxCalculatorClient';
import { SiteHeader, SiteFooter } from '@/components/site/SiteChrome';
import { LOCALES, hasLocale, getDictionary, type Locale } from '@/lib/i18n';
import { isCalculatorPublic, SITE_URL } from '@/lib/visibility';
import { getGuide } from '@/lib/guide';
import styles from './hisaab.module.css';

type Props = { params: Promise<{ lang: string }> };

const LANG_LINKS = { en: '/en', ar: '/ar', ur: '/ur', 'x-default': '/en' };

// Hero banner for each language (public/ folder)
const BANNERS: Record<Locale, string> = {
  en: '/hisaab-banner.webp',
  ar: '/hisaab-banner-ar.webp',
  ur: '/hisaab-banner-ur-v3.webp',
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const dict = getDictionary(lang);
  const isPublic = await isCalculatorPublic();
  const url = `${SITE_URL}/${lang}`;

  return {
    title: { absolute: dict.meta.title },
    description: dict.meta.description,
    keywords: dict.meta.keywords,
    alternates: { canonical: url, languages: LANG_LINKS },
    robots: isPublic
      ? { index: true, follow: true, googleBot: { index: true, follow: true, 'max-snippet': -1 } }
      : { index: false, follow: false },
    openGraph: {
      type: 'website',
      url,
      title: dict.meta.title,
      description: dict.meta.description,
      siteName: 'Hisaab KSA',
      locale: dict.ogLocale,
      alternateLocale: LOCALES.filter((l) => l !== lang).map((l) => getDictionary(l).ogLocale),
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Hisaab KSA — Business Setup Guide & Tax Calculator for Expatriates in Saudi Arabia' }],
    },
    twitter: { card: 'summary_large_image', images: ['/og-image.png'], title: dict.meta.title, description: dict.meta.description },
  };
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const isPublic = await isCalculatorPublic();
  const guide = getGuide(lang);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebApplication',
        name: dict.meta.title,
        url: `${SITE_URL}/${lang}`,
        description: dict.meta.description,
        inLanguage: lang,
        applicationCategory: 'FinanceApplication',
        operatingSystem: 'Any',
        isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'SAR' },
        publisher: { '@id': `${SITE_URL}/#organization` },
        areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
      },
      {
        '@type': 'FAQPage',
        inLanguage: lang,
        mainEntity: dict.faq.map((f) => ({
          '@type': 'Question',
          name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  };

  const comingSoon = (
    <section className={styles.soon}>
      <span className={styles.soonBadge}>{dict.site.soon.badge}</span>
      <h1>{dict.site.soon.title}</h1>
      <p>{dict.site.soon.text}</p>
      <ul className={styles.soonList}>
        {dict.site.soon.list.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <a className={styles.soonCta} href="https://www.myksaconnect.com/tools">
        {dict.site.soon.cta}
      </a>
    </section>
  );

  return (
    <div className={styles.page}>
      {isPublic && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      )}

      <SiteHeader lang={lang} path="" active="calculator" />

      {/* Hero banner in the page's language */}
      <div className={styles.banner}>
        <Image
          src={BANNERS[lang]}
          alt={dict.calc.heroTitle}
          width={2172}
          height={724}
          priority
          sizes="(max-width: 1100px) 100vw, 1100px"
        />
      </div>

      {/* Business Setup Guide — main feature, right under the banner */}
      <section className={styles.guideHero} aria-labelledby="guide-hero-title">
        <div className={styles.guideHeroText}>
          <span className={styles.guideHeroBadge}>{guide.hub.promoBadge}</span>
          <h2 id="guide-hero-title">{guide.hub.promoTitle}</h2>
          <p>{guide.hub.promoText}</p>
          <ol className={styles.guideHeroSteps}>
            {guide.roadmap.slice(0, 6).map((step, i) => (
              <li key={step.title}>
                <Link href={step.slug ? `/${lang}/guide/${step.slug}` : `/${lang}/guide`}>
                  <b>{i + 1}</b> {step.title}
                </Link>
              </li>
            ))}
            <li className={styles.guideHeroMore}>
              <Link href={`/${lang}/guide`}>+{guide.roadmap.length - 6}</Link>
            </li>
          </ol>
          <div className={styles.guideHeroActions}>
            <Link href={`/${lang}/guide`} className={styles.guideHeroCta}>
              📘 {guide.hub.promoCta} {lang === 'en' ? '→' : '←'}
            </Link>
            <a href="#calculator" className={styles.guideHeroCalc}>
              {guide.hub.promoCalc}
            </a>
          </div>
        </div>
        <Link href={`/${lang}/guide`} className={styles.guideHeroArt} aria-hidden="true" tabIndex={-1}>
          <span className={styles.guideHeroBook}>📘</span>
          <span className={styles.guideHeroCount}>{guide.hub.promoSteps}</span>
        </Link>
      </section>

      <div id="calculator" className={styles.calcAnchor}>
        <TaxCalculatorClient calc={dict.calc} faq={dict.faq} initialPublic={isPublic} hiddenFallback={comingSoon} />
      </div>

      <SiteFooter lang={lang} />
    </div>
  );
}
