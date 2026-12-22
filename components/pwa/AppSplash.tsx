// Destination: components/pwa/AppSplash.tsx
// Splash screen for the INSTALLED app (opened from the home-screen icon) — not shown in a normal browser tab.
//  • The inline script in <head> (splashScript.ts) decides before the first paint, so there is no flicker.
//  • Shows /splash.webp once per app launch (sessionStorage), ~2.2 s, tap anywhere to skip.
//  • Test in a normal browser by adding ?splash=1 to the address, e.g. localhost:3000/ur?splash=1
'use client';

import { useEffect, useState } from 'react';
import { SEEN_KEY } from './splashScript';
import styles from './splash.module.css';

type Lang = 'en' | 'ar' | 'ur';

const ALT: Record<Lang, string> = {
  en: 'Hisaab KSA — Business Setup Guide & Tax Calculator for Saudi Arabia',
  ar: 'Hisaab KSA — دليل تأسيس الأعمال وحاسبة الضرائب في السعودية',
  ur: 'Hisaab KSA — سعودی عرب بزنس سیٹ اپ گائیڈ اور ٹیکس کیلکولیٹر',
};

export default function AppSplash({ lang }: { lang: Lang }) {
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (html.getAttribute('data-splash') !== 'on') return;
    try {
      sessionStorage.setItem(SEEN_KEY, '1');
    } catch {
      /* ignore */
    }
    const fade = setTimeout(() => setLeaving(true), 2200);
    const done = setTimeout(() => html.removeAttribute('data-splash'), 2700);
    return () => {
      clearTimeout(fade);
      clearTimeout(done);
    };
  }, []);

  function skip() {
    setLeaving(true);
    setTimeout(() => document.documentElement.removeAttribute('data-splash'), 300);
  }

  return (
    <div className={`${styles.splash} ${leaving ? styles.leaving : ''}`} onClick={skip} aria-hidden="true">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/splash.webp" alt={ALT[lang]} className={styles.picture} width={810} height={1080} />
      <div className={styles.dots}>
        <span />
        <span />
        <span />
      </div>
    </div>
  );
}
