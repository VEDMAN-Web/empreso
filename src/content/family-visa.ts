import type { ServiceContent } from './types';

// Facts were checked on 24 December 2026. Check them again before you change a number.
export const familyVisa: ServiceContent = {
  title: 'Dubai Family Visa: Salary Rule and Documents | Empreso',
  description:
    'Dubai family visa rules made simple: the AED 4,000 salary rule, age limits, documents and official fees for your husband or wife, children and parents.',
  crumb: 'Family visa',
  heading: 'Dubai family visa',
  service: 'Family visa application support',
  lead: 'Bring your husband or wife and your children to live with you. We match their dates to yours.',
  action: 'Build my family list',
  goal: 4,
  theme: { '--t1': '#FFECE3', '--t2': '#FFF3D3', '--t3': '#A3452F', '--g1': '#FFB59E', '--g2': '#FFDA85', '--ac': '#E0714F' },
  answer: {
    question: 'Who can you bring to Dubai?',
    text: 'A Dubai family visa lets you bring your husband or wife, unmarried daughters and sons under 25 to live with you. You need a valid UAE residence visa and an income of AED 4,000 a month, or AED 3,000 plus housing. Your job title does not matter. Their visas are linked to yours and cannot last longer than yours.',
    facts: [
      ['AED 4,000', 'a month, or 3,000 plus housing'],
      ['Under 25', 'for sons'],
      ['No limit', 'for unmarried daughters'],
      ['18 and over', 'needs a medical test'],
    ],
    sources: [
      { name: 'the UAE government portal', href: 'https://u.ae/en/information-and-services/visa-and-emirates-id' },
      { name: 'the federal identity authority, ICP', href: 'https://icp.gov.ae/en/' },
    ],
  },
  steps: {
    title: 'How to get a Dubai family visa',
    lead: 'Five steps, with one plan for the whole family.',
    tint: '#FFF5EF',
    items: [
      ['Your visa first', 'Their stay is linked to yours.'],
      ['Attest at home', 'Marriage and birth papers.'],
      ['Entry permits', 'We prepare one file per person.'],
      ['They land', 'Medical if aged 18 or over.'],
      ['Emirates IDs', 'Everyone gets their own card.'],
    ],
  },
  costs: {
    title: 'Family visa cost, time and documents',
    lead: 'Official fees are per person, so count everyone who is coming.',
    cards: [
      {
        figure: 'AED 200',
        note: 'a year for each person',
        question: 'What does a Dubai family visa cost?',
        text: "Count the fees for each person. ICP lists AED 100 a year for the residence permit and AED 100 a year for the Emirates ID, plus application and service fees. Changing status inside the UAE costs AED 500. Adults also pay for a medical test. In Dubai, you must buy health insurance for your family. Dubai files follow the fee card of GDRFA, the city's residency office.",
      },
      {
        figure: '60 days',
        note: 'to finish after they land',
        question: 'How long does a family visa take?',
        text: 'Your family has 60 days to enter the UAE once the entry permit is issued, and 60 days after landing to finish the residence steps. ICP gives two days for the permit itself when the file is complete. If the 60 days pass, the fine is AED 50 a day. Attest your certificates early, because the file needs them.',
      },
      {
        figure: '6 months',
        note: 'left on every passport',
        question: 'What else goes in the file?',
        text: 'You need a registered rental contract or proof that you own your home, your Emirates ID and proof of your salary. Each person needs a passport valid for at least six months, a recent photo on a white background and health insurance. Anyone aged 18 or over adds a medical fitness certificate. A child with special needs adds a medical report.',
      },
    ],
  },
  compare: {
    title: 'Dubai family visa requirements',
    lead: 'Who you can sponsor, the age limit, and the main paper for each person.',
    columns: ['', 'Who', 'Age rule', 'Main paper'],
    rows: [
      ['Husband or wife', 'Your legal spouse', 'None', 'Attested marriage certificate'],
      ['Son', 'Your own child', 'Under 25', 'Attested birth certificate'],
      ['Daughter', 'Your own child, unmarried', 'None', 'Attested birth certificate'],
      ['Child with special needs', 'Your own child', 'None', 'Birth certificate and medical report'],
      ['Parent', 'Extra rules apply', 'None', 'Golden and Green holders can sponsor them'],
    ],
    widths: [23, 26, 21, 30],
  },
  questionsTitle: 'Family visa questions',
  questions: [
    {
      id: 'how-much-must-i-earn-to-bring-my-family-to-dub',
      q: 'How much must I earn to bring my family to Dubai?',
      a: 'At least AED 4,000 a month, or AED 3,000 a month if your employer gives you housing. Your job title does not matter. You also need a home that is big enough for your family, rented or owned, and proof of your salary, such as an employment certificate or your job contract.',
    },
    {
      id: 'until-what-age-can-i-sponsor-my-son',
      q: 'Until what age can I sponsor my son?',
      a: 'You can sponsor a son until he turns 25. Unmarried daughters have no age limit, and neither do children with special needs. If you hold a Golden Visa, ICP lets you sponsor children of any age. Sons and daughters aged 18 or over must pass a medical test in the UAE.',
    },
    {
      id: 'can-i-sponsor-my-parents-in-dubai',
      q: 'Can I sponsor my parents in Dubai?',
      a: "Golden Visa holders can sponsor their parents. Green Visa holders can too, because they may bring first-degree relatives. For other residents, the main official rule names only a husband or wife and children. If you are on a work visa, send us your case and we will check it with Dubai's residency office first.",
    },
    {
      id: 'can-my-wife-work-on-a-family-visa',
      q: 'Can my wife work on a family visa?',
      a: 'Yes, once a company gets her a work permit. The labour ministry, MOHRE, has a permit for people on family sponsorship. It is valid for two years, and the employer applies for it. She cannot start before it is issued, because working without a permit is illegal. The rule is the same for a husband.',
    },
    {
      id: 'how-long-is-a-family-visa-valid',
      q: 'How long is a family visa valid?',
      a: 'It can last as long as your own visa, but no longer. If your work visa has two years on it, plan on two years or less for your family. When you renew your visa, renew theirs as well. If you let their visas run out, you may have to pay a fine.',
    },
    {
      id: 'what-happens-if-my-visa-is-cancelled',
      q: 'What happens if my visa is cancelled?',
      a: "Your family's visas must be cancelled too, because they are linked to yours. You cancel theirs first, then your own. Your family then has six months from the day their visas end to get a new residence permit. If you do not renew or cancel their visas, you may have to pay a fine.",
    },
    {
      id: 'do-my-papers-need-to-be-attested',
      q: 'Do my papers need to be attested?',
      a: 'Yes. Marriage and birth certificates from outside the UAE must be attested. The foreign ministry of the country that issued the paper attests it first. Then the UAE embassy or consulate in that country attests it. Do this at home, before your family flies, because the visa file needs it.',
    },
  ],
  start: { title: 'Bring them home.', line: 'Tell us who is coming. An advisor replies on WhatsApp with one list for the whole family.' },
};
