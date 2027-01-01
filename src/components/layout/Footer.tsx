import { SmallPlane, Wings } from '@/components/ui/Icons';
import { NavLink } from '@/components/ui/NavLink';
import { CONTACT, SERVICES, type NavItem, type Question } from '@/lib/site';
import { ContactIcons, FooterWordmark } from './FooterArt';

const digits = CONTACT.whatsapp.replace(/\D/g, '');

const REACH = [
  { icon: ContactIcons.whatsapp, label: 'WhatsApp', text: CONTACT.whatsapp, href: `https://wa.me/${digits}` },
  { icon: ContactIcons.email, label: 'Email', text: CONTACT.email, href: `mailto:${CONTACT.email}` },
  {
    icon: ContactIcons.office,
    label: 'Office',
    text: CONTACT.office && `${CONTACT.office}, Dubai`,
    href: '',
  },
].filter(({ text }) => text);

type Props = { more: NavItem[]; extraVisa?: NavItem; questions?: Question[] };

export function Footer({ more, extraVisa, questions = [] }: Props) {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand" data-reveal="1">
            <Wings height={60} colors={['#fff', 'url(#wG)', '#fff']} />
            <p className="footer-line">One advisor, from your first call to your Emirates ID.</p>
            <a className="btn footer-top" data-magnet="1" href="#top">
              Back to the top
              <SmallPlane />
            </a>
          </div>
          <nav className="footer-nav" data-reveal="1" aria-label="Our services">
            <h3>Our services</h3>
            {[...SERVICES, ...(extraVisa ? [extraVisa] : [])].map(({ href, name }) => (
              <NavLink key={href} href={href}>
                {name}
              </NavLink>
            ))}
          </nav>
          <nav className="footer-nav" data-reveal="1" aria-label="Good to know">
            <h3>Good to know</h3>
            {more.map(({ href, name }) => (
              <NavLink key={href} href={href}>
                {name}
              </NavLink>
            ))}
          </nav>
          <div className="footer-contact" data-reveal="1">
            <h3>Reach us</h3>
            {/* until Empreso sends its number, email and office, people reach it through the form */}
            {REACH.length === 0 && (
              <div className="footer-ask">
                <p>Tell us what you need. An advisor replies on WhatsApp.</p>
                <NavLink className="btn footer-top" href="/#start">
                  Talk to an advisor
                </NavLink>
              </div>
            )}
            <ul>
              {REACH.map(({ icon, label, text, href }) => (
                <li key={label}>
                  <span aria-hidden>{icon}</span>
                  <div>
                    <small>{label}</small>
                    <b>{href ? <a href={href}>{text}</a> : text}</b>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {questions.length > 0 && (
          <nav className="footer-nav footer-questions" data-reveal="1" aria-label="Popular questions">
            <h3>Popular questions</h3>
            <div>
              {questions.map(({ id, q }) => (
                <a key={id} href={`#${id}`}>
                  {q}
                </a>
              ))}
            </div>
          </nav>
        )}
        <FooterWordmark />
        <div className="footer-legal">
          <p>Empreso LLC is a private consultancy, not a government office. UAE authorities decide every visa application.</p>
          <span>
            <NavLink href="/privacy">Privacy</NavLink> © {new Date().getFullYear()} Empreso LLC
            {CONTACT.licence && `, licence ${CONTACT.licence}`}
          </span>
        </div>
      </div>
    </footer>
  );
}
