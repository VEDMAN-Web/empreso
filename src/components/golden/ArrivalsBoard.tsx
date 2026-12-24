'use client';

import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowRight, Wings } from '@/components/ui/Icons';
import { Words } from '@/components/ui/Words';
import { FlapRow } from '@/motion/flaps';

const LINES = [
  {
    say: 'I want to invest',
    reason: 'INVEST',
    long: '5 OR 10 YEARS',
    visa: 'Golden Visa',
    term: '5 or 10 years',
    about: 'You are on the right page. Invest, and you sponsor yourself.',
    href: '#tool',
    action: 'See which route fits me',
  },
  {
    say: 'I work for myself',
    reason: 'FREELANCE',
    long: '5 YEARS',
    visa: 'Green Visa',
    term: '5 years',
    about: 'You sponsor yourself, so your stay is not tied to one client.',
    href: '/green-visa',
    action: 'Read the Green Visa guide',
  },
  {
    say: 'I have a job offer',
    reason: 'JOB OFFER',
    long: '2 YEARS',
    visa: 'Work visa',
    term: '2 years',
    about: 'Your employer applies and pays. We get your side of the papers right.',
    href: '/work-visa',
    action: 'Read the work visa guide',
  },
  {
    say: 'I want a company',
    reason: 'BUSINESS',
    long: 'LICENCE FIRST',
    visa: 'Company setup',
    term: 'Mainland or free zone',
    about: 'Get the licence first, then add visas for you and your team.',
    href: '/company-setup',
    action: 'Read the company guide',
  },
  {
    say: 'I am bringing family',
    reason: 'FAMILY',
    long: 'LINKED TO YOU',
    visa: 'Family visa',
    term: 'Linked to your visa',
    about: 'Their stay is tied to yours, so we plan both together.',
    href: '/family-visa',
    action: 'Read the family visa guide',
  },
];
const COLUMNS = [9, 13, 13];

/** An airport board: pick your reason, and the letters fold over to the visa that fits. */
export function ArrivalsBoard() {
  const section = useRef<HTMLElement>(null);
  const lines = useRef<FlapRow[][]>([]);
  const [now, setNow] = useState(0);
  const [auto, setAuto] = useState(true);

  const roll = useCallback((k: number, wait = 0) => {
    const { reason, visa, long } = LINES[k];
    [reason, visa.toUpperCase(), long].forEach((word, i) => {
      const place = COLUMNS.slice(0, i).reduce((sum, n) => sum + n, 0);
      lines.current[k]?.[i].turn(word, wait, true, place);
    });
  }, []);

  useEffect(() => {
    const root = section.current!;
    lines.current = Array.from(root.querySelectorAll('.board-btn')).map((row) =>
      Array.from(row.querySelectorAll<HTMLElement>('.flaps')).map((box, i) => new FlapRow(box, COLUMNS[i])),
    );

    const clock = Array.from(root.querySelectorAll<HTMLElement>('.board-clock .flaps')).map((box) => new FlapRow(box, 2));
    const tick = () => {
      const time = new Date().toLocaleTimeString('en-GB', { timeZone: 'Asia/Dubai', hour: '2-digit', minute: '2-digit' });
      time.split(':').forEach((digits, i) => clock[i].turn(digits));
    };
    tick();
    const timer = setInterval(tick, 1000);

    let shown = false;
    const watch = new IntersectionObserver(
      ([{ isIntersecting }]) => {
        root.dataset.run = isIntersecting ? '1' : '0';
        if (!isIntersecting || shown) return;
        shown = true;
        LINES.forEach((_, k) => roll(k, k * 170));
      },
      { threshold: 0.35 },
    );
    watch.observe(root);
    return () => {
      clearInterval(timer);
      watch.disconnect();
      [...lines.current, clock].flat().forEach((row) => row.stop());
      lines.current = [];
    };
  }, [roll]);

  // the chosen line turns gold
  useEffect(() => lines.current.flat().forEach((row) => row.redraw()), [now]);

  const show = (k: number, byItself: boolean) => {
    if (k !== now) roll(k);
    setNow(k);
    setAuto(byItself);
  };

  return (
    <section className="section board-section" id="why" data-auto={auto ? '1' : '0'} ref={section}>
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>What brings you to Dubai?</Words>
          <p>Tap a line to see the visa that fits.</p>
        </div>
        <div className="board" data-reveal="1">
          <div className="board-top">
            <Wings height={20} />
            <span>Dubai arrivals</span>
            <span className="board-clock">
              <span>Dubai time</span>
              <span className="flaps" aria-hidden />
              <u aria-hidden>:</u>
              <span className="flaps" aria-hidden />
            </span>
          </div>
          <div className="board-row board-heads" aria-hidden>
            <span>Your reason</span>
            <span>Your visa</span>
            <span>How long</span>
          </div>
          <ul className="board-rows">
            {LINES.map(({ say, visa, term }, k) => (
              <li key={visa}>
                <button
                  className="board-row board-btn"
                  type="button"
                  aria-pressed={k === now}
                  aria-label={`${say}. ${visa}, ${term}`}
                  onClick={() => show(k, false)}
                >
                  <span className="board-reason">{say}</span>
                  <span className="flaps flaps-reason" />
                  <span className="flaps flaps-visa" />
                  <span className="flaps flaps-term" />
                  <span className="row-lamp" />
                  <em onAnimationEnd={() => auto && show((k + 1) % LINES.length, true)} />
                </button>
              </li>
            ))}
          </ul>
        </div>
        <div className="glass board-detail" data-reveal="1" aria-live="polite">
          {LINES.map(({ visa, term, about, href, action }, k) => (
            <div key={visa} data-on={k === now ? '1' : '0'}>
              <div>
                <h3>{visa}</h3>
                <span>{term}</span>
              </div>
              <p>{about}</p>
              <Link className="btn btn-navy" href={href}>
                {action}
                <span className="btn-arrow" aria-hidden>
                  <ArrowRight size={14} color="#3A2503" />
                </span>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
