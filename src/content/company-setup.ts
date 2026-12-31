import type { ServiceContent } from './types';

// Facts were checked on 24 December 2026. Check them again before you change a number.
export const companySetup: ServiceContent = {
  title: 'Company Setup in Dubai: Mainland or Free Zone | Empreso',
  description:
    'Company setup in Dubai, also from India. Compare mainland and free zone on ownership and tax, and see what decides the cost, time and papers.',
  crumb: 'Company setup',
  heading: 'Company setup in Dubai',
  service: 'Company formation support',
  lead: 'Pick the right place, get the licence, then add visas for you and your team. One advisor does it with you.',
  action: 'Find my best option',
  goal: 'Company Setup',
  theme: { '--t1': '#E4EFFC', '--t2': '#FFF1D2', '--t3': '#0A2B5E', '--g1': '#93C8FF', '--g2': '#FFDC8F', '--ac': '#2F6FE0' },
  answer: {
    question: 'How do you set up a company in Dubai?',
    text: 'To set up a company in Dubai, you choose a business activity, then register on the mainland or in a free zone. A mainland company can sell anywhere in the UAE. A free zone company trades inside its zone and abroad. You reserve a name, get first approval, sign the company papers, register an office and collect the trade licence. Visas come after that.',
    facts: [
      ['100%', 'foreign owned in most cases'],
      ['Mainland', 'sells anywhere in the UAE'],
      ['Free zone', 'sells in the zone and abroad'],
      ['9%', 'above AED 375,000 profit'],
    ],
    sources: [{ name: 'the UAE government portal', href: 'https://u.ae/en/information-and-services/business' }],
    also: ' and official tax rules',
  },
  steps: {
    title: 'Steps to get a Dubai trade licence',
    lead: 'Six steps, from choosing your activity to getting visas for your team.',
    tint: '#F1F7FD',
    items: [
      ['Choose the activity', 'It decides your licence.'],
      ['Reserve the name', 'Bring three choices.'],
      ['First approval', 'The authority says yes.'],
      ['Papers and office', 'Your papers and a lease.'],
      ['Licence', 'You can trade.'],
      ['Visas', 'You, staff and family.'],
    ],
  },
  costs: {
    title: 'Company setup cost, time and papers',
    lead: 'What decides your price, how long the licence takes and what to prepare.',
    cards: [
      {
        figure: 'In writing',
        note: 'every fee before we start',
        question: 'What does company setup in Dubai cost?',
        text: 'There is no single price. Your total depends on the activity, the licence type, the office, the number of visas, and the choice between mainland and free zone. You pay for the trade name, first approval, licence, lease and visas. On the mainland, you must pay for the licence within 30 days of getting the payment voucher. We put every fee in writing before you pay.',
      },
      {
        figure: '14 days',
        note: 'working days, free zone',
        question: 'How long does company setup take?',
        text: 'It depends on the licence. The UAE says investors can set up a company online through the Basher platform in 15 minutes. For a free zone company, it says you get the licence within 14 working days, after review and approval. Activities such as finance, media, transport and recruitment need extra approvals, and these add time.',
      },
      {
        figure: '3 names',
        note: 'ready, in case one is taken',
        question: 'Which papers do you need?',
        text: 'For a mainland licence, you need the first approval receipt, an attested lease, an attested Memorandum of Association and any extra approvals for your activity. Bring three name choices, because a name that is already registered will be refused. A free zone asks for basic company details, and you upload your documents online.',
      },
    ],
  },
  compare: {
    title: 'Mainland and free zone, side by side',
    lead: 'Compare licence, customers, ownership, office and tax before you spend any money.',
    columns: ['', 'Mainland', 'Free zone'],
    rows: [
      ['Who gives the licence', 'Dubai Department of Economy and Tourism', 'The free zone you choose'],
      [
        'Where you can sell',
        'Anywhere in the UAE and abroad',
        'In the zone and abroad. Selling on the mainland needs a distributor or a permit',
      ],
      ['Ownership', '100% foreign for most activities', '100% foreign'],
      ['Office', 'A registered lease', 'The zone sets the rule. Some offer a shared desk'],
      ['Company tax', '0% up to AED 375,000 profit, then 9%', '0% on qualifying income if you meet every condition, 9% if not'],
    ],
    widths: [22, 37, 41],
  },
  questionsTitle: 'Company setup questions',
  questions: [
    {
      id: 'can-i-start-a-company-in-dubai-from-india',
      q: 'Can I start a company in Dubai from India?',
      a: "Yes, you can do much of it online before you fly. The UAE's Basher platform takes company applications online, and so do free zones. For a mainland company, foreign investors also need approval from the residency office, GDRFA, before the first approval. You fly in for the visa, medical test and fingerprints.",
    },
    {
      id: 'how-often-do-i-renew-a-dubai-trade-licence',
      q: 'How often do I renew a Dubai trade licence?',
      a: 'Every year, in most cases. A Dubai trade licence is normally valid for one year, and some authorities also offer longer ones. Renew before the date on the licence, because late renewal brings fines. On the mainland, your office lease must be valid too.',
    },
    {
      id: 'can-a-foreigner-own-100-of-a-dubai-company',
      q: 'Can a foreigner own 100% of a Dubai company?',
      a: 'Yes, for most activities. UAE law lets foreign investors own all of a mainland company, and free zone companies can be fully foreign owned. Some fields are still restricted, such as security, telecoms, banking, insurance, commercial agencies and fishing. We check your exact activity before you pay for a name or a licence.',
    },
    {
      id: 'can-a-free-zone-company-sell-on-the-mainland',
      q: 'Can a free zone company sell on the mainland?',
      a: 'Usually not directly. You can sell through a licensed mainland distributor, or open a mainland branch or company. Direct sales need the right mainland licence or approval. Dubai has its own rules on this for free zone companies, set in 2025. The best choice depends on your activity and your zone.',
    },
    {
      id: 'how-much-tax-does-a-dubai-company-pay',
      q: 'How much tax does a Dubai company pay?',
      a: 'Taxable profit up to AED 375,000 is taxed at 0%. Profit above that is taxed at 9%. A free zone company can pay 0% on qualifying income if it meets every condition. Companies must register for corporate tax, and that includes free zone companies. A tax advisor should confirm your case.',
    },
    {
      id: 'do-i-need-an-office',
      q: 'Do I need an office?',
      a: 'Yes, every business in the UAE must have a physical address. On the Dubai mainland, you rent a space and register the lease with Ejari. In a free zone, the zone sets the rule. Some offer a shared desk and others ask for an office, so compare this before you choose a zone.',
    },
    {
      id: 'can-i-get-a-visa-through-my-company',
      q: 'Can I get a visa through my company?',
      a: 'Yes. Once you have the trade licence, the company gets an establishment card. After that, you can apply for visas for yourself, your staff and your family. If you put AED 2 million or more into the company, look at the Golden Visa as well.',
    },
  ],
  start: { title: 'Open for business.', line: 'Tell us the idea. An advisor replies on WhatsApp with the licence and place that fit.' },
};
