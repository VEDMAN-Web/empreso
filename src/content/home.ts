import type { Question } from '@/lib/site';

export const HOME_META = {
  title: 'Dubai Visa Consultants and Company Setup | Empreso',
  description:
    'Dubai visa consultants for the Golden Visa, work and family visas, company setup and bank accounts. In India or the UAE, one advisor to your Emirates ID.',
  share: {
    title: 'Settle in Dubai. We handle the paperwork.',
    description: 'Residence visas, family visas and company setup in Dubai, with one advisor from your first call to your Emirates ID.',
  },
};

// Two each on company setup, visas and bank accounts. Drafts until the client sends the final wording.
export const HOME_QUESTIONS: Question[] = [
  {
    id: 'company-from-india',
    q: 'Can I open a company in Dubai from India?',
    a: 'Yes. Many free zones let you apply, prove your identity and sign online, so you can get the licence before you fly. Indians can own 100% of the company in most activities. You travel to the UAE for your residence visa, medical test and fingerprints. Some banks also want to meet you in person.',
  },
  {
    id: 'licence-renewal',
    q: 'How often do I renew my Dubai company licence?',
    a: 'Every year, in most cases. A Dubai trade licence is normally valid for one year, and some authorities also offer longer ones. Renew before the date on your licence, because late renewal brings fines. On the mainland, your office lease must be valid too. We remind you early and prepare the renewal with you.',
  },
  {
    id: 'golden-visa-length',
    q: 'How long can I stay on a Golden Visa?',
    a: 'A Golden Visa lasts up to 10 years, and you can renew it if you still meet the rules. The federal authority, ICP, now lists 10 years for every category. The government portal, u.ae, still shows 5 years for property owners, founders and school students. We confirm your exact term before you apply.',
  },
  {
    id: 'family-with-you',
    q: 'Can my family come with me?',
    a: 'Yes. With a UAE residence visa, you can sponsor your husband or wife, unmarried daughters and sons under 25. You must earn at least AED 4,000 a month, or AED 3,000 plus housing. Their visas are linked to yours. If yours is cancelled, theirs are too, and they have six months to get a new permit.',
  },
  {
    id: 'business-bank-account',
    q: 'Which papers do I need for a business bank account in Dubai?',
    a: 'Banks usually ask for the trade licence, the company papers, and the passport, residence visa and Emirates ID of the owners. Many also want proof of address and recent bank statements. Each bank has its own list, so we prepare your file for the bank you choose. The bank makes the final decision.',
  },
  {
    id: 'bank-account-from-india',
    q: 'Can I open a bank account in Dubai from India?',
    a: 'Sometimes. A few banks open savings accounts for people who live abroad, with more checks and often a higher minimum balance. For a business account, most banks want at least one person on the account to have a UAE residence visa and Emirates ID. We tell you which option fits before you apply.',
  },
];
