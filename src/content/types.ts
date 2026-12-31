import type { Goal, Question } from '@/lib/site';

/** Everything written on a service page. Each page has one file with this shape. */
export type ServiceContent = {
  title: string;
  description: string;
  crumb: string;
  heading: string;
  /** What Google is told the service is called. */
  service: string;
  lead: string;
  /** Text on the first gold button. */
  action: string;
  /** Which choice is picked in the form when the page opens. */
  goal: Goal;
  theme: Record<string, string>;
  dark?: boolean;
  answer: { question: string; text: string; facts?: string[][]; sources: { name: string; href: string }[]; also?: string };
  steps: { title: string; lead: string; tint: string; items: string[][] };
  costs: { title: string; lead: string; cards: { figure: string; note: string; question: string; text: string }[] };
  compare: { title: string; lead: string; columns: string[]; rows: string[][]; widths: number[] };
  questionsTitle: string;
  questions: Question[];
  start: { title: string; line: string };
};
