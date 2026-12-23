'use client';

import { useRef, useState } from 'react';
import { Tick } from '@/components/ui/Icons';
import { Words } from '@/components/ui/Words';
import { css } from '@/lib/css';

const KINDS = {
  spouse: { name: 'Husband or wife', colour: '#0A2B5E', child: false },
  son: { name: 'Son', colour: '#5A3A86', child: true },
  daughter: { name: 'Daughter', colour: '#14614A', child: true },
  parent: { name: 'Parent', colour: '#7A2436', child: false },
};
type Kind = keyof typeof KINDS;
type Person = { id: number; kind: Kind; age: number };

const MOST = 7;
const isChild = ({ kind }: Person) => KINDS[kind].child;

function status({ kind, age }: Person): { text: string; fine: boolean } {
  if (kind === 'parent') return { text: 'Extra rules apply. We check first', fine: false };
  if (kind === 'son' && age >= 25) return { text: 'Too old for this visa. Ask us for another way', fine: false };
  if (kind !== 'spouse' && age >= 18) return { text: 'Can come. Needs a medical test', fine: true };
  return { text: 'Can come with you', fine: true };
}

function papersFor(family: Person[]) {
  const n = family.length;
  const children = family.filter(isChild).length;
  const has = (kind: Kind) => family.some((person) => person.kind === kind);
  return [
    'Your Emirates ID and residence visa',
    'Your salary certificate or contract',
    'Your home rental contract',
    n === 1 && 'Their passport and a recent photo',
    n === 1 && 'Their health insurance',
    n > 1 && `${n} passports and ${n} recent photos`,
    n > 1 && 'Health insurance for each person',
    has('spouse') && 'Attested marriage certificate',
    children === 1 && 'Attested birth certificate',
    children > 1 && `${children} attested birth certificates`,
    has('parent') && 'Proof that you support your parent',
    family.some((person) => !isChild(person) || person.age >= 18) && 'Medical test in the UAE for everyone aged 18 or over',
  ].filter((paper) => typeof paper === 'string');
}

export function FamilyBuilder() {
  const nextId = useRef(4);
  const [family, setFamily] = useState<Person[]>([
    { id: 1, kind: 'spouse', age: 30 },
    { id: 2, kind: 'son', age: 8 },
    { id: 3, kind: 'daughter', age: 5 },
  ]);
  const n = family.length;
  const add = (kind: Kind) => setFamily([...family, { id: nextId.current++, kind, age: 10 }]);
  const drop = (id: number) => setFamily(family.filter((person) => person.id !== id));
  const grow = (id: number, by: number) =>
    setFamily(family.map((person) => (person.id === id ? { ...person, age: Math.max(0, Math.min(30, person.age + by)) } : person)));
  const canAdd = (Object.keys(KINDS) as Kind[]).filter((kind) => kind !== 'spouse' || !family.some((person) => person.kind === 'spouse'));

  return (
    <section id="tool" className="section">
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>Who is coming with you?</Words>
          <p>Add each person and get one list of papers for the whole family.</p>
        </div>
        <div className="tool-box tint-panel" data-reveal="1">
          <div className="family-builder">
            <div className="family-people">
              <ul className="people-list">
                {family.map((person) => {
                  const { name, colour } = KINDS[person.kind];
                  const { text, fine } = status(person);
                  return (
                    <li key={person.id} className="tool-card frost fade-up">
                      <span className="person-icon" style={css({ '--pc': colour })} aria-hidden>
                        <svg
                          width="1.625rem"
                          height="1.625rem"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                        >
                          <circle cx="12" cy="8" r="4" />
                          <path d="M4.5 20.5c.8-4.2 3.7-6.3 7.5-6.3s6.7 2.1 7.5 6.3" />
                        </svg>
                      </span>
                      <span>
                        <b>{name}</b>
                        <span className="person-status" style={css({ '--mc': fine ? '#0F6B4A' : '#A3260B' })}>
                          {text}
                        </span>
                      </span>
                      <span className="person-controls">
                        {isChild(person) && (
                          <>
                            <button type="button" aria-label="One year younger" onClick={() => grow(person.id, -1)}>
                              −
                            </button>
                            <output>{person.age === 1 ? '1 year' : `${person.age} years`}</output>
                            <button type="button" aria-label="One year older" onClick={() => grow(person.id, 1)}>
                              +
                            </button>
                          </>
                        )}
                        <button type="button" aria-label={`Remove ${name.toLowerCase()}`} onClick={() => drop(person.id)}>
                          <svg
                            width="1.0625rem"
                            height="1.0625rem"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="#A3260B"
                            strokeWidth="3"
                            strokeLinecap="round"
                            aria-hidden
                          >
                            <path d="M6 6l12 12M18 6L6 18" />
                          </svg>
                        </button>
                      </span>
                    </li>
                  );
                })}
              </ul>
              <div className="add-person" role="group" aria-label="Add a person">
                <b>{n < MOST ? 'Add someone else' : 'For a bigger family, message us'}</b>
                {n < MOST &&
                  canAdd.map((kind) => (
                    <button key={kind} type="button" onClick={() => add(kind)}>
                      <svg
                        width="1.0625rem"
                        height="1.0625rem"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3.6"
                        strokeLinecap="round"
                        aria-hidden
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                      {KINDS[kind].name}
                    </button>
                  ))}
              </div>
            </div>
            <div className="tool-card frost family-papers" aria-live="polite">
              <h3>{n ? `Your papers for ${n} ${n === 1 ? 'person' : 'people'}` : 'Add someone to see the papers'}</h3>
              <ul className="check-list">
                {papersFor(family).map((paper) => (
                  <li key={paper} className="fade-up">
                    <Tick />
                    <span>{paper}</span>
                  </li>
                ))}
              </ul>
              <a className="btn btn-navy" href="#start" style={{ marginTop: '1.25rem', width: '100%' }}>
                Send this to an advisor
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
