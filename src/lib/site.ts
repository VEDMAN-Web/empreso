/**
 * Everything the client still has to confirm lives here.
 * Leave a value empty and the site shows a [placeholder] in its place.
 */
export const CONTACT = {
  whatsapp: '', // with country code, for example +971 50 123 4567
  email: '',
  office: '', // street and area; "Dubai" is added after it
  licence: '', // trade licence number, shown in the footer
};

/** The public address, without a slash at the end. Set NEXT_PUBLIC_SITE_URL on the server. */
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

/** Search engines are kept out until this is set to "yes" on the server. */
export const IS_PUBLIC = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'yes';

export const SERVICES = [
  { href: '/golden-visa', name: 'Golden Visa' },
  { href: '/green-visa', name: 'Green Visa' },
  { href: '/work-visa', name: 'Work visa' },
  { href: '/family-visa', name: 'Family visa' },
  { href: '/company-setup', name: 'Company setup' },
] as const;

export type ServiceHref = (typeof SERVICES)[number]['href'];

/** The five choices in the form, in the order they are shown. Saved with every lead. */
export const GOALS = ['Invest', 'Work for myself', 'Take a job', 'Start a company', 'Bring my family'] as const;

export type NavItem = { href: string; name: string };
export type Question = { id: string; q: string; a: string };
