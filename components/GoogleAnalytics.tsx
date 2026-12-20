"use client";

/**
 * Google Analytics 4 for hisaabksa.com (Measurement ID G-3PT5S1DRSW).
 *
 * Also counts, with no change to any other file:
 *   - call_click      → any tap on a "tel:" link (Call button)
 *   - whatsapp_click  → any tap on a wa.me / api.whatsapp.com link (WhatsApp button)
 * Other files can send their own events with track(), e.g.
 *   track("calculate", { tool: "business_tax" })
 *
 * Our own visits: open the site once with ?internal=1 on each phone/PC
 * (?internal=0 turns it off). GA4's "Internal Traffic" filter then hides them.
 */

import Script from "next/script";
import { useEffect } from "react";

const GA_ID = "G-3PT5S1DRSW";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** Send a GA4 event from anywhere on the site (does nothing if GA isn't loaded). */
export function track(event: string, params: Record<string, unknown> = {}) {
  try {
    window.gtag?.("event", event, params);
  } catch {}
}

/** lang = the page language (en / ar / ur) — reports can be split by it ("Content group"). */
export default function GoogleAnalytics({ lang }: { lang?: string }) {
  // Count Call / WhatsApp taps anywhere on the site
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!a || !window.gtag) return;
      const href = a.getAttribute("href") ?? "";
      const place = a.textContent?.trim().slice(0, 40) || "link";
      if (href.startsWith("tel:")) {
        window.gtag("event", "call_click", { link_text: place, page_path: location.pathname });
      } else if (/(^|\/\/)(wa\.me|api\.whatsapp\.com|web\.whatsapp\.com)/i.test(href)) {
        window.gtag("event", "whatsapp_click", { link_text: place, page_path: location.pathname });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="hisaab-ga4" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){window.dataLayer.push(arguments);}
          window.gtag = gtag;
          var internal = false;
          try {
            var flag = new URLSearchParams(window.location.search).get('internal');
            if (flag === '1') localStorage.setItem('hk_internal', '1');
            if (flag === '0') localStorage.removeItem('hk_internal');
            internal = localStorage.getItem('hk_internal') === '1';
          } catch (e) {}
          gtag('js', new Date());
          var cfg = { content_group: '${lang ?? ''}' };
          if (internal) cfg.traffic_type = 'internal';
          gtag('config', '${GA_ID}', cfg);
        `}
      </Script>
    </>
  );
}
