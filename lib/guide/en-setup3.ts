// Destination: lib/guide/en-setup3.ts
// Guide steps 11–13 (English): staff (Qiwa, GOSI, Muqeem), Iqama & visas, yearly checklist.
import type { GuideTopic } from './types';

const L = {
  qiwa: { label: 'Qiwa — labour services for establishments', url: 'https://qiwa.sa' },
  gosi: { label: 'GOSI — social insurance', url: 'https://www.gosi.gov.sa' },
  muqeem: { label: 'Muqeem — resident services for establishments', url: 'https://muqeem.sa' },
  hrsd: { label: 'Ministry of Human Resources (HRSD)', url: 'https://hrsd.gov.sa' },
  absher: { label: 'Absher Business', url: 'https://www.absher.sa' },
  misaGuide: {
    label: 'MISA Investor Guide (latest edition)',
    url: 'https://misa.gov.sa/app/uploads/2026/11/Investor_Guide_13_04_EN.pdf',
  },
  premium: { label: 'Premium Residency Center', url: 'https://saprc.gov.sa' },
  sbc: { label: 'Saudi Business Center — business.sa', url: 'https://business.sa' },
  zatca: { label: 'ZATCA — Zakat, Tax and Customs Authority', url: 'https://zatca.gov.sa/en' },
  balady: { label: 'Balady — commercial licences', url: 'https://balady.gov.sa' },
};

export const setup3En: Record<string, GuideTopic> = {
  'staff-qiwa-gosi-muqeem': {
    group: 'setup',
    icon: '👥',
    title: 'Hiring staff: Qiwa, GOSI, Muqeem and Saudization',
    description:
      'The 3 platforms every employer uses, what you pay per employee (GOSI and work-permit fees), Saudization (Nitaqat) and the wage protection rules.',
    inShort:
      'When you hire people, three platforms run your labour file: Qiwa (contracts, work permits, Saudization), GOSI (social insurance) and Muqeem (Iqamas and exit/re-entry visas). For every expat employee you pay 2% GOSI and a work-permit fee of about SAR 800 a month. Your Saudization level (Nitaqat) decides whether you can get new work visas.',
    explain: [
      'Each employer has an account on Qiwa, which is connected to Nitaqat (Saudization), Mudad (wage protection), GOSI and Muqeem. Keep the data the same on all of them — mismatches (job title, salary) cause blocks.',
    ],
    steps: [
      {
        title: 'Open your Qiwa establishment account',
        text: 'Log in on qiwa.sa as the company\u2019s authorised person. The account is linked to your CR.',
      },
      {
        title: 'Register with GOSI',
        text: 'Register the company and every employee. For expats the employer pays 2% of the wage (basic + housing) for occupational hazards — nothing is deducted from the employee. For Saudis there are pension and unemployment (SANED) contributions too.',
      },
      {
        title: 'Register every contract on Qiwa',
        text: 'Employment contracts must be created and authenticated on Qiwa. Since 15 April 2026 only Saudi employees with Qiwa-authenticated contracts count toward Saudization.',
      },
      {
        title: 'Pay salaries through the bank (WPS / Mudad)',
        text: 'Upload the monthly wage file. Salaries paid must match the contracts, or your compliance percentage drops and Qiwa services can be blocked.',
      },
      {
        title: 'Watch your Nitaqat colour',
        text: 'To recruit foreign workers you generally need Medium Green or higher. Newly established companies get an exception from some red-zone restrictions at the start.',
      },
      {
        title: 'Manage Iqamas on Muqeem',
        text: 'Issue and renew Iqamas, exit/re-entry and final exit visas for your staff on Muqeem / Absher Business.',
      },
    ],
    facts: [
      { label: 'GOSI — expat employee', value: '2% of wage, paid by employer only' },
      {
        label: 'GOSI — Saudi employee (new system, from July 2026)',
        value: 'Employer 12.75% / employee 10.75% (pension 10% each + SANED + hazards)',
      },
      { label: 'Work-permit fee (expat levy)', value: 'About SAR 800 per month per expat worker' },
      { label: 'Wage cap for GOSI', value: 'SAR 45,000 per month' },
      { label: 'After a contract ends', value: 'Worker has 60 days to transfer, renew or exit' },
    ],
    warnings: [
      'Do not let a worker work for you while sponsored by someone else (without a legal service such as Ajeer). Fines are heavy.',
      'From 1 July 2026 Qiwa automatically removes employees whose work permits have expired from the establishment file. Renew permits on time.',
      'Mismatched job titles between the contract and GOSI, and contracts left open after someone leaves, are common causes of penalties.',
    ],
    tips: [
      'Budget per expat worker per year: work permit (~SAR 9,600) + Iqama (~SAR 650) + medical insurance + 2% GOSI — before salary.',
      'Use payroll software that creates the WPS file automatically.',
    ],
    faq: [
      {
        q: 'Do expat employees pay GOSI from their salary?',
        a: 'No. For expats the employer pays 2% of the wage for occupational hazards. Nothing is deducted from the employee.',
      },
      {
        q: 'Do I have to hire Saudis?',
        a: 'Saudization quotas depend on your activity and number of employees. Your Nitaqat colour on Qiwa shows where you stand; to recruit foreigners you generally need Medium Green or higher.',
      },
      {
        q: 'What happens if an employee leaves?',
        a: 'Close the contract on Qiwa. The worker then has 60 days to transfer to a new employer, sign a new contract with you, or leave the Kingdom.',
      },
    ],
    links: [L.qiwa, L.gosi, L.muqeem, L.hrsd],
  },

  'iqama-and-visas': {
    group: 'setup',
    icon: '🛂',
    title: 'Your own Iqama, family and staff visas',
    description:
      'How the business owner gets an Iqama through his own company, the costs of Iqamas and dependents, exit/re-entry visas, and the Premium Residency option.',
    inShort:
      'Once your company is set up, it can sponsor your own work visa and Iqama — your "kafeel" becomes your own company. If you close the company, that Iqama is no longer valid. Premium Residency is another option: residence in your own name, without a sponsor.',
    steps: [
      {
        title: 'Company ready on Qiwa and Muqeem',
        text: 'You need a valid CR, MISA registration, Qiwa and Muqeem accounts, and enough balance on the government payment platforms.',
      },
      {
        title: 'Your own Iqama',
        text: 'If you are already in the Kingdom on another employer, you transfer to your company (the current employer\u2019s contract must end or be released). If you are outside, the company requests a work visa for you.',
      },
      {
        title: 'Medical and Iqama issuance',
        text: 'After arrival, the medical check and health insurance are done, and the Iqama is issued on Muqeem / Absher Business. It must be issued within 90 days of entry.',
      },
      {
        title: 'Family (dependents)',
        text: 'After your Iqama, you can sponsor your spouse and children. A dependent fee is charged per family member.',
      },
      {
        title: 'Travel',
        text: 'Exit/re-entry visas are issued on Absher / Muqeem. Premium Residency holders can travel without them.',
      },
    ],
    facts: [
      { label: 'Iqama fee', value: 'About SAR 650 per year' },
      { label: 'Work-permit fee', value: 'About SAR 800 per month (SAR 9,600 per year)' },
      { label: 'Dependent fee', value: 'About SAR 400 per month per dependent' },
      { label: 'Exit/re-entry (single, 2 months)', value: 'About SAR 200' },
      { label: 'Iqama issuance after entry', value: 'Within 90 days' },
    ],
    warnings: [
      'Your Iqama depends on your company. If the company is closed or blocked (suspended CR, red Nitaqat, unpaid fees), your own residence and your family\u2019s are at risk.',
      'Late Iqama renewal brings fines that grow with each repeat. Renew before expiry.',
      'Do not resign from your current job before you have confirmed how you will move to your own company.',
    ],
    tips: [
      'Keep at least 3 months of government fees as balance on the payment platforms, so renewals are not blocked.',
      'Check the fees on Absher / Muqeem before paying — they change from time to time.',
    ],
    faq: [
      {
        q: 'Who is my sponsor (kafeel) after I open my company?',
        a: 'Your own company. That is why your Iqama ends if the company closes.',
      },
      {
        q: 'Is Premium Residency better?',
        a: 'Premium Residency gives residence in your own name, without a sponsor, and makes MISA registration easier (no foreign CR or financial statements). It has its own conditions and fees — compare both on the official sites.',
      },
      {
        q: 'Can I sponsor my parents?',
        a: 'Rules for parents are different from spouse and children, and depend on your profession and salary. Check on Absher before planning.',
      },
    ],
    links: [L.muqeem, L.absher, L.premium, L.misaGuide],
  },

  'yearly-checklist': {
    group: 'help',
    icon: '📅',
    title: 'After opening: monthly and yearly checklist',
    description:
      'Everything a Saudi company must renew, file and pay every month and every year — CR confirmation, MISA update, Zakat/tax, VAT, GOSI, Iqamas and licences.',
    inShort:
      'Opening the company is only the start. Every month you pay salaries through the bank and GOSI, and every year you confirm your CR, update MISA, file Zakat/income tax, and renew licences and Iqamas. Missing a date can freeze your CR, your bank account or your visas — so keep this checklist.',
    steps: [
      {
        title: 'Every month',
        text: 'Pay salaries by bank and upload the wage file (WPS / Mudad). Pay GOSI contributions. If you file VAT monthly, submit the VAT return. Keep all invoices (e-invoices) and bank statements.',
      },
      {
        title: 'Every quarter',
        text: 'Most small and medium businesses file VAT returns quarterly. Review your Nitaqat colour on Qiwa.',
      },
      {
        title: 'Every year — company',
        text: 'Confirm your CR data on business.sa (on the registration anniversary; suspension after 90 days late). Update your MISA registration. Renew the Chamber membership after the 3 free years.',
      },
      {
        title: 'Every year — tax',
        text: 'Prepare the yearly financial statements and file the Zakat / income tax return with ZATCA, normally within 120 days after your financial year ends. Ask your accountant whether you must also upload statements on the Ministry of Commerce "Qawaem" platform or need an audit.',
      },
      {
        title: 'When their dates come',
        text: 'Renew Balady licence and Civil Defense permit, the Ejar lease, Iqamas, work permits and medical insurance before they expire.',
      },
    ],
    facts: [
      { label: 'CR annual confirmation', value: 'Yearly — suspended if 90 days late' },
      { label: 'MISA registration update', value: 'Yearly' },
      { label: 'Zakat / income tax return', value: 'Yearly, normally within 120 days of year end' },
      { label: 'VAT return', value: 'Monthly or quarterly (by size)' },
      { label: 'Wage file (WPS) and GOSI', value: 'Monthly' },
    ],
    warnings: [
      'A suspended CR can block banking, visas and government services at the same time.',
      'Late VAT, Zakat or GOSI payments bring fines that grow every month.',
    ],
    tips: [
      'Make one shared calendar with all these dates and reminders one month before each.',
      'Use our free calculator before year end to estimate how much VAT, Zakat or income tax to keep aside.',
      'A part-time accountant usually costs less than the fines from one missed deadline.',
    ],
    faq: [
      {
        q: 'Do I still renew the CR every year?',
        a: 'Not "renew" — since April 2025 there is no expiry. You submit a yearly data confirmation instead.',
      },
      {
        q: 'What if my business made a loss?',
        a: 'You still file the Zakat / income tax return and VAT returns. A loss may mean less tax, but filing is still required.',
      },
      {
        q: 'Can I close the company if things don\u2019t work out?',
        a: 'Yes, but close it properly: settle staff, Iqamas, ZATCA and GOSI, then cancel licences and the CR. Just leaving it open creates fines.',
      },
    ],
    links: [L.sbc, L.zatca, L.qiwa, L.gosi, L.balady],
  },
};
