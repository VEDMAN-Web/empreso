import { Shell } from '@/components/layout/Shell';
import { pageMetadata } from '@/lib/metadata';
import { CONTACT } from '@/lib/site';
import '@/styles/plain.css';

export const metadata = pageMetadata({
  title: 'Privacy | Empreso',
  description:
    'What Empreso does with the name, WhatsApp number and email address that you send us, who sees them, and how to have them deleted.',
  path: '/privacy',
});

export default function Privacy() {
  const contact = CONTACT.email || CONTACT.whatsapp;
  return (
    <Shell>
      <article className="plain wrap" id="top">
        <h1>Privacy</h1>
        <p>This page covers the Empreso website, run by Empreso LLC in Dubai. Last changed on 31 December 2026.</p>
        <h2>What we collect</h2>
        <p>
          Only what you type into the form: your name, your WhatsApp number, your email address and what you need help with. We also save
          the time and the page you sent it from.
        </p>
        <h2>Why we need it</h2>
        <p>An advisor uses it to message you about your plan. We do not sell it, and we do not use it for advertising.</p>
        <h2>Who sees it</h2>
        <p>
          Our advisors, and the companies that host our website and database. If you become a client, we share papers with the UAE
          authorities that handle your application, and we tell you before we do.
        </p>
        <h2>How long we keep it</h2>
        <p>For as long as we are helping you. You can ask us to delete it at any time.</p>
        <h2>Cookies</h2>
        <p>This website sets no advertising or tracking cookies.</p>
        <h2>Your choices</h2>
        <p>
          Ask us to show, correct or delete what we hold about you.{' '}
          {contact ? `Write to ${contact}.` : 'Tell us through the form on this site.'}
        </p>
        <a className="btn btn-navy" href="/#start">
          Talk to an advisor
        </a>
      </article>
    </Shell>
  );
}
