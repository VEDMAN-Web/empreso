'use client';

import { useState } from 'react';
import { PickGroup } from '@/components/ui/PickGroup';
import { Words } from '@/components/ui/Words';
import { css } from '@/lib/css';

const VIEWS = ['Everyone', 'Your employer', 'You', 'Empreso'] as const;
type Who = 'Your employer' | 'You' | 'Both' | 'Empreso';

const COLOURS: Record<Who, [string, string]> = {
  'Your employer': ['#E3ECFF', '#174A99'],
  Both: ['#E3ECFF', '#174A99'],
  You: ['#FFEFD0', '#7A4F0A'],
  Empreso: ['#0A2B5E', '#FFFFFF'],
};

/** "ours" is what Empreso does in that step, when it helps. */
const JOBS: { who: Who; title: string; text: string; ours?: string }[] = [
  { who: 'Both', title: 'Offer and contract', text: 'They send the offer. You read and sign.', ours: 'We read the offer with you.' },
  { who: 'Your employer', title: 'Work permit', text: 'They apply to the labour ministry, MOHRE, and pay the fee.' },
  { who: 'Your employer', title: 'Entry permit', text: 'It lets you fly in. You have 60 days to use it.' },
  {
    who: 'You',
    title: 'Fly to Dubai',
    text: 'Bring your passport and your original papers.',
    ours: 'We tell you which originals to pack.',
  },
  {
    who: 'You',
    title: 'Medical and fingerprints',
    text: 'A medical test if you are 18 or over, then a photo and your fingerprints.',
    ours: 'We book the visits and tell you where to go.',
  },
  {
    who: 'Your employer',
    title: 'Visa and Emirates ID',
    text: 'The visa is issued and linked to your ID, within 60 days of landing.',
    ours: 'We follow it until the card is in your hand.',
  },
];

export function JobSteps() {
  const [view, setView] = useState(0);
  return (
    <section id="tool" className="section">
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>Dubai work visa process, step by step</Words>
          <p>Six steps from offer to ID. Tap a name to see only their part.</p>
        </div>
        <div className="tool-box tint-panel" data-reveal="1">
          <PickGroup look="rows" className="pick-row" label="Show steps for" options={VIEWS} picked={view} onPick={setView} />
          <ol className="job-list">
            {JOBS.map(({ who, title, text, ours }, k) => {
              const help = VIEWS[view] === 'Empreso' ? ours : undefined;
              const shown = view === 0 || VIEWS[view] === who || !!help || (who === 'Both' && view < 3);
              const label = help ? 'Empreso' : who;
              const [back, ink] = COLOURS[label];
              return (
                <li key={title} className="tool-card frost" data-dim={shown ? '0' : '1'}>
                  <div className="job-top">
                    <b>{k + 1}</b>
                    <span className="job-who" style={css({ '--wb': back, '--wc': ink })}>
                      {label}
                    </span>
                  </div>
                  <h3>{title}</h3>
                  <p>{help ?? text}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
