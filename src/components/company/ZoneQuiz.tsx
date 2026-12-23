'use client';

import { useState } from 'react';
import { PickGroup } from '@/components/ui/PickGroup';
import { Words } from '@/components/ui/Words';
import { css } from '@/lib/css';

// Each answer pulls towards the mainland (below zero) or a free zone (above zero).
const QUESTIONS = [
  { ask: 'Where are your customers?', options: ['In the UAE', 'Mostly abroad', 'Both'], pull: [-2, 2, 0] },
  { ask: 'Do you want government contracts?', options: ['Yes', 'No'], pull: [-2, 0.5] },
  { ask: 'Do you need a shop or a public office?', options: ['Yes', 'No'], pull: [-1.5, 0.5] },
];

const ANSWERS = {
  mainland: {
    title: 'Mainland looks right',
    text: 'You want to sell or open to the public inside the UAE. A mainland licence lets you do that directly.',
  },
  free: {
    title: 'Free zone looks right',
    text: 'Your customers are mostly abroad. A free zone is simpler, and some zones let you start with a shared desk.',
  },
  both: { title: 'Both can work', text: 'It depends on your exact activity and costs. Tell us the plan and we compare both for you.' },
};

export function ZoneQuiz() {
  const [picks, setPicks] = useState([2, 1, 1]);
  const score = QUESTIONS.reduce((sum, { pull }, i) => sum + pull[picks[i]], 0);
  const answer = ANSWERS[score < -0.4 ? 'mainland' : score > 1.4 ? 'free' : 'both'];
  const pointer = Math.max(8, Math.min(92, 50 + score * 14));
  return (
    <section id="tool" className="section">
      <div className="wrap">
        <div className="section-title" data-reveal="1">
          <Words>Mainland or free zone?</Words>
          <p>Answer three questions and watch the pointer move.</p>
        </div>
        <div className="tool-box tint-panel" data-reveal="1">
          <div className="zone-quiz">
            <div className="tool-card frost quiz-form">
              {QUESTIONS.map(({ ask, options }, i) => (
                <fieldset key={ask}>
                  <legend>{ask}</legend>
                  <PickGroup
                    look="compact"
                    className="quiz-options"
                    options={options}
                    picked={picks[i]}
                    onPick={(k) => setPicks(picks.map((old, j) => (j === i ? k : old)))}
                  />
                </fieldset>
              ))}
            </div>
            <div className="tool-card frost quiz-answer" aria-live="polite">
              <div className="balance" style={css({ '--b': `${pointer}%` })} aria-hidden>
                <span style={{ left: 0 }}>Mainland</span>
                <span style={{ right: 0 }}>Free zone</span>
                <i>
                  <svg
                    width="1.25rem"
                    height="1.25rem"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#0A2B5E"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 7l-5 5 5 5M16 7l5 5-5 5" />
                  </svg>
                </i>
              </div>
              <h3 style={{ fontSize: '1.625rem', letterSpacing: '-.035em' }}>{answer.title}</h3>
              <p style={{ margin: '0.5rem 0 1.125rem', fontSize: '1.0625rem', color: '#454B6B' }}>{answer.text}</p>
              <a className="btn btn-navy" href="#start">
                Plan my company
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
