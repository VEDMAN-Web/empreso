'use client';

import { useState } from 'react';
import { ArrowRight } from '@/components/ui/Icons';
import { Words } from '@/components/ui/Words';

const ZONES = {
  mainland: {
    name: 'Mainland',
    best: 'Best if you want to sell anywhere in the UAE.',
    own: 'Full foreign ownership is open for most activities. We check yours first.',
    reach: [
      { to: 'Customers in the UAE', how: 'Direct', open: true },
      { to: 'Government contracts', how: 'Open to you', open: true },
      { to: 'Customers abroad', how: 'Direct', open: true },
    ],
  },
  free: {
    name: 'Free zone',
    best: 'Best if your customers are mostly outside the UAE.',
    own: 'You own 100% of the company and trade inside the zone and abroad.',
    reach: [
      { to: 'Customers in the UAE', how: 'Through a distributor', open: false },
      { to: 'Government contracts', how: 'Usually not', open: false },
      { to: 'Customers abroad', how: 'Direct', open: true },
    ],
  },
};
const ROWS = [
  { top: '0%', line: 'M0 148C50 148 50 39 100 39', colour: '#1C5BB8' },
  { top: '36.8%', line: 'M0 148C50 148 50 148 100 148', colour: '#1C5BB8' },
  { top: '73.6%', line: 'M0 148C50 148 50 257 100 257', colour: '#A66F14' },
];

/** Switch between the two kinds of company and see who each one can sell to. */
export function ZoneSwitch() {
  const [free, setFree] = useState(false);
  const zone = free ? ZONES.free : ZONES.mainland;
  return (
    <section id="company">
      <div className="wrap">
        <div className="section-head" data-reveal="1">
          <Words>Mainland or free zone?</Words>
          <p className="section-lead">Where you register decides who you can sell to. Switch between the two and see what changes.</p>
        </div>
        <div className="zone" data-reveal="1">
          <div className="glass zone-choice">
            <div className="zone-switch" role="group" aria-label="Company type">
              <i aria-hidden style={{ transform: free ? 'translateX(100%)' : 'none' }} />
              {[false, true].map((isFree) => (
                <button key={String(isFree)} type="button" aria-pressed={free === isFree} onClick={() => setFree(isFree)}>
                  {isFree ? 'Free zone' : 'Mainland'}
                </button>
              ))}
            </div>
            <p className="zone-best">{zone.best}</p>
            <p className="zone-own">{zone.own}</p>
            <a className="btn btn-navy" data-magnet="1" data-goal="3" href="#start">
              Plan my company
              <span className="btn-arrow" aria-hidden>
                <ArrowRight size={14} color="#3A2503" />
              </span>
            </a>
          </div>
          <div className="zone-map">
            <svg className="zone-lines" aria-hidden viewBox="0 0 100 296" preserveAspectRatio="none" fill="none">
              {zone.reach.map(({ open, to }, k) => (
                <g key={to}>
                  <path
                    d={ROWS[k].line}
                    stroke={open ? ROWS[k].colour : '#9298B5'}
                    strokeWidth="2.5"
                    strokeDasharray={open ? '9 3' : '3 9'}
                    vectorEffect="non-scaling-stroke"
                  />
                  <path
                    d={ROWS[k].line}
                    stroke={open ? '#FFD982' : 'transparent'}
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="1 209"
                    vectorEffect="non-scaling-stroke"
                  />
                </g>
              ))}
            </svg>
            <div className="glass zone-company">
              <svg aria-hidden viewBox="0 0 150 140" fill="none">
                <ellipse cx="75" cy="122" rx="60" ry="11" fill="#0A2B5E" fillOpacity=".1"></ellipse>
                <path d="M28 122V66h28v56z" fill="#1C4A93"></path>
                <path d="M94 122V50h28v72z" fill="#1C4A93"></path>
                <path d="M50 122V26l25-14 25 14v96z" fill="#0A2B5E"></path>
                <path
                  d="M61 40h8M81 40h8M61 56h8M81 56h8M61 72h8M81 72h8M61 88h8M81 88h8M36 80h8M36 96h8M106 64h8M106 80h8M106 96h8"
                  stroke="#F6DC92"
                  strokeWidth="7"
                ></path>
                <path d="M66 122v-20h18v20z" fill="#D49C34"></path>
                <ellipse
                  cx="75"
                  cy="122"
                  rx="70"
                  ry="15"
                  stroke="#A66F14"
                  strokeWidth="2.5"
                  strokeDasharray="7 5"
                  style={{ opacity: free ? 1 : 0, transition: 'opacity .4s' }}
                ></ellipse>
              </svg>
              <b>Your company</b>
              <span>{zone.name}</span>
            </div>
            {zone.reach.map(({ to, how, open }, k) => {
              const colour = open ? '#0F7A54' : '#8A3E12';
              return (
                <div key={to} className="paper-chip zone-reach" style={{ top: ROWS[k].top }}>
                  <div>
                    <b>{to}</b>
                    <span style={{ color: colour }}>{how}</span>
                  </div>
                  <span className="desktop-only zone-mark" aria-hidden style={{ background: colour }}>
                    <svg
                      width="1rem"
                      height="1rem"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#fff"
                      strokeWidth="3.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d={open ? 'M4 12.5l5.5 5.5L20 7' : 'M5 12h14'} />
                    </svg>
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
