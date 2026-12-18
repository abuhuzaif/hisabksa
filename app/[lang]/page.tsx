// Destination: app/[lang]/page.tsx
// Home page of www.hisaabksa.com in each language (/en, /ar, /ur).
// The page *is* the Saudi Arabia Business Tax Calculator.
// Shared admin switch (siteSettings/taxCalculator.isPublic):
//   hidden → visitors see "Coming soon", admins see the calculator with the admin bar.
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import TaxCalculatorClient from '@/components/tax/TaxCalculatorClient';
import AdminLogin from '@/components/AdminLogin';
import { LOCALES, hasLocale, getDictionary, type Locale } from '@/lib/i18n';
import { isCalculatorPublic, SITE_URL } from '@/lib/visibility';
import styles from './hisaab.module.css';

type Props = { params: Promise<{ lang: string }> };

const LANG_LINKS = { en: '/en', ar: '/ar', ur: '/ur', 'x-default': '/en' };

// Hero banner for each language (public/ folder)
const BANNERS: Record<Locale, string> = {
  en: '/hisaab-banner.webp',
  ar: '/hisaab-banner-ar.webp',
  ur: '/hisaab-banner-ur-v2.webp',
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
    },
    twitter: { card: 'summary', title: dict.meta.title, description: dict.meta.description },
  };
}

function Logo() {
  return (
    <span className={styles.logo} dir="ltr">
      <span className={styles.logoMark} aria-hidden="true">
        ح
      </span>
      <span className={styles.logoText}>
        Hisaab<b>KSA</b>
      </span>
    </span>
  );
}

function LanguageSwitcher({ current }: { current: Locale }) {
  return (
    <nav className={styles.langs} aria-label="Language">
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={`/${l}`}
          hrefLang={l}
          lang={l}
          aria-current={l === current ? 'page' : undefined}
        >
          {getDictionary(l).langName}
        </Link>
      ))}
    </nav>
  );
}

export default async function Home({ params }: Props) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const isPublic = await isCalculatorPublic();
  const [byBefore, byAfter] = dict.site.footerBy.split('{link}');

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

      <header className={styles.header}>
        <div className={styles.headerInner}>
          <Link href={`/${lang}`} aria-label="Hisaab KSA">
            <Logo />
          </Link>
          <div className={styles.headerRight}>
            <span className={styles.headerTag}>{dict.site.headerTag}</span>
            <LanguageSwitcher current={lang} />
          </div>
        </div>
      </header>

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

      <TaxCalculatorClient calc={dict.calc} faq={dict.faq} initialPublic={isPublic} hiddenFallback={comingSoon} />

      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Logo />
          <p>{dict.site.footerText}</p>
          <p className={styles.footerBy}>
            {byBefore}
            <a href="https://www.myksaconnect.com" rel="noopener">
              MYKSA Connect
            </a>
            {byAfter}
          </p>
          <div className={styles.footerAdmin}>
            <AdminLogin />
          </div>
        </div>
      </footer>
    </div>
  );
}
