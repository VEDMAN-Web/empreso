import type { ServiceContent } from './types';

// Facts were checked on 24 December 2026. Check them again before you change a number.
export const goldenVisa: ServiceContent = {
  title: 'UAE Golden Visa: Who Qualifies and What It Costs | Empreso',
  description:
    'UAE Golden Visa rules in plain English: AED 2 million property, AED 30,000 salary and other routes, plus official fees, papers, steps and family rules.',
  crumb: 'Golden Visa',
  heading: 'UAE Golden Visa',
  service: 'Golden Visa application support',
  lead: 'Live, work and study in Dubai for 5 or 10 years, with no employer and no sponsor needed.',
  action: 'Check my route',
  goal: 0,
  theme: { '--t1': '#FFF3D6', '--t2': '#FBE3E0', '--t3': '#7A4F0A', '--g1': '#FFD27A', '--g2': '#FFB9A6', '--ac': '#D49C34' },
  answer: {
    question: 'What is the UAE Golden Visa?',
    text: 'The UAE Golden Visa is a long-term residence visa for investors, property owners, founders, skilled specialists and top students. It lasts 5 or 10 years and you can renew it. You need no employer or sponsor. You can bring your husband or wife, children and parents, and you can stay outside the UAE for more than six months without losing it.',
    facts: [
      ['5 or 10', 'years, then renew'],
      ['AED 2m', 'property or investment'],
      ['No', 'sponsor or employer'],
      ['6 months+', 'outside the UAE is allowed'],
    ],
    sources: [
      {
        name: 'the UAE government portal',
        href: 'https://u.ae/en/information-and-services/visa-and-emirates-id/residence-visas/golden-visa',
      },
      {
        name: 'the federal identity authority, ICP',
        href: 'https://icp.gov.ae/en/services/uae-residency-system-guide/uae-golden-residency/',
      },
    ],
  },
  steps: {
    title: 'How to apply for a Golden Visa',
    lead: 'Five steps, from choosing your route to holding your Emirates ID.',
    tint: '#FFF8EA',
    items: [
      ['Pick the route', 'We find the category that fits.'],
      ['Collect papers', 'You get one clear list to follow.'],
      ['We check the file', 'Every page, before it goes in.'],
      ['Apply', 'The UAE authority decides.'],
      ['Medical and ID', 'Health check, fingerprints, ID.'],
    ],
  },
  costs: {
    title: 'Golden Visa cost, time and documents',
    lead: 'Official fees and papers. Your own list depends on the route you take.',
    cards: [
      {
        figure: 'AED 2,000',
        note: 'permit and ID, ten years',
        question: 'What does a Golden Visa cost?',
        text: "Some routes need an investment first, such as AED 2 million in property. After that come government fees. ICP lists AED 100 a year for the residence permit and AED 100 a year for the Emirates ID. That is AED 2,000 over ten years, plus application and service fees. The medical test and health insurance are extra. Dubai files follow the fee card of GDRFA, the city's residency office.",
      },
      {
        figure: '2 days',
        note: 'for the permit step',
        question: 'How long does a Golden Visa take?',
        text: 'ICP gives two days for the residence permit step once your file is complete. The full journey takes longer. It depends on your route, your medical test, and how fast you get attested papers or a recommendation letter. If you apply from abroad, a six-month entry visa gives you time to finish the residence steps in the UAE.',
      },
      {
        figure: '4 basics',
        note: 'then proof for your route',
        question: 'Which documents do you need?',
        text: 'Every route needs a passport with at least six months left, a recent photo, health insurance and proof that you qualify. That proof changes by route. Owners show property registered in their name. Skilled professionals show a work permit, contract, degree and salary. Students show attested certificates. Family members need attested marriage or birth certificates.',
      },
    ],
  },
  compare: {
    title: 'Golden, Green or work visa?',
    lead: 'The three main ways to live in Dubai, side by side.',
    columns: ['', 'Golden Visa', 'Green Visa', 'Work visa'],
    rows: [
      ['How long', '5 or 10 years', '5 years', '2 years'],
      ['Who sponsors you', 'Yourself', 'Yourself', 'Your employer'],
      [
        'Made for',
        'Investors, founders, specialists, top students',
        'Skilled staff, freelancers, business partners',
        'Anyone with a job offer',
      ],
      ['Family', 'Husband or wife, children and parents', 'Husband or wife, children and parents', 'Yes, if you earn enough'],
      ['Long trips abroad', 'More than 6 months is allowed', 'More than 6 months is allowed', 'Usually up to 6 months'],
    ],
    widths: [22, 28, 26, 24],
  },
  questionsTitle: 'Golden Visa questions',
  questions: [
    {
      id: 'how-much-property-do-i-need-for-a-golden-visa',
      q: 'How much property do I need for a Golden Visa?',
      a: 'At least AED 2 million in total. You can add several properties together, as long as they are registered in your name. Off-plan homes count if you buy from an approved local real estate company. You can use a mortgage if it comes from an approved UAE bank. You and your family also need valid health insurance.',
    },
    {
      id: 'what-salary-do-i-need-for-a-golden-visa',
      q: 'What salary do I need for a Golden Visa?',
      a: 'Skilled professionals need at least AED 30,000 a month, a bachelor degree, and a valid UAE work permit and contract. The job must be in skill level 1 or 2, which covers managers, executives and professionals. Property owners, investors and founders qualify in other ways, so this salary rule is not for them.',
    },
    {
      id: 'is-the-property-visa-5-or-10-years',
      q: 'Is the property visa 5 or 10 years?',
      a: 'ICP, the federal authority, lists 10 years for property investors in its guide, updated in December 2026. The government portal, u.ae, still shows 5 years for property and 10 years for public investments. Because two official pages differ, we confirm the term for your case before you apply.',
    },
    {
      id: 'can-i-bring-my-family',
      q: 'Can I bring my family?',
      a: 'Yes. You can sponsor your husband or wife and your children, and ICP sets no age limit for the children of Golden Visa holders. Your parents can come too. Each person needs health insurance, and anyone aged 18 or over takes a medical test. If the main visa holder dies, the family can stay until their own permits end.',
    },
    {
      id: 'can-i-live-outside-the-uae-for-a-while',
      q: 'Can I live outside the UAE for a while?',
      a: 'Yes. Most residence visas end if you stay outside the UAE for more than 180 days in a row. Golden Visa holders are exempt and can come back at any time while the visa is valid. Green Visa holders are exempt as well. A standard work visa keeps the 180-day limit, with a few exceptions.',
    },
    {
      id: 'can-i-start-my-application-from-outside-the-ua',
      q: 'Can I start my application from outside the UAE?',
      a: 'Yes. If you qualify and live abroad, you can get a six-month entry visa that lets you come and go while you finish the process. It can be renewed for another six months. You use that time for the medical test, fingerprints and Emirates ID. We check that you qualify before you book a flight.',
    },
    {
      id: 'can-you-guarantee-my-golden-visa',
      q: 'Can you guarantee my Golden Visa?',
      a: 'No, and nobody honestly can. UAE authorities make the decision. Be careful with anyone who sells a Golden Visa as a sure thing. What we do is check your route against the official rules, collect the papers and fix mistakes before your file goes in. If you do not qualify, we say so early.',
    },
  ],
  start: {
    title: 'Start your Golden Visa.',
    line: 'Tell us your plan. An advisor replies on WhatsApp with the route that fits and the papers to collect.',
  },
  dark: true,
};
