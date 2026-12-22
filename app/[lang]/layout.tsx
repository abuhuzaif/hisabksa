// Destination: app/[lang]/layout.tsx
// Root layout for all three languages: /en, /ar, /ur.
import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import { LOCALES, hasLocale, getDictionary } from '@/lib/i18n';
import PwaSetup from '@/components/pwa/PwaSetup';
import AppSplash from '@/components/pwa/AppSplash';
import { SPLASH_SCRIPT } from '@/components/pwa/splashScript';
import '../globals.css';

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export const metadata: Metadata = {
  metadataBase: new URL('https://www.hisaabksa.com'),
  applicationName: 'Hisaab KSA',
  icons: {
    icon: [
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icons/icon-192.png', sizes: '192x192', type: 'image/png' },
    ],
    apple: '/icons/apple-touch-icon.png',
  },
  // iPhone "Add to Home Screen": open full-screen like an app
  appleWebApp: { capable: true, title: 'Hisaab KSA', statusBarStyle: 'default' },
};

// Browser bar colour on Android / installed app
export const viewport: Viewport = { themeColor: '#005744' };

const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': 'https://www.hisaabksa.com/#organization',
      name: 'Hisaab KSA',
      alternateName: ['hisaabksa', 'HisaabKSA', 'hisaabksa.com', 'حساب'],
      url: 'https://www.hisaabksa.com',
      logo: 'https://www.hisaabksa.com/icon.svg',
      description:
        'Free business tax tools for expatriates and business owners in Saudi Arabia — VAT, Zakat and income tax estimates in English, Arabic and Urdu.',
      areaServed: { '@type': 'Country', name: 'Saudi Arabia' },
      parentOrganization: { '@id': 'https://www.myksaconnect.com/#organization' },
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.hisaabksa.com/#website',
      url: 'https://www.hisaabksa.com',
      name: 'Hisaab KSA',
      publisher: { '@id': 'https://www.hisaabksa.com/#organization' },
      inLanguage: ['en', 'ar', 'ur'],
    },
  ],
};

// Web fonts for Arabic and Urdu (loaded by the browser, not at build time).
const FONT_LINKS: Record<string, string | undefined> = {
  ar: 'https://fonts.googleapis.com/css2?family=Noto+Sans+Arabic:wght@400;600;700;800&display=swap',
  // Urdu: Naskh style — clear and easy to read on screens (Nastaliq is too cramped for forms/tables).
  ur: 'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap',
};

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const dict = getDictionary(lang);
  const fontHref = FONT_LINKS[lang];

  return (
    <html lang={lang} dir={dict.dir} suppressHydrationWarning>
      <head>
        {/* Installed-app splash: decided before the first paint */}
        <script dangerouslySetInnerHTML={{ __html: SPLASH_SCRIPT }} />
        {fontHref && (
          <>
            <link rel="preconnect" href="https://fonts.googleapis.com" />
            <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
            <link rel="stylesheet" href={fontHref} />
          </>
        )}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(siteSchema) }} />
      </head>
      <body>
        <AppSplash lang={lang} />
        {children}
        <PwaSetup lang={lang} />
      </body>
    </html>
  );
}
