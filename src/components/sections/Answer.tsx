import { Fragment, type ReactNode } from 'react';
import { Words } from '@/components/ui/Words';
import type { ServiceContent } from '@/content/types';

type Props = {
  content: ServiceContent['answer'];
  /** Replaces the four facts on the right. */ aside?: ReactNode;
  /** Shown below, full width. */ children?: ReactNode;
};

/** The question people search for, answered in one paragraph, with the official source next to it. */
export function Answer({ content, aside, children }: Props) {
  const { question, text, facts = [], sources, also = '' } = content;
  return (
    <section className="section" aria-label="Short answer">
      <div className="wrap answer-grid">
        <div data-reveal="1">
          <Words>{question}</Words>
          <p>{text}</p>
          <p className="answer-source">
            Checked on 24 December 2026 with{' '}
            {sources.map(({ name, href }, i) => (
              <Fragment key={href}>
                {i > 0 && ' and '}
                <a href={href}>{name}</a>
              </Fragment>
            ))}
            {also}. Rules change, so we check again before you apply.
          </p>
        </div>
        {aside ?? (
          <div className="quick-facts tint-panel" data-reveal="1" data-stagger="1" data-count="all">
            {facts.map(([figure, note]) => (
              <div key={note} className="frost">
                <b>{figure}</b>
                <span>{note}</span>
              </div>
            ))}
          </div>
        )}
      </div>
      {children}
    </section>
  );
}
