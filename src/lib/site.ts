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
  { href: '/company-setup', name: 'Company Setup' },
  { href: '/golden-visa', name: 'Golden Visa' },
  { href: '/work-visa', name: 'Work Visa' },
  { href: '/family-visa', name: 'Family Visa' },
] as const;

export type ServiceHref = (typeof SERVICES)[number]['href'];

/** The choices in the form, in the order they are shown. Saved with every lead. */
export const GOALS = ['Emirates ID', 'Company Setup', 'Golden Visa', 'Bank Account Opening in Dubai'] as const;
/** These two join the form only for visitors who come from that visa's page or card. */
export const ALL_GOALS = [...GOALS, 'Work Visa', 'Family Visa'] as const;
export type Goal = (typeof ALL_GOALS)[number];

export type NavItem = { href: string; name: string };
export type Question = { id: string; q: string; a: string };
