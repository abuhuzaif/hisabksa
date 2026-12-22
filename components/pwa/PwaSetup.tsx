// Destination: components/pwa/PwaSetup.tsx
// Registers the service worker and shows a small "Install the app" bar.
//  • Android / Chrome / Edge: real "Install" button (browser's install prompt).
//  • iPhone / iPad (Safari): short instructions — Share ⬆ → "Add to Home Screen".
//  • Phones and tablets only — not on laptops/desktops (unless ?install=1).
//  • Hidden when already opened as the installed app, or for 14 days after "Not now".
//  • Link with ?install=1 (e.g. from the MYKSA Connect app): the bar shows straight
//    away, even after "Not now"; if the browser can't offer its own Install button
//    (in-app browser, Samsung Internet…), it shows how to add it from the menu.
'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import styles from './pwa.module.css';

type Lang = 'en' | 'ar' | 'ur';

const TEXT: Record<Lang, { title: string; text: string; install: string; later: string; ios: string; manual: string }> = {
  en: {
    title: 'Install Hisaab KSA',
    text: 'Add it to your home screen — opens like an app, works offline.',
    install: 'Install',
    later: 'Not now',
    ios: 'On iPhone: tap Share ⬆ then "Add to Home Screen".',
    manual: 'Open this page in Chrome, tap the menu ⋮ and choose "Install app" or "Add to Home screen".',
  },
  ar: {
    title: 'ثبّت تطبيق حساب',
    text: 'أضفه إلى الشاشة الرئيسية — يفتح كتطبيق ويعمل دون إنترنت.',
    install: 'تثبيت',
    later: 'ليس الآن',
    ios: 'على الآيفون: اضغط مشاركة ⬆ ثم "إضافة إلى الشاشة الرئيسية".',
    manual: 'افتح هذه الصفحة في متصفح Chrome، واضغط القائمة ⋮ ثم اختر "تثبيت التطبيق" أو "إضافة إلى الشاشة الرئيسية".',
  },
  ur: {
    title: 'Hisaab KSA ایپ انسٹال کریں',
    text: 'اسے ہوم اسکرین پر لگائیں — ایپ کی طرح کھلے گی اور انٹرنیٹ کے بغیر بھی چلے گی۔',
    install: 'انسٹال',
    later: 'ابھی نہیں',
    ios: 'آئی فون پر: شیئر ⬆ دبائیں، پھر "Add to Home Screen"۔',
    manual: 'یہ صفحہ Chrome میں کھولیں، مینو ⋮ دبائیں اور "Install app" یا "Add to Home screen" چنیں۔',
  },
};

const DISMISS_KEY = 'hisaab_install_dismissed';
const DISMISS_DAYS = 14;

type InstallEvent = Event & { prompt: () => Promise<void>; userChoice: Promise<{ outcome: string }> };

export default function PwaSetup({ lang }: { lang: Lang }) {
  const t = TEXT[lang];
  const [installEvent, setInstallEvent] = useState<InstallEvent | null>(null);
  const [showIos, setShowIos] = useState(false);
  const [showManual, setShowManual] = useState(false); // ?install=1 but no Install button from the browser

  useEffect(() => {
    // 1. Service worker (production only, so local development stays simple)
    if ('serviceWorker' in navigator && process.env.NODE_ENV === 'production') {
      navigator.serviceWorker.register('/sw.js').catch(() => undefined);
    }

    // 2. Already installed, or dismissed recently? Then show nothing.
    const standalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      (navigator as Navigator & { standalone?: boolean }).standalone === true;
    if (standalone) return;
    // ?install=1 — the person came to install it (e.g. from the MYKSA Connect app)
    const asked = new URLSearchParams(window.location.search).get('install') === '1';
    // Laptop / desktop: no bar (Chrome still shows its own small install icon in the
    // address bar). The bar is for phones and tablets, or when ?install=1 asks for it.
    const ua = navigator.userAgent;
    const isIos = /iphone|ipad|ipod/i.test(ua) || (ua.includes('Macintosh') && navigator.maxTouchPoints > 1);
    const isMobile = isIos || /android|mobile/i.test(ua);
    if (!isMobile && !asked) return;
    if (!asked) {
      try {
        const last = Number(localStorage.getItem(DISMISS_KEY) || 0);
        if (Date.now() - last < DISMISS_DAYS * 86_400_000) return;
      } catch {
        /* storage blocked — still show */
      }
    }

    // 3. Android / Chrome: wait for the browser to say the app can be installed
    let gotPrompt = false;
    const onPrompt = (e: Event) => {
      e.preventDefault();
      gotPrompt = true;
      setShowManual(false);
      setInstallEvent(e as InstallEvent);
    };
    window.addEventListener('beforeinstallprompt', onPrompt);

    // 4. iPhone / iPad Safari: no install prompt exists — show instructions instead
    const isSafari = /safari/i.test(ua) && !/crios|fxios|edgios/i.test(ua);
    let iosTimer: ReturnType<typeof setTimeout> | undefined;
    if (isIos && (isSafari || asked)) iosTimer = setTimeout(() => setShowIos(true), asked ? 300 : 1500);

    // 5. Asked to install on Android, but the browser gave no Install button
    //    within 4 s (in-app browser, Samsung Internet…): show the menu steps.
    let manualTimer: ReturnType<typeof setTimeout> | undefined;
    if (asked && !isIos) manualTimer = setTimeout(() => { if (!gotPrompt) setShowManual(true); }, 4000);

    return () => {
      window.removeEventListener('beforeinstallprompt', onPrompt);
      if (iosTimer) clearTimeout(iosTimer);
      if (manualTimer) clearTimeout(manualTimer);
    };
  }, []);

  function dismiss() {
    try {
      localStorage.setItem(DISMISS_KEY, String(Date.now()));
    } catch {
      /* ignore */
    }
    setInstallEvent(null);
    setShowIos(false);
    setShowManual(false);
  }

  async function install() {
    if (!installEvent) return;
    await installEvent.prompt();
    await installEvent.userChoice.catch(() => undefined);
    setInstallEvent(null);
  }

  if (!installEvent && !showIos && !showManual) return null;

  return (
    <div className={styles.bar} role="dialog" aria-label={t.title}>
      <Image src="/icons/icon-192.png" alt="" width={44} height={44} className={styles.icon} />
      <div className={styles.text}>
        <strong>{t.title}</strong>
        <span>{installEvent ? t.text : showIos ? t.ios : t.manual}</span>
      </div>
      <div className={styles.actions}>
        {installEvent && (
          <button type="button" className={styles.install} onClick={install}>
            {t.install}
          </button>
        )}
        <button type="button" className={styles.later} onClick={dismiss}>
          {t.later}
        </button>
      </div>
    </div>
  );
}
