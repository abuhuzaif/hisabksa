// Destination: lib/guide/types.ts
// Shape of the Business Setup Guide content. en.ts, ar.ts and ur.ts must all follow it.

export type GuideGroup = 'basics' | 'setup' | 'types' | 'help';

export type GuideStep = { title: string; text: string };
export type GuideFaq = { q: string; a: string };
export type GuideLink = { label: string; url: string };

/** One detailed guide page, e.g. /en/guide/misa-registration */
export type GuideTopic = {
  group: GuideGroup;
  icon: string;
  title: string;
  /** Text under the title on the hub card and in search results */
  description: string;
  /** "In short" box at the top — the answer in 2–3 plain sentences */
  inShort: string;
  /** Who this page is for (optional) */
  whoFor?: string;
  /** Free paragraphs explaining the idea (optional) */
  explain?: string[];
  /** Numbered steps */
  steps?: GuideStep[];
  /** Documents checklist */
  documents?: { title: string; items: string[]; note?: string };
  /** Small table of time / cost */
  facts?: { label: string; value: string }[];
  /** Red box: what can go wrong */
  warnings?: string[];
  /** Green box: helpful tips */
  tips?: string[];
  faq: GuideFaq[];
  links: GuideLink[];
  /** Date (YYYY-MM-DD) this page was last checked against official sources. Defaults to LAST_CHECKED. */
  lastChecked?: string;
  /** Date (YYYY-MM-DD) when a rule on this page changed — shows a "🆕 Updated" label */
  changedOn?: string;
  /** One line explaining what changed (shown with the label and on the guide home page) */
  changeNote?: string;
};

/** One line on the A–Z roadmap on the hub page */
export type RoadmapStep = {
  title: string;
  text: string;
  /** Slug of the detailed page, if it is written already */
  slug?: string;
};

export type GuideContent = {
  ui: {
    navCalculator: string;
    navGuide: string;
    breadcrumbHome: string;
    breadcrumbGuide: string;
    inShort: string;
    whoFor: string;
    steps: string;
    documents: string;
    facts: string;
    warnings: string;
    tips: string;
    faq: string;
    officialLinks: string;
    lastChecked: string;
    disclaimer: string;
    readGuide: string;
    comingSoon: string;
    nextTopic: string;
    prevTopic: string;
    allTopics: string;
    calcCtaTitle: string;
    calcCtaText: string;
    calcCtaButton: string;
    updatedLabel: string;
    whatChanged: string;
    recentChanges: string;
    reportButton: string;
    reportTitle: string;
    reportText: string;
    reportPlaceholder: string;
    reportContact: string;
    reportSend: string;
    reportSending: string;
    reportThanks: string;
    reportError: string;
    reportTooShort: string;
    reportWait: string;
    groups: Record<GuideGroup, string>;
  };
  hub: {
    metaTitle: string;
    metaDescription: string;
    title: string;
    intro: string;
    startHereTitle: string;
    startHereText: string;
    roadmapTitle: string;
    roadmapIntro: string;
    topicsTitle: string;
    promoBadge: string;
    promoTitle: string;
    promoText: string;
    promoCta: string;
    promoSteps: string;
    promoCalc: string;
  };
  roadmap: RoadmapStep[];
  topics: Record<string, GuideTopic>;
};
