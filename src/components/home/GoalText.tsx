'use client';

import { Tick } from '@/components/ui/Icons';
import { css } from '@/lib/css';
import { useGoal } from '@/lib/goal';

// what the passport shows for each choice, in the same order as GOALS
const PLANS = [
  {
    goal: 'invest',
    visa: 'Golden Visa',
    who: 'My wife and two children',
    papers: ['Passport copy', 'Recent photo', 'Proof for your category', 'Health insurance'],
  },
  {
    goal: 'work for myself',
    visa: 'Green Visa',
    who: 'Only me for now',
    papers: ['Passport copy', 'Freelance permit or contract', 'Degree certificate', 'Proof of income'],
  },
  {
    goal: 'take a job',
    visa: 'Work visa',
    who: 'My husband will join later',
    papers: ['Passport copy', 'Recent photo', 'Job offer', 'Attested degree, if your role needs it'],
  },
  {
    goal: 'start a company',
    visa: 'Company setup',
    who: 'My business partner',
    papers: ['Passport copy', 'Three name choices', 'What the business will do', 'List of partners'],
  },
  {
    goal: 'bring my family',
    visa: 'Family visa',
    who: 'My wife and our daughter',
    papers: ['Your Emirates ID and visa', 'Their passports', 'Attested marriage certificate', 'Attested birth certificates'],
  },
];

export const GoalText = ({ part }: { part: 'goal' | 'visa' | 'who' }) => PLANS[useGoal()][part];

export function GoalPapers() {
  const { visa, papers } = PLANS[useGoal()];
  return papers.map((name, k) => (
    <div key={`${visa} ${name}`} className="page-row" style={css({ '--d': `${0.1 + k * 0.25}s` })}>
      <Tick />
      {name}
    </div>
  ));
}
