'use client';

import { useEffect, useRef, useState } from 'react';
import { LogoMark, SmallPlane } from '@/components/ui/Icons';
import { NavLink } from '@/components/ui/NavLink';
import type { NavItem } from '@/lib/site';
import { getTone, onTone } from '@/motion/header-tone';

type Props = { items: NavItem[]; current?: string; home?: boolean; dark?: boolean };

/** data-on: 0 clear, 1 white glass, 2 dark glass while flying in, 3 clear with white text. */
export function Header({ items, current, home = false, dark = false }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const header = ref.current!;
    const update = () => {
      const scrolled = scrollY > 20;
      const tone = getTone();
      const overFlight = { day: '0', flying: '2', night: '3' } as const;
      header.dataset.on = open ? '1' : tone ? overFlight[tone] : scrolled ? '1' : dark || home ? '3' : '0';
      const share = scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight);
      header.style.setProperty('--sp', Math.min(1, share).toFixed(4));
    };
    update();
    addEventListener('scroll', update, { passive: true });
    const stop = onTone(update);
    return () => {
      removeEventListener('scroll', update);
      stop();
    };
  }, [open, dark, home]);

  useEffect(() => {
    if (!open) return;
    const close = (ev: KeyboardEvent) => ev.key === 'Escape' && setOpen(false);
    addEventListener('keydown', close);
    return () => removeEventListener('keydown', close);
  }, [open]);

  const links = (className?: string) =>
    items.map(({ href, name }) => (
      <NavLink
        key={href}
        className={className}
        href={href}
        aria-current={href === current ? 'page' : undefined}
        onClick={() => setOpen(false)}
      >
        {name}
      </NavLink>
    ));

  return (
    <header className="header" ref={ref} data-on={dark || home ? '3' : '0'}>
      <div>
        <div className="wrap header-bar">
          <NavLink className="header-logo" href={home ? '#top' : '/'} aria-label={home ? 'Empreso, back to top' : 'Empreso, home'}>
            <LogoMark />
            <span>EMPRESO</span>
          </NavLink>
          <nav className="desktop-only header-nav" aria-label="Main">
            {links('nav-link')}
          </nav>
          <a className="btn btn-navy desktop-only" href="#start">
            Talk to an advisor
          </a>
          <button
            className="mobile-only btn btn-white"
            type="button"
            aria-expanded={open}
            aria-controls="menu"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
        <div className="page-progress" aria-hidden>
          <i />
          <span>
            <SmallPlane />
          </span>
        </div>
        {open && (
          <nav className="mobile-only header-menu" id="menu" aria-label="Menu">
            {links()}
            <a href="#start" onClick={() => setOpen(false)}>
              Talk to an advisor
            </a>
          </nav>
        )}
      </div>
    </header>
  );
}
