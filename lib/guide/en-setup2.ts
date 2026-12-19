// Destination: lib/guide/en-setup2.ts
// Guide steps 6–10 (English): Chamber, Ejar & National Address, Balady & Civil Defense, bank account, ZATCA.
import type { GuideTopic } from './types';

const L = {
  chambers: { label: 'Federation of Saudi Chambers', url: 'https://fsc.org.sa' },
  chambersLaw: {
    label: 'Chambers of Commerce Law (PDF, English)',
    url: 'https://misa.gov.sa/app/uploads/2025/07/Chambers-of-Commerce-Law.pdf',
  },
  sbc: { label: 'Saudi Business Center — business.sa', url: 'https://business.sa' },
  ejar: { label: 'Ejar — registered lease contracts', url: 'https://www.ejar.sa' },
  spl: { label: 'Saudi Post (SPL) — National Address', url: 'https://splonline.com.sa' },
  baladyLicense: {
    label: 'Balady — Issue a commercial license',
    url: 'https://balady.gov.sa/en/services/issuing-commercial-license',
  },
  baladyReq: {
    label: 'Balady — Municipal requirements for your activity',
    url: 'https://balady.gov.sa/en/services/commercial-activities-and-municipal-requirements',
  },
  sama: { label: 'SAMA Rulebook — opening accounts for companies', url: 'https://www.rulebook.sama.gov.sa/en/entiresection/2122' },
  zatcaZakat: {
    label: 'ZATCA — Zakat / income tax registration for businesses',
    url: 'https://zatca.gov.sa/en/eServices/Pages/eServices-048.aspx',
  },
  zatca: { label: 'ZATCA — Zakat, Tax and Customs Authority', url: 'https://zatca.gov.sa/en' },
  fatoora: { label: 'ZATCA — E-invoicing (FATOORA)', url: 'https://zatca.gov.sa/en/E-Invoicing/Pages/default.aspx' },
};

export const setup2En: Record<string, GuideTopic> = {
  'chamber-of-commerce': {
    group: 'setup',
    icon: '🏛️',
    title: 'Chamber of Commerce membership',
    description:
      'Why every company with a CR joins the local Chamber of Commerce, the 3-year fee exemption for new businesses, and what the certificate is used for.',
    inShort:
      'After you get your CR, your company is registered with the Chamber of Commerce in your region. New companies do not pay the chamber subscription fee for their first 3 years, and one subscription covers all your branches. Keep the membership active — many offices and banks ask for the chamber certificate.',
    explain: [
      'The Chamber of Commerce (Ghurfa) represents businesses in each region — for example Riyadh, Jeddah or the Eastern Province. Under the Chambers of Commerce Law of 2020, anyone who practises a licensed commercial activity is registered with the chamber.',
      'Good news for foreigners: the same law allows foreign investors to become members of a chamber\u2019s board for the first time.',
    ],
    steps: [
      {
        title: 'Get your CR first',
        text: 'The chamber registration is linked to your Commercial Registration, so it comes after the CR step.',
      },
      {
        title: 'Complete the chamber registration',
        text: 'This is usually done online and linked to your CR on the Saudi Business Center. Check your chamber status there after the CR is issued.',
      },
      {
        title: 'Download the membership certificate',
        text: 'Keep a PDF copy. Banks, government tenders, certificate attestation and some suppliers ask for it.',
      },
      {
        title: 'Renew after the free period',
        text: 'After the first 3 years, pay the yearly subscription so the membership stays active. The amount depends on your chamber and category.',
      },
    ],
    facts: [
      { label: 'Who needs it', value: 'Companies and establishments with a licensed commercial activity' },
      { label: 'Fee for new businesses', value: 'Free for the first 3 years from CR date' },
      { label: 'Several branches', value: 'One subscription only' },
      { label: 'Used for', value: 'Certificate attestation, banks, tenders, export documents' },
    ],
    tips: [
      'Put the date when your 3 free years end in your calendar.',
      'Chambers also run training, events and business-matching — useful when you are new in the market.',
    ],
    faq: [
      {
        q: 'Do I pay the chamber fee in my first year?',
        a: 'No. New companies and establishments are exempt from the subscription fee for 3 years from the date of their commercial registration.',
      },
      {
        q: 'I have branches in two cities. Do I pay twice?',
        a: 'No. Under the current law one subscription is enough even if you have several branches.',
      },
      {
        q: 'Can a foreigner be on the chamber board?',
        a: 'Yes. The 2020 law removed the Saudi-nationality condition for board membership.',
      },
    ],
    links: [L.chambersLaw, L.chambers, L.sbc],
  },

  'ejar-national-address': {
    group: 'setup',
    icon: '📍',
    title: 'Shop or office: Ejar lease and National Address',
    description:
      'Why your lease must be registered on Ejar, what a National Address is, and what to check before you sign for a shop.',
    inShort:
      'Your business needs a real place: a shop, office or warehouse. The lease must be registered on the Ejar platform, and the place must have a National Address. Without these you cannot get the municipal licence (Balady). Before you sign, check that the building is approved for your activity.',
    steps: [
      {
        title: 'Check the activity rules before renting',
        text: 'On Balady, search "Commercial Activities and Municipal Requirements" for your activity. It shows minimum area, location and building rules. Some activities are only allowed on commercial streets or in commercial buildings.',
      },
      {
        title: 'Ask the landlord for building documents',
        text: 'Ask for a copy of the building permit and the occupancy / completion certificate. Balady can ask for these.',
      },
      {
        title: 'Sign the lease on Ejar',
        text: 'The lease must be a registered electronic contract on Ejar, in your company\u2019s name (CR). A paper lease is not enough.',
      },
      {
        title: 'Register the National Address',
        text: 'Register or link the National Address of the company and the shop with Saudi Post (SPL). Banks, ZATCA and other offices use it.',
      },
      {
        title: 'Keep the lease valid',
        text: 'When you renew your Balady licence, a valid Ejar lease (or title deed / investment contract) is required again.',
      },
    ],
    documents: {
      title: 'Before signing a lease, have ready',
      items: [
        'Your CR (the lease should be in the company\u2019s name).',
        'The exact activity you will run there.',
        'Building permit and occupancy certificate copies (from the landlord).',
        'Shop area and floor — check them against the activity requirements on Balady.',
      ],
    },
    warnings: [
      'Many people sign a lease first and later find the shop cannot be licensed for their activity (wrong area, wrong street, or building not approved). Check Balady requirements first.',
      'Do not run the business from a place whose lease is in another person\u2019s name.',
    ],
    tips: [
      'Ask for a short "licence clause" in the lease: if Balady refuses the licence for reasons of the building, you can cancel.',
      'Photograph the shop condition on the day you take the keys.',
    ],
    faq: [
      {
        q: 'Can I run a business from home?',
        a: 'Most shop activities need a commercial location. Some online or home-based activities have special licences — check your activity on Balady and the Saudi Business Center.',
      },
      {
        q: 'What is a National Address?',
        a: 'A short official address (building number, street, district, postcode) registered with Saudi Post. Government platforms and banks use it to identify your location.',
      },
      {
        q: 'Who registers the Ejar contract?',
        a: 'It is created through an Ejar-accredited real-estate office or the platform, and both landlord and tenant approve it electronically.',
      },
    ],
    links: [L.baladyReq, L.ejar, L.spl],
  },

  'balady-civil-defense': {
    group: 'setup',
    icon: '🏪',
    title: 'Municipal licence (Balady) and Civil Defense safety permit',
    description:
      'How to get your shop licence on Balady, why Civil Defense approval comes first, the documents needed and how long it takes.',
    inShort:
      'To open your doors to customers you need a commercial (municipal) licence from the Balady platform. It is issued together with a safety permit from Civil Defense, and Civil Defense approval must be obtained before the licence is issued. Everything is online — you do not need to visit the municipality.',
    steps: [
      {
        title: 'Check the requirements for your activity',
        text: 'On Balady, open "Commercial Activities and Municipal Requirements" and search your activity name or code. Read the area, location, signboard and equipment rules.',
      },
      {
        title: 'Log in to Balady',
        text: 'Log in with Nafath / Absher. If the licence is for a CR, log in as the owner or establishment manager.',
      },
      {
        title: 'Fill in activity, location and area',
        text: 'Choose the activity, mark the location, enter the area and upload the attachments.',
      },
      {
        title: 'Civil Defense safety',
        text: 'Install the required safety equipment (fire extinguishers, alarm, exit signs — depending on activity). For "instant approval" activities you upload a safety equipment invoice or safety report; others need a Civil Defense check. Civil Defense fees, if any, are paid on Balady.',
      },
      {
        title: 'Pay fees and receive the licence',
        text: 'Balady shows the fee invoice. After payment, the licence is issued electronically.',
      },
      {
        title: 'Signboard',
        text: 'Install the shop sign according to the rules. The name on the sign must match the trade name on your CR.',
      },
    ],
    documents: {
      title: 'Usual attachments',
      items: [
        'Valid CR that includes the activity you want to license.',
        'Proof of the right to use the place: Ejar lease, title deed or investment contract.',
        'Copy of the building permit (and occupancy certificate where required).',
        'Civil Defense safety equipment invoice or safety report (for instant-approval activities).',
        'Sanitation contract — only for some activities and contract types.',
        'Approval from another authority if your activity needs it (for example health or food).',
      ],
    },
    facts: [
      { label: 'Where', value: 'balady.gov.sa or the Balady app (online only)' },
      { label: 'Fast-track licence', value: 'Usually 1–10 days for eligible activities' },
      { label: 'Fees', value: 'Shown by the Balady fee calculator for your activity and area' },
      { label: 'Renewal', value: 'Online — needs a valid lease and Civil Defense requirements' },
    ],
    warnings: [
      'Do not open to customers before the licence is issued. Municipal inspectors can fine or close the shop.',
      'If Civil Defense fees apply, the application stops until you pay them.',
    ],
    tips: [
      'Buy safety equipment from an approved supplier and keep the invoice — you may need to upload it.',
      'Restaurants, cafés and food shops have extra rules (kitchen, staff health certificates). A separate restaurant page is coming in this guide.',
    ],
    faq: [
      {
        q: 'Is the Civil Defense permit separate?',
        a: 'It is part of the same Balady process. The safety permit is issued together with the commercial licence, and Civil Defense approval is needed first.',
      },
      {
        q: 'How long does it take?',
        a: 'Simple activities on the fast track usually take 1–10 days. Activities that need a Civil Defense site check or other approvals take longer.',
      },
      {
        q: 'Do I need to visit the municipality?',
        a: 'Normally no. Issue and renewal are electronic on Balady.',
      },
    ],
    links: [L.baladyLicense, L.baladyReq],
  },

  'business-bank-account': {
    group: 'setup',
    icon: '🏦',
    title: 'Company bank account',
    description:
      'Why every business must have a bank account in its own name, the documents banks ask for, and the 90-day rule under the new CR law.',
    inShort:
      'Your company must have its own bank account, in the exact name on the CR. Under the 2025 Commercial Register Law you must give the bank account details to the registry within 90 days of registration. Run all business income and expenses through this account — never through your personal account.',
    steps: [
      {
        title: 'Choose a bank',
        text: 'Compare monthly fees, online banking, POS / payment-link services and how quickly they open accounts for foreign-owned companies.',
      },
      {
        title: 'Prepare the documents',
        text: 'Banks follow the central bank (SAMA) rules. The CR is required, plus company and signatory documents.',
      },
      {
        title: 'Open the account',
        text: 'The account name must match the CR. The person who signs must be authorised by the company (Articles of Association or a power of attorney).',
      },
      {
        title: 'Add the account to your CR',
        text: 'Submit the bank account details on the Saudi Business Center within 90 days of registration, and update them if you change banks.',
      },
    ],
    documents: {
      title: 'Usual documents (each bank may ask for more)',
      items: [
        'Commercial Registration (CR).',
        'Articles of Association and any amendments.',
        'MISA investor registration (for foreign-owned companies).',
        'Iqama / ID / passport of managers and authorised signatories.',
        'National Address of the company.',
        'Board or partners\u2019 decision naming who can operate the account; power of attorney if an agent signs.',
        'Tax identification number (TIN) once issued.',
      ],
    },
    facts: [
      { label: 'Account name', value: 'Exactly as on the CR' },
      { label: 'Link to CR', value: 'Submit details within 90 days of registration' },
      { label: 'Rules come from', value: 'SAMA (Saudi Central Bank) rulebook' },
    ],
    warnings: [
      'Mixing business money with your personal account causes problems with ZATCA and can look like concealment (Tasattur).',
      'If IDs or documents expire, banks can freeze accounts. Keep Iqamas and company data up to date.',
    ],
    tips: [
      'Ask for a business card-payment (POS / mada) service at the same time — most shops need it.',
      'Get monthly statements in PDF — your accountant will need them for Zakat/tax returns.',
    ],
    faq: [
      {
        q: 'Can I use my personal account at the start?',
        a: 'No. The law requires a business account linked to the CR, and personal accounts make your records unclear for ZATCA.',
      },
      {
        q: 'Which bank is best?',
        a: 'It depends on your needs (fees, online services, POS). Ask 2–3 banks for their business-account terms before deciding.',
      },
      {
        q: 'How long does it take?',
        a: 'It varies by bank and by how complete your file is. Foreign-owned companies usually need extra checks, so apply early.',
      },
    ],
    links: [L.sama, L.sbc],
  },

  'zatca-zakat-vat': {
    group: 'setup',
    icon: '🧾',
    title: 'ZATCA: Zakat, income tax, VAT and e-invoicing',
    description:
      'How to register with ZATCA after your CR, when VAT registration is required, and what FATOORA e-invoicing means for a small business.',
    inShort:
      'After your CR, a tax number (TIN) is created and you complete your Zakat / income tax registration on the ZATCA portal. Foreign-owned shares pay income tax; Saudi/GCC shares pay Zakat. If your taxable sales pass SAR 375,000 a year you must register for VAT (voluntary from SAR 187,500), and VAT-registered businesses must issue e-invoices.',
    steps: [
      {
        title: 'Complete Zakat / income tax registration',
        text: 'After registering with the Ministry of Commerce, log in to the ZATCA portal → E-Services → Zakat, Tax and Customs Services, and complete the registration form. You get an SMS and email confirmation.',
      },
      {
        title: 'Know which tax applies to you',
        text: 'Foreign share of profit: 20% corporate income tax. Saudi / GCC share: 2.5% Zakat. Mixed companies pay both on the matching shares.',
      },
      {
        title: 'Watch your sales for VAT',
        text: 'Mandatory VAT registration above SAR 375,000 of taxable sales in 12 months; voluntary above SAR 187,500. VAT rate is 15%.',
      },
      {
        title: 'Use e-invoicing (FATOORA)',
        text: 'VAT-registered businesses issue electronic invoices with a QR code from an approved system. In "Phase 2" ZATCA connects your invoicing system to its platform in waves, and tells each wave at least 6 months in advance.',
      },
      {
        title: 'File returns on time',
        text: 'VAT returns monthly or quarterly (depending on size); a yearly Zakat / income tax return. Late filing and late payment bring penalties.',
      },
    ],
    facts: [
      { label: 'VAT rate', value: '15%' },
      { label: 'VAT registration', value: 'Mandatory above SAR 375,000 / voluntary above SAR 187,500' },
      { label: 'Income tax (foreign share)', value: '20% of profit' },
      { label: 'Zakat (Saudi / GCC share)', value: '2.5% of the Zakat base' },
      { label: 'E-invoicing Phase 2, wave 25', value: 'Sales above SAR 187,500 in 2022–2025 → integrate by 1 Feb 2027' },
    ],
    warnings: [
      'Do not wait for your accountant at year end. Keep invoices and bank records every month.',
      'Issuing a "tax invoice" with VAT while you are not VAT-registered is not allowed.',
    ],
    tips: [
      'Use our free calculator to estimate your VAT, Zakat and income tax by business type.',
      'Choose a POS / invoicing app that is already ZATCA-approved for Phase 2 — it saves money later.',
    ],
    faq: [
      {
        q: 'My sales are below SAR 375,000. Do I need VAT?',
        a: 'Not mandatory. You may register voluntarily if your sales or expenses are above SAR 187,500, which lets you reclaim VAT on purchases.',
      },
      {
        q: 'Do I pay Zakat or income tax as a foreign owner?',
        a: 'The foreign share of profit pays 20% income tax. Zakat applies to Saudi and GCC shares.',
      },
      {
        q: 'When must my business join e-invoicing Phase 2?',
        a: 'ZATCA announces it in waves by sales size and notifies each wave at least 6 months before. Wave 25 covers businesses with VAT-able revenue above SAR 187,500 in any year 2022–2025, with integration by 1 February 2027.',
      },
    ],
    links: [L.zatcaZakat, L.fatoora, L.zatca],
  },
};
