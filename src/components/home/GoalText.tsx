'use client';

import { useGoal } from '@/lib/goal';
import type { Goal } from '@/lib/site';

// what the passport shows for each choice
const PLANS: Record<Goal, { goal: string; service: string; card: string; who: string }> = {
  'Golden Visa': { goal: 'invest', service: 'Golden Visa', card: 'Golden Visa', who: 'My wife and two children' },
  'Emirates ID': { goal: 'get my Emirates ID', service: 'Emirates ID', card: 'Residence Visa', who: 'Only me for now' },
  'Company Setup': { goal: 'start a company', service: 'Company Setup', card: 'Residence Visa', who: 'My business partner' },
  'Bank Account Opening in Dubai': {
    goal: 'open a bank account',
    service: 'Bank account opening',
    card: 'Residence Visa',
    who: 'Only me for now',
  },
  'Work Visa': { goal: 'take a job', service: 'Work Visa', card: 'Work Visa', who: 'My husband will join later' },
  'Family Visa': { goal: 'bring my family', service: 'Family Visa', card: 'Family Visa', who: 'My wife and our daughter' },
};

export const GoalText = ({ part }: { part: 'goal' | 'service' | 'card' | 'who' }) => PLANS[useGoal()][part];
