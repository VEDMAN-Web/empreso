'use client';

import { Img, type Photo } from '@/components/ui/Img';
import { useAutoTurn } from '@/components/ui/useAutoTurn';
import { css } from '@/lib/css';

const PANELS: { photo: Photo; alt: string; at: string; title: string; line: string }[] = [
  {
    photo: 'freelancer',
    alt: 'Freelancer with headphones smiling at his laptop',
    at: '50% 40%',
    title: 'Pick your clients',
    line: 'No employer has to sponsor you.',
  },
  {
    photo: 'professional',
    alt: 'Professional holding her laptop by an office window',
    at: '50% 30%',
    title: 'Change your job',
    line: 'Your visa is not tied to one employer.',
  },
  {
    photo: 'couple-with-son',
    alt: 'Couple in a park holding their young son',
    at: '50% 20%',
    title: 'Bring your family',
    line: 'Husband, wife and children can join you.',
  },
];

/** Three tall photos. One opens wide at a time. */
export function PhotoPanels() {
  const { box, now, auto, pick } = useAutoTurn(PANELS.length);
  return (
    <div className="hero-art photo-panels" data-auto={auto ? '1' : '0'} ref={box}>
      {PANELS.map(({ photo, alt, at, title, line }, k) => (
        <button
          key={title}
          className="photo-panel"
          type="button"
          style={css({ '--at': at, '--dl': `${0.35 + k * 0.12}s` })}
          aria-pressed={k === now}
          aria-label={`${title}. ${line}`}
          onClick={() => pick(k)}
        >
          <Img name={photo} alt={alt} priority={k === 0} sizes="(max-width: 820px) 80vw, 460px" />
          <span className="panel-side-title" aria-hidden>
            {title}
          </span>
          <span className="panel-caption glass" aria-hidden>
            <b>{title}</b>
            <span className="caption-line">{line}</span>
            <i />
          </span>
        </button>
      ))}
    </div>
  );
}
