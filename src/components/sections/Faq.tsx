'use client';

import { useEffect, useState } from 'react';
import { Img } from '@/components/ui/Img';
import { ArrowRight } from '@/components/ui/Icons';
import { Words } from '@/components/ui/Words';
import type { Question } from '@/lib/site';

type Props = {
  title: string;
  questions: Question[];
  /** Plain lines on the homepage, glass cards on service pages. */ look: 'lines' | 'cards';
};

const Plus = ({ size, color, width }: { size: number; color: string; width: number }) => (
  <svg
    width={`${size / 16}rem`}
    height={`${size / 16}rem`}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth={width}
    strokeLinecap="round"
    aria-hidden
  >
    <path d="M12 4v16M4 12h16" />
  </svg>
);

export function Faq({ title, questions, look }: Props) {
  const [open, setOpen] = useState(0);
  const cards = look === 'cards';

  // a link to one question, for example from the footer, opens it
  useEffect(() => {
    const show = (hash: string) => {
      const k = questions.findIndex(({ id }) => `#${id}` === hash);
      if (k >= 0) setOpen(k);
    };
    show(location.hash);
    const click = (ev: MouseEvent) => show((ev.target as Element).closest('a')?.hash ?? '');
    document.addEventListener('click', click);
    return () => document.removeEventListener('click', click);
  }, [questions]);

  return (
    <section id="questions" className={cards ? 'section faq-section' : 'home-faq'}>
      <div className="wrap two-col faq-cols">
        <div className="faq-side" data-reveal="1">
          <Words>{title}</Words>
          <p className="section-lead">Yours not here? Send it with your plan and an advisor will answer it.</p>
          <div className="faq-photo">
            <Img
              name="advisor-meeting"
              sizes="(max-width: 820px) 120vw, 860px"
              alt="An advisor talking a client through the papers"
              data-parallax={cards ? '1' : undefined}
            />
            <a className="btn btn-white" href="#start">
              Ask your question
              <ArrowRight size={cards ? 16 : 17} color="#0A2B5E" />
            </a>
          </div>
        </div>
        <div className={cards ? 'faq-list' : 'faq-lines'} data-reveal="1" data-stagger={cards ? '1' : undefined}>
          {questions.map(({ id, q, a }, k) => {
            const shown = open === k;
            return (
              <div key={id} id={id} className={cards ? 'faq-item frost' : 'faq-line'}>
                <h3 className="faq-title">
                  <button
                    className="faq-btn"
                    type="button"
                    aria-expanded={shown}
                    aria-controls={`${id}-answer`}
                    onClick={() => setOpen(shown ? -1 : k)}
                  >
                    {q}
                    {cards ? (
                      <i className="faq-plus" aria-hidden>
                        <Plus size={17} color="currentColor" width={3} />
                      </i>
                    ) : (
                      <Plus size={20} color="#8F5F0F" width={2.6} />
                    )}
                  </button>
                </h3>
                <div className="faq-panel" id={`${id}-answer`} data-open={shown ? '1' : '0'}>
                  <div>
                    <p>{a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
