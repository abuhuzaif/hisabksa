// Destination: components/site/SiteChrome.tsx
// Shared header (logo, menu, language switcher) and footer for every page.
// The footer also shows the mission section and reviews & suggestions above it.
import Link from "next/link";
import AdminLogin from "@/components/AdminLogin";
import { LOCALES, getDictionary, type Locale } from "@/lib/i18n";
import { getGuide } from "@/lib/guide";
import { COMMUNITY } from "@/lib/i18n/community";
import Mission from "./Mission";
import Reviews from "./Reviews";
import cstyles from "./community.module.css";
import styles from "./site.module.css";

export function Logo() {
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

/** path = the page path without the language, e.g. "" or "/guide/misa-registration" */
function LanguageSwitcher({
  current,
  path,
}: {
  current: Locale;
  path: string;
}) {
  return (
    <nav className={styles.langs} aria-label="Language">
      {LOCALES.map((l) => (
        <Link
          key={l}
          href={`/${l}${path}`}
          hrefLang={l}
          lang={l}
          aria-current={l === current ? "page" : undefined}
        >
          {getDictionary(l).langName}
        </Link>
      ))}
    </nav>
  );
}

export function SiteHeader({
  lang,
  path,
  active,
}: {
  lang: Locale;
  path: string;
  active: "calculator" | "guide";
}) {
  const ui = getGuide(lang).ui;
  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <Link
          href={`/${lang}`}
          aria-label="Hisaab KSA"
          className={styles.logoLink}
        >
          <Logo />
        </Link>
        <LanguageSwitcher current={lang} path={path} />
      </div>
      <nav className={styles.menu} aria-label="Main">
        <div className={styles.menuInner}>
          <Link
            href={`/${lang}`}
            aria-current={active === "calculator" ? "page" : undefined}
          >
            <span aria-hidden="true">🧮</span> {ui.navCalculator}
          </Link>
          <Link
            href={`/${lang}/guide`}
            aria-current={active === "guide" ? "page" : undefined}
          >
            <span aria-hidden="true">📘</span> {ui.navGuide}
          </Link>
        </div>
      </nav>
    </header>
  );
}

export function SiteFooter({ lang }: { lang: Locale }) {
  const dict = getDictionary(lang);
  const [byBefore, byAfter] = dict.site.footerBy.split("{link}");
  return (
    <>
      <Mission lang={lang} />
      <Reviews lang={lang} />
      <footer className={styles.footer}>
        <div className={styles.footerInner}>
          <Logo />
          <p className={cstyles.footerMission}>
            {COMMUNITY[lang].footerMission}
          </p>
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
    </>
  );
}
