'use client';

import { useState } from 'react';
import { Tick } from '@/components/ui/Icons';
import { PickGroup } from '@/components/ui/PickGroup';
import { Words } from '@/components/ui/Words';
import { css } from '@/lib/css';

const TERM_DIFFERS = 'The federal authority, ICP, lists 10 years. The UAE portal still says 5. We confirm yours first.';

const ROUTES = [
  {
    pick: 'I own property',
    name: 'Property owner',
    about: 'You own a home, or several, in the UAE.',
    needs: ['Property worth AED 2 million or more in total', 'Proof that it is in your name', 'Passport, photo and health insurance'],
    note: TERM_DIFFERS,
    years: '5 or 10',
  },
  {
    pick: 'I want to invest',
    name: 'Investor',
    about: 'You put money into an approved fund or a company.',
    needs: [
      'At least AED 2 million invested',
      'Or a business that pays at least AED 250,000 a year in tax',
      'Letters that prove the investment',
    ],
    note: 'We check that the fund or company meets the official rules before you move any money.',
    years: '10',
  },
  {
    pick: 'I run a business',
    name: 'Founder',
    about: 'You started something new, or have a project with real value.',
    needs: [
      'Proof of a new or technical project',
      'Papers that show what the project is worth',
      'A letter from an approved business incubator or authority',
    ],
    note: TERM_DIFFERS,
    years: '5 or 10',
  },
  {
    pick: 'I am a specialist',
    name: 'Specialist or talent',
    about: 'Doctors, scientists, engineers, executives, athletes, artists and people with a PhD.',
    needs: [
      'An accredited degree or proof of your work',
      'A recommendation letter, if your field needs one',
      'Proof of experience, if your field needs it',
    ],
    note: 'Skilled professionals must earn AED 30,000 a month or more. Other fields differ.',
    years: '10',
  },
  {
    pick: 'I am a top student',
    name: 'Top student',
    about: 'You finished school or university with excellent results.',
    needs: ['Your certificates of excellence', 'A recommendation letter from your school or university'],
    note: 'ICP lists 10 years. The UAE portal shows 5 for school students.',
    years: '5 or 10',
  },
];

export function RouteTool() {
  const [picked, setPicked] = useState(0);
  const { name, about, needs, note, years } = ROUTES[picked];
  return (
    <section id="tool" className="section">
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>Golden Visa requirements by route</Words>
          <p>Pick the one that sounds like you and see what you must show.</p>
        </div>
        <div className="tool-box tint-panel" data-reveal="1">
          <div className="route-tool">
            <PickGroup
              look="rows"
              label="Golden Visa routes"
              options={ROUTES.map((route) => route.pick)}
              picked={picked}
              onPick={setPicked}
            />
            <div className="tool-card frost route-panel" aria-live="polite">
              <div className="fade-up" key={name}>
                <h3>{name}</h3>
                <p style={{ margin: '0.5rem 0 1.125rem', fontSize: '1.0625rem', color: '#454B6B' }}>{about}</p>
                <ul className="check-list">
                  {needs.map((need) => (
                    <li key={need}>
                      <Tick />
                      <span>{need}</span>
                    </li>
                  ))}
                </ul>
                <p
                  style={{
                    marginTop: '1.125rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid rgba(18,24,58,.12)',
                    fontSize: '1rem',
                    color: '#454B6B',
                  }}
                >
                  {note}
                </p>
              </div>
              <div className="years-ring fade-up" key={`${name} years`} style={css({ '--y': 10 })}>
                <span>
                  {years}
                  <small>years</small>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
