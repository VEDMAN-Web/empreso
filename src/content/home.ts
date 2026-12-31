import type { Question } from '@/lib/site';

export const HOME_META = {
  title: 'Dubai Visa Consultants and Company Setup | Empreso',
  description:
    'Dubai visa consultants for the Golden Visa, work and family visas, company setup and bank accounts. One advisor, from first call to Emirates ID.',
  share: {
    title: 'Settle in Dubai. We handle the paperwork.',
    description: 'Residence visas, family visas and company setup in Dubai, with one advisor from your first call to your Emirates ID.',
  },
};

// Two each on company setup, visas and bank accounts. Drafts until the client sends the final wording.
export const HOME_QUESTIONS: Question[] = [
  {
    id: 'foreign-ownership',
    q: 'Can a foreigner own 100% of a Dubai company?',
    a: 'Yes, for most activities. UAE law lets foreign investors own all of a mainland company, and free zone companies can be fully foreign owned. Some fields are still restricted, such as security, telecoms, banking and insurance. We check your exact activity before you pay for a name or a licence.',
  },
  {
    id: 'mainland-or-free-zone',
    q: 'Can a free zone company sell on the mainland?',
    a: 'Usually not directly. You can sell through a licensed mainland distributor, or open a mainland branch or company. Direct sales need the right mainland licence or approval. The best choice depends on your activity and your zone, so tell us who your customers are and we compare both for you.',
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
    id: 'bank-account-non-resident',
    q: 'Can I open a bank account in Dubai without living there?',
    a: 'Sometimes. A few banks open savings accounts for people who live abroad, with more checks and often a higher minimum balance. For a business account, most banks want at least one person on the account to have a UAE residence visa and Emirates ID. We tell you which option fits before you apply.',
  },
];
