// Destination: lib/i18n/en.ts
// English — the reference dictionary. ar.ts and ur.ts must have the same shape.

export const en = {
  dir: 'ltr' as 'ltr' | 'rtl',
  langName: 'English',
  ogLocale: 'en_SA',

  meta: {
    title: 'Hisaab KSA — Business Setup Guide & Tax Calculator for Expatriates in Saudi Arabia',
    description:
      'Free for expatriates: an A–Z Business Setup Guide for Saudi Arabia — MISA, CR, Balady, ZATCA, Iqama and documents — plus a tax calculator for VAT (15%), Zakat (2.5%) and income tax (20%) by business type. In English, Arabic and Urdu.',
    keywords: [
      'expatriates business setup guide Saudi Arabia',
      'how to start a business in Saudi Arabia as an expat',
      'MISA registration documents',
      'Saudi CR commercial registration',
      'Hisaab KSA',
      'Saudi Arabia business tax calculator',
      'KSA VAT calculator',
      'Saudi VAT 15% calculator',
      'Zakat calculator Saudi Arabia',
      'Saudi income tax for expats',
      'expat business Saudi Arabia',
      'ZATCA VAT registration threshold',
      'restaurant VAT Saudi Arabia',
      'MISA foreign investor registration',
    ],
  },

  site: {
    headerTag: 'Free · No sign-up',
    soon: {
      badge: 'LAUNCHING SOON',
      title: 'Your business hisaab, made simple.',
      text: 'A free calculator for VAT, Zakat and income tax — built for expatriates and business owners in Saudi Arabia. Restaurants, groceries, trading, transport and more.',
      list: [
        '🧾 15% VAT & ZATCA registration check',
        '💼 20% income tax on the foreign share',
        '🕌 2.5% Zakat on the Saudi / GCC share',
      ],
      cta: 'Meanwhile, try our free expat tools on MYKSA Connect →',
    },
    footerText:
      'Free business setup guide and tax tools for Saudi Arabia. Estimates only — always confirm with a licensed accountant or ZATCA.',
    footerBy: 'A free tool by {link} — classifieds, restaurant menus & expat tools for Saudi Arabia.',
  },

  calc: {
    money: 'SAR {v}',
    heroTitle: 'Saudi Arabia Business Tax Calculator — VAT, Zakat & Income Tax',
    toolTitle: 'Business Tax Calculator',
    toolBadge: 'FREE TOOL',
    toolHint: 'Enter your yearly figures — the result updates instantly.',
    heroText:
      'Estimate Income Tax, Zakat and VAT for a business in Saudi Arabia — built for expatriate investors and business owners.',
    warningLabel: '⚠ IMPORTANT:',
    warningText:
      "Running your own business under a Saudi person's name or CR (Tasattur / commercial concealment) is illegal in Saudi Arabia. Penalties can include up to 5 years in prison, fines up to SAR 5 million, closure of the business and cancellation of the CR. The legal route for expatriates is registering as a foreign investor with MISA.",

    inputsTitle: 'Your business figures (yearly, SAR)',
    businessType: 'Business type',
    kinds: {
      standard: 'VAT 15%',
      zero: 'VAT 0% (zero-rated)',
      mixed: 'VAT 0% + 15% (mixed)',
      exempt: 'VAT exempt',
    },
    types: {
      general: {
        label: 'General trading / Clothing / Electronics shop',
        note: 'Standard 15% VAT on all sales. Shelf and display prices shown to customers must include VAT.',
      },
      grocery: {
        label: 'Grocery / Supermarket / Baqala',
        note: 'Food items are also 15% VAT in Saudi Arabia. Tobacco, energy drinks and sugary drinks carry Excise Tax, which is paid by the importer or factory — you buy them at excise-inclusive prices. If you import them yourself, you must register for Excise Tax with ZATCA.',
      },
      restaurant: {
        label: 'Restaurant / Cafeteria / Hotel (food)',
        note: '15% VAT on food and drinks (dine-in, takeaway and delivery). Menu prices shown to customers must include VAT, and VAT-registered restaurants must issue ZATCA-compliant e-invoices (FATOORAH). Baladiya licence and health certificates for staff are also required.',
      },
      services: {
        label: 'Services / Contracting / IT / Maintenance',
        note: 'Standard 15% VAT on services provided inside Saudi Arabia. Services to clients outside the GCC may qualify for 0% — check the ZATCA guideline.',
      },
      transportLocal: {
        label: 'Local transport (within KSA)',
        note: 'Passenger and goods transport inside Saudi Arabia is standard-rated at 15% VAT.',
      },
      transportIntl: {
        label: 'International transport (goods / passengers)',
        note: 'International transport is zero-rated (0% VAT). You charge no VAT, but if registered you can reclaim the VAT you paid on purchases. A business making only zero-rated sales is not forced to register, but registering allows refunds.',
      },
      export: {
        label: 'Export of goods outside the GCC',
        note: 'Exports outside the GCC are zero-rated (0% VAT) with proof of export. If registered, VAT paid on purchases can be reclaimed. Local sales inside KSA are still 15%.',
      },
      pharmacy: {
        label: 'Pharmacy / Medical supplies',
        note: 'Medicines and medical equipment listed by the Ministry of Health are zero-rated (0%). Cosmetics, baby products, supplements and other items are 15%. Enter the share of your sales that are MOH-listed items.',
      },
      residentialRent: {
        label: 'Residential property rental',
        note: 'Renting homes for living is VAT-exempt: no VAT is charged and VAT paid on expenses cannot be reclaimed (it becomes a cost). Hotels, furnished short-stay and commercial rentals are NOT exempt — they are 15%.',
      },
    },
    fields: {
      zeroPct: '% of sales that are MOH-listed medicines / medical equipment (0% VAT)',
      sales: 'Annual sales / revenue (excluding VAT)',
      salesHint: 'e.g. 500000',
      expenses: 'Annual deductible expenses (rent, salaries, stock, etc.)',
      expensesHint: 'e.g. 380000',
      vatPurchases: 'Purchases on which you paid VAT (for VAT input credit)',
      vatPurchasesHint: 'e.g. 200000',
      foreignPct: 'Foreign (non-Saudi / non-GCC) ownership %',
      saudiShare: 'Saudi / GCC share: {n}%',
      zakatBase: 'Zakat base (approx. capital + retained profits + long-term liabilities − fixed assets)',
      zakatHelp: 'Zakat is calculated on the Zakat base (net worth), not on profit. Ask your accountant for the exact figure.',
      registered: 'I have registered for VAT',
    },
    results: {
      title: 'Estimated result',
      netProfit: 'Net profit',
      incomeTax: 'Income tax (20% × {n}% foreign share)',
      zakat: 'Zakat (2.5% × {n}% Saudi/GCC share)',
      total: 'Total Income Tax + Zakat',
      profitAfter: 'Profit after tax',
      effective: 'Effective rate on profit: {n}%',
      vatTitle: 'VAT',
      vatKindShort: {
        standard: '(15%)',
        zero: '(0% – zero-rated)',
        mixed: '(0% + 15% mixed)',
        exempt: '(exempt)',
      },
      status: {
        mandatory: 'VAT registration is MANDATORY (sales above SAR 375,000)',
        voluntary: 'VAT registration is OPTIONAL (sales SAR 187,500 – 375,000)',
        zeroOptional: 'Only zero-rated sales: registration not forced, but registering lets you reclaim VAT',
        notEligible: 'Not eligible for VAT registration (sales below SAR 187,500)',
        exempt: 'VAT-exempt activity — no VAT registration for these sales',
      },
      exemptCharged: 'VAT charged to tenants',
      exemptUnrecoverable: 'VAT paid on purchases (cannot be reclaimed)',
      exemptNote: 'Because the activity is exempt, the VAT you pay on expenses is a real cost to your business.',
      mixedStandard: 'Sales at 15% (non-MOH items)',
      output: 'VAT collected from customers (output)',
      input: 'VAT paid on purchases (input)',
      netPayable: 'Net VAT payable to ZATCA',
      refundable: 'VAT refundable from ZATCA',
      vatNote:
        'VAT is collected from customers on top of your price — it is not a cost from your profit. Businesses under SAR 40 million file VAT returns quarterly.',
      noVat: 'No VAT to charge or file at this level.',
    },
    how: {
      title: 'How business tax works in Saudi Arabia',
      intro: 'Every business in Saudi Arabia deals with up to three taxes, all administered by ZATCA (Zakat, Tax and Customs Authority):',
      items: [
        { b: 'Corporate income tax (20%)', t: 'on net profit, for the share owned by non-Saudi, non-GCC investors — this is what most expatriate business owners pay.' },
        { b: 'Zakat (2.5%)', t: 'on the Zakat base (net worth), for the share owned by Saudi or GCC nationals.' },
        { b: 'VAT (15%)', t: 'collected from customers and paid to ZATCA once sales cross SAR 375,000 a year. Exports, international transport and listed medicines are 0%, while residential rent is exempt.' },
      ],
      outro:
        'Choose your business type above — restaurant, grocery, trading shop, services, transport, export, pharmacy or residential rental — and enter your yearly figures to see an instant estimate of income tax, Zakat and net VAT payable.',
    },
    steps: {
      title: 'Steps to set up a business legally as an expatriate',
      items: [
        { b: 'MISA registration', t: ' — register as a foreign investor with the Ministry of Investment.' },
        { b: 'Commercial Registration (CR)', t: ' — through the Ministry of Commerce / Saudi Business Center.' },
        { b: 'Chamber of Commerce & Baladiya (municipal) licence', t: '.' },
        { b: 'ZATCA registration', t: ' — income tax / Zakat, and VAT when required.' },
        { b: 'Corporate bank account', t: ', then GOSI, Qiwa and Saudization compliance for staff.' },
      ],
    },
    links: {
      title: 'Official websites',
      names: [
        'MISA – Ministry of Investment',
        'Saudi Business Center (CR)',
        'Ministry of Commerce',
        'ZATCA – Zakat, Tax and Customs Authority',
        'GOSI',
        'Qiwa',
      ],
    },
    faqTitle: 'Frequently asked questions',
    disclaimer: {
      title: '⚠ Important notice — please read',
      items: [
        'This calculator gives a rough estimate only. It is not legal or tax advice.',
        'Rules, rates and allowable expenses differ by business activity and can change at any time.',
        'Zakat here uses 2.5% (Hijri year); for a Gregorian year ZATCA applies a slightly higher rate.',
        'Always confirm with a licensed Saudi accountant or ZATCA before filing.',
      ],
    },
  },

  faq: [
    {
      q: 'How much income tax does an expatriate business owner pay in Saudi Arabia?',
      a: 'A company or business owned by non-Saudi, non-GCC investors pays corporate income tax of 20% on its net adjusted profit, in proportion to the foreign ownership share. For example, a business with SAR 100,000 net profit and 100% foreign ownership pays about SAR 20,000 income tax.',
    },
    {
      q: 'Do Saudi or GCC partners pay income tax?',
      a: 'No. The share owned by Saudi and GCC nationals pays Zakat instead of income tax. Zakat is 2.5% of the Zakat base (roughly the net worth of the business), not of the profit. A mixed company pays income tax on the foreign share and Zakat on the Saudi/GCC share.',
    },
    {
      q: 'When does a business have to register for VAT in Saudi Arabia?',
      a: 'VAT registration with ZATCA is mandatory when annual taxable sales exceed SAR 375,000. Between SAR 187,500 and SAR 375,000 registration is optional, and below SAR 187,500 a business cannot register.',
    },
    {
      q: 'Is VAT the same for every type of business?',
      a: 'Most goods and services — including food, groceries, restaurants, clothing, services and local transport — are charged 15% VAT. Exports outside the GCC, international transport and Ministry of Health listed medicines are zero-rated (0%). Residential rent and certain financial services are exempt.',
    },
    {
      q: 'Do restaurants in Saudi Arabia charge VAT?',
      a: 'Yes. Restaurants, cafeterias and takeaways charge 15% VAT on food and drinks. Prices shown on the menu must include VAT, and VAT-registered restaurants must issue ZATCA-compliant electronic invoices (FATOORAH).',
    },
    {
      q: 'How often are VAT returns filed?',
      a: 'Businesses with annual taxable sales up to SAR 40 million file VAT returns quarterly. Larger businesses file monthly. Returns and payment are due by the end of the month following the tax period.',
    },
    {
      q: "Can an expatriate run a business using a Saudi person's CR?",
      a: "No. Running your own business under a Saudi citizen's name or Commercial Registration is called Tasattur (commercial concealment) and is illegal. Penalties can include up to 5 years in prison, fines up to SAR 5 million, closure of the business and cancellation of the CR.",
    },
    {
      q: 'How can an expatriate legally own a business in Saudi Arabia?',
      a: 'The legal route is to register as a foreign investor with the Ministry of Investment (MISA), then obtain a Commercial Registration (CR) from the Ministry of Commerce, a Chamber of Commerce and municipal (Baladiya) licence, register with ZATCA for tax, open a corporate bank account, and comply with GOSI, Qiwa and Saudization rules.',
    },
  ],
};

export type Dict = typeof en;
export type CalcDict = Dict['calc'];
export type BusinessKey = keyof CalcDict['types'];
