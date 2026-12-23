'use client';

import { Img, type Photo } from '@/components/ui/Img';
import { useAutoTurn } from '@/components/ui/useAutoTurn';
import { css } from '@/lib/css';

const STORY: { photo: Photo; alt: string; at: string; step: string; title: string; line: string }[] = [
  {
    photo: 'company-plan',
    alt: 'Advisor explaining a company plan to a client over coffee',
    at: '62% 40%',
    step: 'Plan',
    title: 'Plan your company',
    line: 'We compare mainland and free zone.',
  },
  {
    photo: 'company-signing',
    alt: 'Two business partners signing company papers',
    at: '50% 45%',
    step: 'Sign',
    title: 'Sign the papers',
    line: 'Name, activity and owner papers.',
  },
  {
    photo: 'company-handshake',
    alt: 'Handshake over signed company documents',
    at: '50% 40%',
    step: 'Approve',
    title: 'Get your licence',
    line: 'We follow the file until it is issued.',
  },
  {
    photo: 'company-team',
    alt: 'New company team smiling around a laptop',
    at: '42% 30%',
    step: 'Open',
    title: 'Open for business',
    line: 'Then add visas for you and your team.',
  },
];

/** Four photos tell the story from plan to open doors. */
export function CompanyStory() {
  const { box, now, before, auto, pick } = useAutoTurn(STORY.length);
  const layer = (k: number) => (k === now ? '1' : k === before ? '2' : '0');
  return (
    <div className="hero-art story" data-auto={auto ? '1' : '0'} ref={box}>
      <div className="story-stage">
        {STORY.map(({ photo, alt, at }, k) => (
          <Img
            key={photo}
            name={photo}
            alt={alt}
            data-on={layer(k)}
            style={css({ '--at': at })}
            priority={k === 0}
            sizes="(max-width: 820px) 100vw, 580px"
          />
        ))}
        <div className="story-captions glass">
          {STORY.map(({ title, line }, k) => (
            <div key={title} data-on={layer(k)}>
              <em>{k + 1}</em>
              <span>
                <b>{title}</b>
                <span className="caption-line">{line}</span>
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className="story-steps" role="group" aria-label="From plan to open doors">
        {STORY.map(({ photo, at, step }, k) => (
          <button
            key={step}
            type="button"
            style={css({ '--dl': `${(0.55 + k * 0.1).toFixed(2)}s` })}
            data-z={k === now ? '1' : k < now ? '3' : '0'}
            aria-pressed={k === now}
            onClick={() => pick(k)}
          >
            <span className="story-thumb">
              <Img name={photo} alt="" style={css({ '--at': at })} sizes="160px" />
            </span>
            <b>{step}</b>
            <i />
          </button>
        ))}
      </div>
    </div>
  );
}
