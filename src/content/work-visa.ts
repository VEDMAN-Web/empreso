import type { ServiceContent } from './types';

// Facts were checked on 24 December 2026. Check them again before you change a number.
export const workVisa: ServiceContent = {
  title: 'Dubai Work Visa: Process, Time and Who Pays | Empreso',
  description:
    'Dubai work visa process in six steps, from job offer to Emirates ID. See how long it takes, which documents you need and what your employer must pay.',
  crumb: 'Work visa',
  heading: 'Dubai work visa',
  service: 'Work visa document support',
  lead: 'You have the job offer. Your employer applies, and we get your side of the papers right the first time.',
  action: 'See the steps',
  goal: 2,
  theme: { '--t1': '#E6EEFF', '--t2': '#FFEADB', '--t3': '#174A99', '--g1': '#9CC0FF', '--g2': '#FFC49C', '--ac': '#2F6FE0' },
  answer: {
    question: 'How does a Dubai work visa work?',
    text: 'A Dubai work visa is a two-year residence visa that your employer applies for and pays for. They get your work permit from the labour ministry, MOHRE, and then your entry permit. You fly in, take a medical test and give your fingerprints. You have 60 days after landing to finish. The visa can be renewed.',
    facts: [
      ['2 years', 'then renew'],
      ['60 days', 'to use your entry permit'],
      ['60 days', 'to finish after you land'],
      ['AED 0', 'for you to pay for the visa'],
    ],
    sources: [
      { name: 'the UAE government portal', href: 'https://u.ae/en/information-and-services/visa-and-emirates-id' },
      { name: 'the federal identity authority, ICP', href: 'https://icp.gov.ae/en/' },
    ],
  },
  steps: {
    title: 'What we do for you',
    lead: 'Your employer has a team. Now you do too.',
    tint: '#F3F6FF',
    items: [
      ['Read your offer', 'We check the job and the pay.'],
      ['Fix your papers', 'Degree, names, attested copies.'],
      ['Talk to HR', 'We send them what they need.'],
      ['Land ready', 'Medical and ID visits, planned.'],
    ],
  },
  costs: {
    title: 'Work visa cost, time and documents',
    lead: 'Your employer pays. These official figures help you spot a bad offer.',
    cards: [
      {
        figure: 'AED 0',
        note: 'for you, the employer pays',
        question: 'How much does a Dubai work visa cost?',
        text: 'You should not pay for it. For the company, a work permit costs between AED 250 and AED 3,450, based on how MOHRE rates that company. ICP lists AED 100 a year each for the residence permit and the Emirates ID, plus service fees. The employer must also buy your health insurance. The basic package costs AED 320 a year.',
      },
      {
        figure: '5 days',
        note: 'with the UAE Work Bundle',
        question: 'How long does a Dubai work visa take?',
        text: "The government's Work Bundle puts the work permit, medical test, fingerprints, Emirates ID and residence visa in one online process. The UAE says this cuts the time from 30 working days to 5. Your own timing depends on the company's file, your medical test and your papers. Once the entry permit is issued, you have 60 days to use it.",
      },
      {
        figure: '3 papers',
        note: 'plus a degree for some jobs',
        question: 'Which documents do you need?',
        text: 'You need a passport valid for at least six months, a photo and the job offer you signed. The offer comes in Arabic and English, and you can ask for a third language such as Hindi, Malayalam, Tamil or Urdu. Some jobs also need an attested degree. Your own foreign ministry attests it first, then the UAE embassy.',
      },
    ],
  },
  compare: {
    title: 'Work, Green or Golden visa?',
    lead: 'A work visa starts with a job offer. The other two are not tied to one employer.',
    columns: ['', 'Work visa', 'Green Visa', 'Golden Visa'],
    rows: [
      ['How long', '2 years', '5 years', '5 or 10 years'],
      ['Who sponsors you', 'Your employer', 'Yourself', 'Yourself'],
      ['Who applies', 'Your employer', 'You', 'You'],
      [
        'If you change jobs',
        'The employer cancels it, and the new one applies',
        'Your visa is not tied to it',
        'Your visa is not tied to it',
      ],
      ['Family', 'Yes, from AED 4,000 a month', 'Husband or wife, children and parents', 'Husband or wife, children and parents'],
    ],
    widths: [22, 28, 25, 25],
  },
  questionsTitle: 'Work visa questions',
  questions: [
    {
      id: 'who-pays-for-my-dubai-work-visa',
      q: 'Who pays for my Dubai work visa?',
      a: 'Your employer. UAE rules put the cost of recruitment, travel and your residence permit on the company that hires you. Charging recruitment fees to workers is illegal. If an agent or company asks you to pay for a work visa, do not send money. Check first that MOHRE, the labour ministry, has the offer on record.',
    },
    {
      id: 'can-i-start-work-on-a-visit-visa',
      q: 'Can I start work on a visit visa?',
      a: 'No. A visit or tourist visa does not let you work, paid or unpaid. You need a work permit from MOHRE first. Both you and the company can be fined and face legal action. If you are already in the UAE and get an offer, you sign it and the employer applies for your permit before you start.',
    },
    {
      id: 'can-i-look-for-a-job-in-dubai-first',
      q: 'Can I look for a job in Dubai first?',
      a: "Yes. The UAE has a jobseeker visit visa for 60, 90 or 120 days, and you need no sponsor. You need a bachelor degree and a financial guarantee. You must also be in skill level 1, 2 or 3, or have finished at one of the world's top 500 universities in the last two years. You cannot work on it.",
    },
    {
      id: 'is-there-a-medical-test',
      q: 'Is there a medical test?',
      a: 'Yes, for everyone aged 18 or over, at an approved health centre in the UAE. It checks for diseases such as HIV and tuberculosis. People who work in nurseries, homes, food, salons or health clubs are also tested for syphilis and hepatitis B. The test happens after you land and before the residence visa is issued.',
    },
    {
      id: 'is-there-an-age-limit-for-a-dubai-work-visa',
      q: 'Is there an age limit for a Dubai work visa?',
      a: 'You must be at least 18 for a standard work permit. The official permit conditions do not list an upper age limit. Age can still matter for insurance. The basic health package covers ages 1 to 64, and people over 64 must add a medical form and recent reports. Your employer may also have its own rules.',
    },
    {
      id: 'can-i-change-jobs-in-the-uae',
      q: 'Can I change jobs in the UAE?',
      a: 'Yes. The new employer applies for a transfer work permit. If you are still on probation, you must give at least one month of written notice, and the new company may have to repay your recruitment costs. After probation, your contract sets the notice, from 30 to 90 days. Ask us to check the dates before you resign.',
    },
    {
      id: 'can-i-bring-my-family-on-a-work-visa',
      q: 'Can I bring my family on a work visa?',
      a: 'Yes, if you earn at least AED 4,000 a month, or AED 3,000 plus housing. Your job title does not matter. You can sponsor your husband or wife, unmarried daughters and sons under 25. You also need a suitable home, attested marriage and birth certificates, and health insurance for each person.',
    },
  ],
  start: { title: 'Got the offer? Good.', line: 'Tell us about the job. An advisor replies on WhatsApp with the papers to collect.' },
};
