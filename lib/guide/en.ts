// Destination: lib/guide/en.ts
// Business Setup Guide — English (reference). ar.ts and ur.ts follow the same keys.
import type { GuideContent } from './types';
import { setup2En } from './en-setup2';
import { setup3En } from './en-setup3';

const LINKS = {
  misaLaw: { label: 'MISA — Investment Law and regulations', url: 'https://misa.gov.sa/en/laws-regulations/' },
  misaGuide: {
    label: 'MISA Investor Guide (13th edition, Nov 2026, PDF)',
    url: 'https://misa.gov.sa/app/uploads/2026/11/Investor_Guide_13_04_EN.pdf',
  },
  misa: { label: 'Ministry of Investment (MISA)', url: 'https://misa.gov.sa' },
  sbc: { label: 'Saudi Business Center — business.sa', url: 'https://business.sa' },
  moc: { label: 'Ministry of Commerce', url: 'https://mc.gov.sa/en' },
  mocLlc: {
    label: 'Ministry of Commerce — Establish an LLC (service page)',
    url: 'https://mc.gov.sa/en/eservices/Pages/ServiceDetails.aspx?sID=99',
  },
  crLaw: {
    label: 'Commercial Register Law (PDF, English)',
    url: 'https://misa.gov.sa/app/uploads/2025/07/Commercial-Register-Law.pdf',
  },
  antiConcealment: {
    label: 'Anti-Concealment Law (PDF, English)',
    url: 'https://misa.gov.sa/app/uploads/2025/07/Anti-Concealment-Law.pdf',
  },
  premium: { label: 'Premium Residency Center', url: 'https://saprc.gov.sa' },
};

export const guideEn: GuideContent = {
  ui: {
    navCalculator: 'Tax Calculator',
    navGuide: 'Business Guide',
    breadcrumbHome: 'Home',
    breadcrumbGuide: 'Business Setup Guide',
    inShort: 'In short',
    whoFor: 'Who is this for?',
    steps: 'Step by step',
    documents: 'Documents checklist',
    facts: 'Time & cost at a glance',
    warnings: 'Be careful',
    tips: 'Helpful tips',
    faq: 'Common questions',
    officialLinks: 'Official sources',
    lastChecked: 'Last checked against official sources: {date}',
    disclaimer:
      'This guide is general information to help you understand the process. It is not legal advice. Laws, fees and documents change — always confirm with MISA, the Ministry of Commerce or a licensed consultant before you pay money or sign anything.',
    readGuide: 'Read guide',
    comingSoon: 'Coming soon',
    nextTopic: 'Next',
    prevTopic: 'Previous',
    allTopics: 'All guide topics',
    calcCtaTitle: 'Planning your numbers?',
    calcCtaText: 'Estimate VAT, Zakat and income tax for your business type with our free calculator.',
    calcCtaButton: 'Open the tax calculator',
    updatedLabel: 'Updated {date}',
    whatChanged: 'What changed',
    recentChanges: 'Recent rule changes',
    reportButton: '🚩 Is something here wrong or outdated? Tell us',
    reportTitle: 'Report wrong or outdated information',
    reportText: 'Rules in Saudi Arabia change often. If you saw something different at MISA, ZATCA, Balady or another office, please tell us — we check every report.',
    reportPlaceholder: 'What is wrong, and what is the correct information? (A link to the official page helps a lot.)',
    reportContact: 'Your email or WhatsApp (optional, only if you want a reply)',
    reportSend: 'Send report',
    reportSending: 'Sending…',
    reportThanks: 'Thank you! We received your report and will check it.',
    reportError: 'Sorry, the report could not be sent. Please try again later.',
    reportTooShort: 'Please write a little more (at least 10 characters).',
    reportWait: 'Please wait a minute before sending another report.',
    groups: {
      basics: 'Start here — the basics',
      setup: 'Setting up, step by step',
      types: 'By business type',
      help: 'Costs, mistakes & help',
    },
  },

  hub: {
    metaTitle: 'How to Start a Business in Saudi Arabia as an Expat — A to Z Guide (2026)',
    metaDescription:
      'Simple A–Z guide for expatriates: who can own a business in Saudi Arabia, MISA registration, CR, licenses, ZATCA, documents, costs and the Tasattur risk — in English, Arabic and Urdu.',
    title: 'Business Setup Guide for Saudi Arabia',
    intro:
      'Want to start your own business in Saudi Arabia? This guide explains every step in simple words — who is allowed, which documents you need, which offices to visit, and what mistakes to avoid. Read it in order, or jump to the part you need.',
    startHereTitle: 'New here? Read this first',
    startHereText:
      'The most important question is not "how" but "am I allowed?" Many expats lose money by starting a business the wrong way. Start with the first topic below.',
    roadmapTitle: 'The full journey — A to Z at a glance',
    roadmapIntro:
      'This is the usual order for a foreign-owned company. Each step has its own page with details.',
    topicsTitle: 'Guide topics',
    promoBadge: 'NEW • Free guide',
    promoTitle: 'Expatriates Business Setup Guide for Saudi Arabia',
    promoText: 'Who can own a business, which documents you need, MISA, CR, Balady, ZATCA and your Iqama — explained in 13 simple steps.',
    promoCta: 'Start the guide',
    promoSteps: '13 steps • A to Z',
    promoCalc: 'Or use the tax calculator below ↓',
  },

  roadmap: [
    {
      title: 'Check that you are allowed',
      text: 'Expats can own a business only through legal routes like MISA registration. Using a Saudi person\u2019s name is a crime (Tasattur).',
      slug: 'can-expats-own-business',
    },
    {
      title: 'Choose the company type',
      text: 'Most small and medium foreign businesses choose a Limited Liability Company (LLC). One owner is allowed.',
      slug: 'company-types',
    },
    {
      title: 'Check your activity and capital',
      text: 'Some activities are closed to foreigners, and some need a Saudi partner or very high capital (for example trading).',
      slug: 'capital-and-restricted-activities',
    },
    {
      title: 'Register as an investor with MISA',
      text: 'Since 2025 this is a registration, not a licence. You confirm it every year.',
      slug: 'misa-registration',
    },
    {
      title: 'Trade name, CR and Articles of Association',
      text: 'Done online on the Saudi Business Center (business.sa). Your CR has no expiry date but needs a yearly confirmation.',
      slug: 'commercial-registration',
    },
    {
      title: 'Chamber of Commerce',
      text: 'Register your company with the local Chamber of Commerce and keep the membership active.',
      slug: 'chamber-of-commerce',
    },
    {
      title: 'Shop or office',
      text: 'Sign a registered lease (Ejar) and set up your National Address. You need these for licences.',
      slug: 'ejar-national-address',
    },
    {
      title: 'Municipal licence and Civil Defense',
      text: 'Get the shop licence on Balady. A Civil Defense safety permit is needed for commercial premises.',
      slug: 'balady-civil-defense',
    },
    {
      title: 'Company bank account',
      text: 'Every business must have a bank account in its own name. Keep all business money in it.',
      slug: 'business-bank-account',
    },
    {
      title: 'ZATCA: Zakat, tax and VAT',
      text: 'Register with ZATCA, register for VAT when you cross the limit, and use e-invoicing (FATOORAH).',
      slug: 'zatca-zakat-vat',
    },
    {
      title: 'Staff: Qiwa, GOSI and Muqeem',
      text: 'Open the labour file, register employees for social insurance, and follow Saudization (Nitaqat) rules.',
      slug: 'staff-qiwa-gosi-muqeem',
    },
    {
      title: 'Your own Iqama and visas',
      text: 'After setup, your company can sponsor you and your staff. If the company closes, the Iqama ends too.',
      slug: 'iqama-and-visas',
    },
    {
      title: 'Every year',
      text: 'Confirm your CR data, update your MISA registration, file Zakat/tax returns and VAT returns on time.',
      slug: 'yearly-checklist',
    },
  ],

  topics: {
    ...setup2En,
    ...setup3En,
    // ───────────────────────────────────────────── 1
    'can-expats-own-business': {
      group: 'basics',
      icon: '🧭',
      title: 'Can an expat own a business in Saudi Arabia?',
      description:
        'Yes — but only through legal routes. Learn the 4 legal ways, what changed in 2025, and why "using a Saudi\u2019s name" (Tasattur) is a crime.',
      inShort:
        'Yes, a foreigner can legally own a business in Saudi Arabia — but only in his own name, through official routes such as registering as a foreign investor with MISA (Ministry of Investment). Running a business that is registered in a Saudi person\u2019s name, while you control it and take the profit, is called Tasattur (commercial concealment). It is a crime.',
      whoFor:
        'Any expatriate who wants to open a shop, restaurant, company or service in Saudi Arabia — whether you already live here on an Iqama or you are outside the Kingdom.',
      explain: [
        'In February 2025 a new Investment Law came into force. The old "MISA licence" was replaced by a simpler "MISA registration", and the licence fee was removed. But one rule did not change: a foreign investor must register with MISA before investing.',
        'Important for people already working here: MISA registration is mainly designed for investors who already own a company abroad, or who hold Premium Residency, or startups backed by an approved body. A normal employee on a work Iqama usually cannot register in his personal name alone. That is why it is important to choose the right route from the beginning.',
      ],
      steps: [
        {
          title: 'Route 1 — Through your company abroad',
          text: 'If you own a company in your home country with a valid commercial registration and financial statements, that company can register with MISA and open a company in Saudi Arabia. This is the most common route.',
        },
        {
          title: 'Route 2 — Premium (Special) Residency',
          text: 'Premium Residency holders can live and do business without a sponsor. In MISA registration they are exempt from the foreign CR and financial-statement documents. Premium Residency has its own conditions and fees.',
        },
        {
          title: 'Route 3 — Entrepreneur / startup',
          text: 'Innovative or technology startups can register with a support letter from a Saudi university or an accredited incubator. If you live in Saudi Arabia, you also need a no-objection letter from your employer and a copy of your Iqama.',
        },
        {
          title: 'Route 4 — A real, registered partnership with a Saudi',
          text: 'A Saudi and a foreigner can own a company together, with the foreign share registered with MISA. The ownership on paper must be the real ownership. In tax terms, Zakat applies to the Saudi share and income tax to the foreign share.',
        },
      ],
      warnings: [
        'Tasattur penalties: up to 5 years in prison, a fine of up to SAR 5 million, confiscation of illegal money, and deportation of the expatriate with a ban on returning to work in the Kingdom.',
        'Paying a Saudi a monthly amount to "use his CR" is Tasattur — even if you both signed a private agreement. The agreement is evidence against you, not protection.',
        'Be careful with agents who promise "your own business on our CR". Always check that the company and its MISA registration are in your name.',
        'A business visit visa does not allow you to work or run a business in Saudi Arabia.',
      ],
      tips: [
        'Start by checking your business activity on MISA before spending money on a shop.',
        'Use only official platforms: misa.gov.sa and business.sa.',
        'Keep all business money in the company bank account — this is also your proof that the business is really yours.',
      ],
      faq: [
        {
          q: 'I work for a company on my Iqama. Can I open my own business?',
          a: 'Not by yourself in your personal name. Your Iqama is linked to your employer. The startup route needs a no-objection letter from your employer, and the other routes usually need a company abroad or Premium Residency. Plan this carefully and confirm with MISA before you resign or invest.',
        },
        {
          q: 'Do I need a Saudi partner?',
          a: 'Not for most activities — 100% foreign ownership is allowed in many sectors. But some activities require a Saudi share (for example communications and some professional activities), and some are closed to foreigners. See the page on activities and capital.',
        },
        {
          q: 'My Saudi friend will keep the CR in his name and I will run everything. Is that OK if we trust each other?',
          a: 'No. This is exactly what Tasattur means, and both of you can be punished. Trust does not make it legal.',
        },
        {
          q: 'What happens to my Iqama if I close my company?',
          a: 'When your own company sponsors you, your Iqama depends on that company. If the company is closed, the Iqama is no longer valid, so you must transfer or exit in time.',
        },
        {
          q: 'What changed in 2025?',
          a: 'The MISA licence became a registration with no licence fee, investors confirm their registration every year, and the CR no longer has an expiry date — instead you confirm your CR data every year.',
        },
      ],
      links: [LINKS.misaLaw, LINKS.misaGuide, LINKS.antiConcealment, LINKS.premium],
    },

    // ───────────────────────────────────────────── 2
    'company-types': {
      group: 'basics',
      icon: '🏢',
      title: 'Which company type should I choose?',
      description:
        'LLC, branch of a foreign company or joint stock company — what each one means, in simple words, and which one most expats choose.',
      inShort:
        'Most expats and small or medium businesses choose a Limited Liability Company (LLC). It can have just one owner, and your personal money is protected — you only risk the capital you put into the company. Large groups sometimes open a branch of their foreign company instead.',
      steps: [
        {
          title: 'Limited Liability Company (LLC) — the usual choice',
          text: 'Owned by 1 or more partners (people or companies). Owners are responsible only up to their share of the capital. The Companies Law does not set a general minimum capital for an LLC, but the capital must be enough for the business — and your activity may have its own minimum (see the next topic).',
        },
        {
          title: 'One-person LLC',
          text: 'The same LLC, with a single owner. Good for a solo founder or for a foreign parent company that owns 100%.',
        },
        {
          title: 'Branch of a foreign company',
          text: 'Not a new company — it is your foreign company working in Saudi Arabia. The parent company is fully responsible for the branch. Mostly used by bigger companies for projects or contracts.',
        },
        {
          title: 'Simplified Joint Stock Company / Joint Stock Company',
          text: 'Used for startups raising investment and for larger businesses. A simplified JSC has no minimum capital; a normal (closed) JSC needs at least SAR 500,000.',
        },
      ],
      facts: [
        { label: 'Most common for expats', value: 'LLC (one or more owners)' },
        { label: 'Where to create it', value: 'Saudi Business Center (business.sa)' },
        { label: 'Founding document', value: 'Articles of Association (in Arabic)' },
        { label: 'Foreign owners first need', value: 'MISA investor registration' },
      ],
      tips: [
        'If you are unsure, start with an LLC — it is flexible and widely understood by banks and government offices.',
        'Decide the partners and their real shares before you start. Changing them later takes time and fees.',
      ],
      warnings: [
        'Do not put a partner\u2019s name on paper who is not a real partner. Paper ownership must match real ownership.',
      ],
      faq: [
        {
          q: 'Can I open an LLC alone?',
          a: 'Yes. Saudi law allows a single-owner LLC.',
        },
        {
          q: 'What is the minimum capital for an LLC?',
          a: 'The Companies Law sets no fixed minimum for an LLC. However, MISA rules for your activity can require a minimum capital or a Saudi share — this is what really decides the amount.',
        },
        {
          q: 'Is an "establishment" (mu\u2019assasa) possible for a foreigner?',
          a: 'A sole establishment registered in a person\u2019s own name is generally for Saudi and GCC nationals. Foreign owners normally use a company such as an LLC.',
        },
      ],
      links: [LINKS.mocLlc, LINKS.sbc, LINKS.misaGuide],
    },

    // ───────────────────────────────────────────── 3
    'capital-and-restricted-activities': {
      group: 'basics',
      icon: '🚦',
      title: 'Is my business activity allowed? Capital and Saudi-share rules',
      description:
        'Some activities are closed to foreigners, some need a Saudi partner, and trading needs very high capital. Check this before you rent a shop.',
      inShort:
        'Before anything else, check your exact business activity. Some activities are closed to foreign investors, some need MISA approval, some need a Saudi partner, and some — like trading (buying and selling goods) with 100% foreign ownership — have very high capital requirements. Check first, then spend money.',
      explain: [
        'Every business in Saudi Arabia is registered under an activity code (ISIC). MISA classifies activities as "available" or "restricted". If your activity is on the excluded list, you must get MISA approval before you start.',
        'Activities that have been closed to foreign investment include: oil exploration and production, military equipment, security services, Hajj and Umrah guidance services, printing and publishing (with exceptions), and recruitment / manpower services. Always check the latest list, because it is updated.',
      ],
      facts: [
        { label: 'Trading — 100% foreign', value: 'SAR 30,000,000 capital + presence in at least 3 markets' },
        { label: 'Trading — with Saudi partner', value: 'SAR 26,666,667 capital + 25% Saudi share' },
        { label: 'Communications activities', value: 'At least 40% Saudi share' },
        { label: 'Professional activities with a Saudi', value: '25% Saudi share; both partners licensed in the same field' },
        { label: 'Most other activities', value: 'Check your activity code with MISA' },
      ],
      steps: [
        {
          title: 'Write down exactly what you will do',
          text: 'For example: "restaurant", "mobile phone repair", "software development", "retail grocery". The exact activity decides the rules.',
        },
        {
          title: 'Find the activity code (ISIC)',
          text: 'Search the activity on the Saudi Business Center or MISA when you start the registration.',
        },
        {
          title: 'Check the rules for that activity',
          text: 'Is it available or restricted? Is a minimum capital or a Saudi share required? Is a special licence needed (for example health, education, transport)?',
        },
        {
          title: 'Only then rent a place and buy equipment',
          text: 'Many people sign a shop lease first and later find out the activity is not possible for them. Avoid this.',
        },
      ],
      warnings: [
        'A small grocery or retail shop is "trading". With 100% foreign ownership, MISA\u2019s standard trading rules require very high capital, plus extra obligations such as training Saudis and large investment over 5 years. Confirm with MISA before planning a shop.',
        'Do not choose a "nearby" activity on paper while you actually do something else. Your work must match your CR activity.',
      ],
      tips: [
        'Service activities (for example IT, consulting, maintenance) are often easier for foreign owners than trading. Check your exact case.',
        'MISA has a programme that lets trading companies request customised capital requirements based on their business plan.',
      ],
      faq: [
        {
          q: 'Can a foreigner open a grocery (baqala)?',
          a: 'A grocery is a trading activity. For 100% foreign ownership the standard MISA rules require very high capital and extra commitments, so it is usually not realistic for a small shop. Confirm the current rules with MISA for your case.',
        },
        {
          q: 'Can a foreigner open a restaurant?',
          a: 'Restaurants are a service activity and are generally open to foreign investors, but they need several approvals (municipality, Civil Defense, food safety). A detailed restaurant page is coming in this guide.',
        },
        {
          q: 'Where is the official list of excluded activities?',
          a: 'MISA publishes it under the Investment Law. Ask MISA or check the latest Investor Guide, because the list can change.',
        },
      ],
      links: [LINKS.misaGuide, LINKS.misaLaw, LINKS.misa],
    },

    // ───────────────────────────────────────────── 4
    'misa-registration': {
      group: 'setup',
      icon: '📝',
      title: 'MISA investor registration — documents and steps',
      description:
        'How foreign investors register with the Ministry of Investment under the 2025 law: documents, time, fees and the yearly update.',
      inShort:
        'A foreign investor must register with MISA before starting any investment in Saudi Arabia. Since 2025 this is a registration — not a licence — and it takes about 10 working days once your documents are complete. You must update the registration every year.',
      whoFor:
        'Foreign companies and individuals who will own all or part of a Saudi company. Saudi investors can register voluntarily.',
      documents: {
        title: 'Usual documents for a foreign company investor',
        items: [
          'Commercial registration (CR) of your foreign company — certified (Apostille or Saudi Embassy, depending on your country).',
          'If the parent company is in another country: the parent company\u2019s registration too.',
          'Financial statements of the foreign company for the last financial year — authenticated.',
          'Documents required for your specific activity (if any).',
          'For a GCC national partner who is not registered in Absher: a copy of his ID.',
        ],
        note: 'Holders of a Special (Premium) Residency permit are exempt from the foreign CR and financial-statement documents. Startups use a different list (support letter from a Saudi university or accredited incubator, and — if you live in the Kingdom — an employer no-objection letter and Iqama copy).',
      },
      steps: [
        {
          title: 'Check your activity first',
          text: 'Make sure your activity is open to foreign investors and note any capital or Saudi-share rule.',
        },
        {
          title: 'Prepare and certify documents in your home country',
          text: 'Saudi Arabia joined the Apostille Convention, so documents from member countries usually need only an Apostille. From other countries, follow the embassy attestation process.',
        },
        {
          title: 'Apply on the official platform',
          text: 'Apply through MISA / the Saudi Business Center and submit the declarations MISA asks for, confirming your information is correct.',
        },
        {
          title: 'Pay the fee after approval',
          text: 'The fee is set after your application is approved. Pay it within 15 business days of the notice, or the registration is cancelled.',
        },
        {
          title: 'Continue to CR and company setup',
          text: 'With the registration you reserve your trade name and create your company and CR.',
        },
        {
          title: 'Update every year',
          text: 'Confirm your registration once a year. Your foreign company\u2019s CR in your home country must remain valid.',
        },
      ],
      facts: [
        { label: 'Processing time', value: 'About 10 working days (complete file)' },
        { label: 'Fee', value: 'Set by MISA after approval — pay within 15 business days' },
        { label: 'Annual update', value: 'About 5 working days, fee set by MISA' },
        { label: 'Old licence fee', value: 'Removed by the 2025 Investment Law' },
      ],
      warnings: [
        'If you miss the 15-day payment window after approval, your registration becomes void and you have to start again.',
        'Serious violations of the Investment Law can lead to fines of up to SAR 300,000 and cancellation of the registration.',
      ],
      tips: [
        'Scan all certified documents in colour and keep them in one folder — you will use them again for the CR, bank and visas.',
        'Names must be spelled the same way on every document (passport, company papers, bank).',
      ],
      faq: [
        {
          q: 'Is the MISA licence still needed?',
          a: 'No. Since February 2025 the licence was replaced by registration. People still say "MISA licence" in daily talk, but legally it is now a registration.',
        },
        {
          q: 'Can I register as an individual without a company abroad?',
          a: 'Usually only through special routes: Premium Residency, or the entrepreneur/startup category with an approved support letter. Confirm your case with MISA.',
        },
        {
          q: 'How much does MISA registration cost?',
          a: 'MISA sets the fee after approving your application, so it is shown to you at that stage. Check the current amount on the MISA platform.',
        },
        {
          q: 'Do I need a lawyer or consultant?',
          a: 'It is not required by law, and much of the process is online. Many people use a licensed consultant for the first setup to avoid mistakes. Never give anyone control of your company in return.',
        },
      ],
      links: [LINKS.misaGuide, LINKS.misa, LINKS.misaLaw, LINKS.sbc],
    },

    // ───────────────────────────────────────────── 5
    'commercial-registration': {
      group: 'setup',
      icon: '🪪',
      title: 'Trade name, CR and Articles of Association',
      description:
        'How to create your company and Commercial Registration on the Saudi Business Center, and the yearly CR confirmation under the 2025 law.',
      inShort:
        'After MISA registration, you create your company online on the Saudi Business Center (business.sa): reserve a trade name, approve the Articles of Association, and get your Commercial Registration (CR). Since April 2025 a CR has no expiry date, but you must confirm its data online every year.',
      steps: [
        {
          title: 'Reserve a trade name',
          text: 'Choose a name that is not already used and does not copy another business. Under the new law a trade name is protected and can even be transferred.',
        },
        {
          title: 'Fill in company details',
          text: 'Partners and their shares, capital, managers, activity code(s), head office city.',
        },
        {
          title: 'Articles of Association (AoA)',
          text: 'The company\u2019s founding contract, in Arabic. The platform prepares it from your details; partners approve it electronically.',
        },
        {
          title: 'Get your CR',
          text: 'Once registered, you receive a digital CR with a QR code. It shows your activities, registration date, annual confirmation date, address, managers and capital.',
        },
        {
          title: 'Open the company bank account',
          text: 'The new law requires every business to have a bank account linked to it.',
        },
        {
          title: 'Confirm your CR every year',
          text: 'On the anniversary of registration, confirm your CR data online on business.sa.',
        },
      ],
      documents: {
        title: 'What you will need',
        items: [
          'Your MISA investor registration (for foreign owners).',
          'Passport / Iqama / national ID details of partners and managers.',
          'For company partners: their certified CR and the board decision appointing a representative.',
          'Agreed trade name (with 1–2 backup names).',
          'Capital amount and each partner\u2019s share.',
          'Absher / Nafath access for the person who signs electronically.',
        ],
      },
      facts: [
        { label: 'Where', value: 'Saudi Business Center — business.sa (online)' },
        { label: 'CR expiry', value: 'None since 3 April 2025 — annual confirmation instead' },
        { label: 'Late annual confirmation', value: 'CR is suspended after 90 days' },
        { label: 'Branches in other cities', value: 'One unified CR — separate sub-CRs were abolished' },
      ],
      warnings: [
        'If you do not submit the annual confirmation within 90 days of its due date, your CR is suspended. A suspended CR can block banking, visas and government services.',
        'Your shop sign and invoices must show the same trade name as your CR.',
      ],
      tips: [
        'Put the annual confirmation date in your phone calendar with a reminder one month before.',
        'Choose activity codes carefully — they decide which licences you need later.',
      ],
      faq: [
        {
          q: 'Does the CR still need renewal?',
          a: 'No. The expiry date was removed in April 2025. Instead you submit an online confirmation of your data every year.',
        },
        {
          q: 'I have shops in two cities. Do I need two CRs?',
          a: 'No. The new law created one unified national CR; separate sub-registrations were abolished.',
        },
        {
          q: 'What happens if I forget the annual confirmation?',
          a: 'After 90 days the registration is suspended. If it stays suspended, it can later be cancelled. Confirm on time.',
        },
        {
          q: 'Can I change the trade name later?',
          a: 'Yes, through the Saudi Business Center, as long as the new name is available.',
        },
      ],
      links: [LINKS.sbc, LINKS.mocLlc, LINKS.crLaw, LINKS.moc],
    },
  },
};
