import { FILM } from '@/content/film';
import type { ServiceContent } from '@/content/types';
import { CONTACT, SITE_URL, type Question } from './site';

const ORG = { '@id': `${SITE_URL}/#empreso` };
// Served in Dubai, for people who live in the UAE or are moving from India.
const AREA = [
  { '@type': 'City', name: 'Dubai' },
  { '@type': 'Country', name: 'United Arab Emirates' },
  { '@type': 'Country', name: 'India' },
];

export const organization = {
  '@context': 'https://schema.org',
  // a local business needs a street address, so this waits for the office in site.ts
  '@type': CONTACT.office ? 'ProfessionalService' : 'Organization',
  ...ORG,
  name: 'Empreso',
  legalName: 'Empreso LLC',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: 'Private consultancy for UAE company setup, residence and family visas, Emirates ID and bank account opening in Dubai.',
  areaServed: AREA,
  knowsAbout: [
    'UAE Golden Visa',
    'UAE work visa',
    'UAE family visa',
    'Company setup in Dubai',
    'Emirates ID',
    'Bank account opening in Dubai',
  ],
  ...(CONTACT.whatsapp && { telephone: CONTACT.whatsapp }),
  ...(CONTACT.email && { email: CONTACT.email }),
  ...(CONTACT.office && {
    address: { '@type': 'PostalAddress', streetAddress: CONTACT.office, addressLocality: 'Dubai', addressCountry: 'AE' },
  }),
};

export const website = { '@context': 'https://schema.org', '@type': 'WebSite', name: 'Empreso', url: SITE_URL, publisher: ORG };

export const filmVideo = {
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: FILM.name,
  description: FILM.description,
  thumbnailUrl: `${SITE_URL}/images/film-cover-1200.webp`,
  contentUrl: `${SITE_URL}/film/empreso-2.mp4`,
  uploadDate: `${FILM.uploaded}T00:00:00+04:00`,
  duration: `PT${Math.round(FILM.seconds)}S`,
  transcript: FILM.words,
  publisher: ORG,
};

export const faqPage = (questions: Question[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: questions.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const servicePage = (content: ServiceContent, href: string) => [
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
      { '@type': 'ListItem', position: 2, name: content.heading, item: `${SITE_URL}${href}` },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: content.heading,
    serviceType: content.service,
    description: content.description,
    url: `${SITE_URL}${href}`,
    areaServed: AREA,
    provider: { '@type': 'Organization', ...ORG, name: 'Empreso', legalName: 'Empreso LLC' },
  },
  faqPage(content.questions),
];
