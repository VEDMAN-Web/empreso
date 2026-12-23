import type { ServiceContent } from './types';

// Facts were checked on 24 December 2026. Check them again before you change a number.
export const greenVisa: ServiceContent = {
  title: 'UAE Green Visa Requirements: 5 Years, No Sponsor | Empreso',
  description:
    'UAE Green Visa requirements for employees, freelancers and business partners: AED 15,000 salary, AED 360,000 income, papers, official fees and family.',
  crumb: 'Green Visa',
  heading: 'UAE Green Visa',
  service: 'Green Visa application support',
  lead: 'Five years in Dubai, sponsored by yourself. Your stay is not tied to one job or client.',
  action: 'Check if I can apply',
  goal: 1,
  theme: { '--t1': '#E3F5EB', '--t2': '#DDEEFB', '--t3': '#0B6344', '--g1': '#8BE4B8', '--g2': '#A3D4FF', '--ac': '#17996B' },
  answer: {
    question: 'What is the UAE Green Visa?',
    text: 'The UAE Green Visa is a five-year residence visa for skilled employees, freelancers, investors and business partners. You sponsor yourself, so your stay is not tied to one employer. You can renew it and bring your husband or wife, children and parents. You can also stay outside the UAE for more than six months while the visa is valid.',
    sources: [
      {
        name: 'the federal identity authority, ICP',
        href: 'https://icp.gov.ae/en/services/uae-residency-system-guide/uae-green-residency/',
      },
    ],
  },
  steps: {
    title: 'How to apply for a Green Visa',
    lead: 'Five steps from first call to Emirates ID, with one advisor.',
    tint: '#F1FAF5',
    items: [
      ['Tell us how you work', 'Employee, freelancer or partner.'],
      ['Collect papers', 'Degree, contract, income proof.'],
      ['We check the file', 'Every name, date and stamp.'],
      ['Apply', 'The UAE authority decides.'],
      ['Medical and ID', 'Health check, fingerprints, ID.'],
    ],
  },
  costs: {
    title: 'Green Visa cost, time and documents',
    lead: 'Official fees and papers for employees, freelancers and business partners.',
    cards: [
      {
        figure: 'AED 1,000',
        note: 'permit and ID, five years',
        question: 'What does a Green Visa cost?',
        text: "ICP lists AED 100 a year for the residence permit and AED 100 a year for the Emirates ID. Over five years, that is AED 1,000. Application and service fees come on top, and so do the medical test and health insurance. If you change status inside the UAE, that step costs AED 500. Dubai files follow the fee card of GDRFA, the city's residency office.",
      },
      {
        figure: '2 days',
        note: 'for the permit step',
        question: 'How long does a Green Visa take?',
        text: 'ICP gives two days for the residence permit step once the file is complete. Getting the file ready can take longer, because you may need a freelance permit, degree papers and two years of income records. After you enter the UAE, you have 60 days to finish the medical test, fingerprints and permit.',
      },
      {
        figure: '3 basics',
        note: 'then proof of how you work',
        question: 'Which documents do you need?',
        text: 'Everyone needs a passport valid for at least six months, a photo and health insurance. Employees add a UAE work contract, salary proof and a bachelor degree. Freelancers add their MOHRE permit, their degree or diploma, and two years of income records. Business partners add proof of the investment, plus the licences and approvals for that business.',
      },
    ],
  },
  compare: {
    title: 'Green, Golden or work visa?',
    lead: 'What changes when you sponsor yourself.',
    columns: ['', 'Green Visa', 'Golden Visa', 'Work visa'],
    rows: [
      ['How long', '5 years', '5 or 10 years', '2 years'],
      ['Who sponsors you', 'Yourself', 'Yourself', 'Your employer'],
      [
        'If you change jobs',
        'Your visa is not tied to it',
        'Your visa is not tied to it',
        'The employer cancels it, and the new one applies',
      ],
      ['Money to show', 'AED 15,000 a month, or AED 360,000 a year', 'AED 2 million for most investors', 'A job offer'],
      ['Family', 'Husband or wife, children and parents', 'Husband or wife, children and parents', 'Yes, if you earn enough'],
    ],
    widths: [22, 28, 25, 25],
  },
  questionsTitle: 'Green Visa questions',
  questions: [
    {
      id: 'do-i-need-an-employer-for-a-green-visa',
      q: 'Do I need an employer for a Green Visa?',
      a: 'No. You sponsor yourself for five years. Freelancers and business partners do not need an employer at all. If you apply as a skilled employee, you must show a valid UAE work contract, but the company does not sponsor your residence. This is the main difference from a standard work visa, where the employer is your sponsor.',
    },
    {
      id: 'what-salary-do-i-need',
      q: 'What salary do I need?',
      a: 'Skilled employees need at least AED 15,000 a month, or the same amount in another currency. You also need a bachelor degree or higher, a valid UAE work contract, and a job in skill level 1, 2 or 3. These levels cover managers, professionals and technicians. Freelancers follow an income rule in place of the salary rule.',
    },
    {
      id: 'what-does-a-freelancer-need',
      q: 'What does a freelancer need?',
      a: 'You need a freelance or self-employment permit from the labour ministry, MOHRE. You also need a bachelor degree, a specialised diploma or an equal qualification. ICP then asks for freelance income of at least AED 360,000 a year over the previous two years, and proof that you can support yourself during your stay.',
    },
    {
      id: 'is-aed-360-000-for-one-year-or-two',
      q: 'Is AED 360,000 for one year or two?',
      a: "ICP asks for annual income of at least AED 360,000 during the previous two years. We read that as AED 360,000 in each of the two years. Some guides treat it as a two-year total. Dubai files go through GDRFA, the city's residency office, so we confirm the rule for your case before you apply.",
    },
    {
      id: 'can-my-family-come-with-me',
      q: 'Can my family come with me?',
      a: 'Yes. You can sponsor your husband or wife, your children and your parents, because Green Visa holders may bring first-degree relatives. Each person needs proof of the family link, such as an attested marriage or birth certificate, and health insurance. Anyone aged 18 or over also takes a medical test in the UAE.',
    },
    {
      id: 'is-a-green-visa-better-than-a-golden-visa',
      q: 'Is a Green Visa better than a Golden Visa?',
      a: 'The Golden Visa lasts longer, but the bar is higher. Property and investment routes start at AED 2 million, and skilled professionals need AED 30,000 a month. The Green Visa lasts five years and starts at AED 15,000 a month for employees. If you meet the Golden Visa rules, look at that one first.',
    },
    {
      id: 'how-long-can-i-stay-after-a-green-visa-ends',
      q: 'How long can I stay after a Green Visa ends?',
      a: 'Green Visa holders get a grace period of up to six months after the permit ends. You can use it to renew, move to another visa or leave. If you still meet the rules, you can renew for another five years. After the grace period, the overstay fine is AED 50 a day.',
    },
  ],
  start: { title: 'Sponsor yourself.', line: 'Tell us how you work. An advisor replies on WhatsApp with the papers to collect.' },
};
