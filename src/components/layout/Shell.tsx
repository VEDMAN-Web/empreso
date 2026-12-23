import type { ReactNode } from 'react';
import { SharedDrawings } from '@/components/ui/Icons';
import { css } from '@/lib/css';
import { SERVICES, type NavItem, type Question } from '@/lib/site';
import { Footer } from './Footer';
import { Header } from './Header';
import { Motion } from './Motion';

type Props = {
  children: ReactNode;
  current?: string;
  /** Colours of a service page, as CSS variables. */
  theme?: Record<string, string>;
  dark?: boolean;
  home?: { nav: NavItem[]; more: NavItem[]; extraVisa: NavItem };
  questions?: Question[];
};

const MORE: NavItem[] = [
  { href: '/', name: 'Home' },
  { href: '#steps', name: 'How it works' },
  { href: '#compare', name: 'Compare' },
  { href: '#questions', name: 'Questions' },
  { href: '#start', name: 'Talk to an advisor' },
];

export function Shell({ children, current, theme, dark, home, questions }: Props) {
  const more =
    home?.more ?? (questions ? MORE : [MORE[0], { href: '/#visas', name: 'Visas' }, { href: '/#start', name: 'Talk to an advisor' }]);
  return (
    <div className="site" style={theme && css(theme)}>
      <a className="skip-link" href="#content">
        Skip to the content
      </a>
      <SharedDrawings />
      <Header items={home?.nav ?? [...SERVICES]} current={current} home={!!home} dark={dark} />
      <main id="content">{children}</main>
      <Footer more={more} extraVisa={home?.extraVisa} questions={questions} />
      <Motion tilted={!!home} />
    </div>
  );
}
