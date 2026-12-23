'use client';

import { useEffect, useState } from 'react';
import { Guilloche } from '@/components/ui/Icons';
import { Img, type Photo } from '@/components/ui/Img';
import { Words } from '@/components/ui/Words';
import { css } from '@/lib/css';
import { PaperArt, ReadyStamp } from './PaperArt';

type Route = { name: string; about: string; photo: Photo; papers: { text: string; art: string }[] };

const ROUTES: Route[] = [
  {
    name: 'Employee',
    about: 'You have a UAE work contract',
    photo: 'employee-desk',
    papers: [
      { text: 'A UAE work contract', art: 'ct' },
      { text: 'A job in skill level 1, 2 or 3', art: 'sk' },
      { text: 'A bachelor degree or higher', art: 'dg' },
      { text: 'A salary of AED 15,000 a month or more', art: 'sl' },
    ],
  },
  {
    name: 'Freelancer',
    about: 'You work for your own clients',
    photo: 'freelancer-home',
    papers: [
      { text: 'A freelance or self-employment permit', art: 'pm' },
      { text: 'A bachelor degree or a specialised diploma', art: 'dg' },
      { text: 'Freelance income of AED 360,000 a year, last two years', art: 'in' },
      { text: 'Proof you can support yourself while you live here', art: 'bk' },
    ],
  },
  {
    name: 'Business partner',
    about: 'You invest in a UAE business',
    photo: 'company-plan',
    papers: [
      { text: 'Proof of your investment in a UAE business', art: 'iv' },
      { text: 'The licences and approvals for that business', art: 'lc' },
    ],
  },
];

// where each paper stands in the folder
const PLACES = { 2: [12, 52], 4: [2, 22, 42, 62] } as Record<number, number[]>;
const HEIGHTS = [16, 6, 18, 10];
const LEANS = [-7, -2, 3, 8];

const lowerFirst = (text: string) => text.charAt(0).toLowerCase() + text.slice(1);

export function PapersTool() {
  const [route, setRoute] = useState(1);
  const [ticked, setTicked] = useState<Set<string>>(new Set());

  // the three cards above link here and open their own route
  useEffect(() => {
    const open = (ev: MouseEvent) => {
      const link = (ev.target as Element).closest<HTMLElement>('[data-route]');
      if (link) setRoute(Number(link.dataset.route));
    };
    document.addEventListener('click', open);
    return () => document.removeEventListener('click', open);
  }, []);

  const { papers } = ROUTES[route];
  const key = (k: number) => `${route}-${k}`;
  const has = (k: number) => ticked.has(key(k));
  const flip = (k: number) => {
    const next = new Set(ticked);
    if (!next.delete(key(k))) next.add(key(k));
    setTicked(next);
  };
  const missing = papers.filter((_, k) => !has(k));
  const ready = missing.length === 0;
  const started = missing.length < papers.length;

  return (
    <section id="tool" className="section">
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words as="h2">Green Visa requirements</Words>
          <p>Choose how you work, then tick what you already have.</p>
        </div>
        <div className="papers-panel" data-reveal="1">
          <PaperArt />
          <Guilloche />
          <div className="pick-row" role="group" aria-label="How you work">
            {ROUTES.map(({ name, about, photo }, k) => (
              <button key={name} className="work-pick" type="button" aria-pressed={k === route} onClick={() => setRoute(k)}>
                <i>
                  <Img name={photo} alt="" sizes="160px" />
                </i>
                <span>
                  <b>{name}</b>
                  <small>{about}</small>
                </span>
              </button>
            ))}
          </div>
          <div className="papers-tool">
            <div className="paper-cards">
              {papers.map(({ text, art }, k) => (
                <label key={key(k)} className="paper-card" data-on={has(k) ? '1' : '0'}>
                  <input type="checkbox" checked={has(k)} onChange={() => flip(k)} />
                  <div className="paper-art" aria-hidden>
                    <svg viewBox="0 0 120 90">
                      <use href={`#paper-${art}`} />
                    </svg>
                  </div>
                  <span>{text}</span>
                </label>
              ))}
            </div>
            <div className="folder-side" aria-live="polite">
              <div className="folder" data-full={ready ? '1' : '0'}>
                <div className="folder-back" aria-hidden />
                {papers.map(({ art }, k) => (
                  <div
                    key={key(k)}
                    className="folder-paper"
                    aria-hidden
                    data-on={has(k) ? '1' : '0'}
                    style={css({
                      '--x': `${PLACES[papers.length][k]}%`,
                      '--y': `${HEIGHTS[k] + (ready ? 14 : 0)}px`,
                      '--r': `${LEANS[k]}deg`,
                    })}
                  >
                    <svg viewBox="0 0 120 90">
                      <use href={`#paper-${art}`} />
                    </svg>
                  </div>
                ))}
                <div className="folder-front">
                  <b>
                    {papers.length - missing.length}/{papers.length}
                  </b>
                  <span>in your file</span>
                  <ReadyStamp />
                </div>
              </div>
              <h3>{ready ? 'You look ready' : started ? 'Good start' : 'Tick what you have'}</h3>
              <p>
                {ready
                  ? 'Send us your papers and we check them before you apply.'
                  : started && missing.length === 1
                    ? `One thing left: ${lowerFirst(missing[0].text)}.`
                    : 'Missing something? Ask us. There may be another way in.'}
              </p>
              <a className="btn btn-white" href="#start" style={{ marginTop: '0.375rem', background: '#fff' }}>
                Check my papers
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
