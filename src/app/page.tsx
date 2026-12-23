import { Facts } from '@/components/home/Facts';
import { Film } from '@/components/home/Film';
import { Flight } from '@/components/home/Flight';
import { Passport } from '@/components/home/Passport';
import { Places } from '@/components/home/Places';
import { Promises } from '@/components/home/Promises';
import { VisaRow } from '@/components/home/VisaRow';
import { ZoneSwitch } from '@/components/home/ZoneSwitch';
import { Shell } from '@/components/layout/Shell';
import { Faq } from '@/components/sections/Faq';
import { Start } from '@/components/sections/Start';
import { JsonLd } from '@/components/ui/JsonLd';
import { HOME_META, HOME_QUESTIONS } from '@/content/home';
import { pageMetadata } from '@/lib/metadata';
import { faqPage, website } from '@/lib/structured-data';
import '@/styles/home.css';

export const metadata = pageMetadata({ ...HOME_META, path: '/' });

const MENU = {
  nav: [
    { href: '#visas', name: 'Visas' },
    { href: '#steps', name: 'How it works' },
    { href: '#company', name: 'Company setup' },
    { href: '#questions', name: 'Questions' },
  ],
  more: [
    { href: '#steps', name: 'How it works' },
    { href: '#film', name: 'Watch the film' },
    { href: '#company', name: 'Mainland or free zone' },
    { href: '#where-to-live', name: 'Where to live in Dubai' },
    { href: '#questions', name: 'Questions' },
    { href: '#start', name: 'Talk to an advisor' },
  ],
  extraVisa: { href: '#after-you-land', name: 'After you land' },
};

export default function Home() {
  return (
    <Shell home={MENU} questions={HOME_QUESTIONS}>
      <JsonLd data={[website, faqPage(HOME_QUESTIONS)]} />
      <Flight />
      <Facts />
      <Film />
      <VisaRow />
      <Passport />
      <ZoneSwitch />
      <Places />
      <Promises />
      <Faq title="Questions people ask first" questions={HOME_QUESTIONS} look="lines" />
      <Start
        title="Start your move today."
        line="Tell us your plan. An advisor replies on WhatsApp with the visa that fits and the papers to collect."
      />
    </Shell>
  );
}
