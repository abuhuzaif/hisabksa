// Destination: components/site/Mission.tsx
// "Why we built Hisaab KSA" + vision + "before you pay any agent" checklist.
// Shown above the footer on every page (see SiteFooter in SiteChrome.tsx).
import Link from 'next/link';
import type { Locale } from '@/lib/i18n';
import { COMMUNITY } from '@/lib/i18n/community';
import styles from './community.module.css';

export default function Mission({ lang }: { lang: Locale }) {
  const c = COMMUNITY[lang];
  return (
    <section className={styles.mission} aria-labelledby="mission-title">
      <div className={styles.inner}>
        <span className={styles.badge}>{c.badge}</span>
        <h2 id="mission-title" className={styles.h2}>
          {c.title}
        </h2>
        <div className={styles.intro}>
          {c.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <h3 className={styles.h3}>{c.visionTitle}</h3>
        <ul className={styles.vision}>
          {c.vision.map((v) => (
            <li key={v.title}>
              <span className={styles.vIcon} aria-hidden="true">
                {v.icon}
              </span>
              <b>{v.title}</b>
              <span>{v.text}</span>
            </li>
          ))}
        </ul>

        <div className={styles.check}>
          <h3>🔎 {c.checkTitle}</h3>
          <ul>
            {c.checks.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
          <Link href={`/${lang}/guide`} className={styles.checkCta}>
            {c.checkCta}
          </Link>
        </div>
        <p className={styles.note}>{c.note}</p>
      </div>
    </section>
  );
}
