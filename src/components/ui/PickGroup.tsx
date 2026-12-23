'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { ArrowRight } from './Icons';

type Props = {
  options: readonly string[];
  picked: number;
  onPick: (k: number) => void;
  label?: string;
  className?: string;
  /** Large rows with an arrow, or plain compact buttons. */
  look: 'rows' | 'compact';
};

/** A set of buttons with a dark pill that glides to whichever one is picked. */
export function PickGroup({ options, picked, onPick, label, className, look }: Props) {
  const box = useRef<HTMLDivElement>(null);
  const pill = useRef<HTMLElement>(null);
  useEffect(() => {
    const group = box.current!;
    const move = () => {
      if (!pill.current) return;
      const button = group.querySelectorAll('button')[picked];
      const { offsetLeft: x, offsetTop: y, offsetWidth: w, offsetHeight: h } = button;
      Object.assign(pill.current.style, { width: `${w}px`, height: `${h}px`, transform: `translate(${x}px, ${y}px)` });
      // the first placement is instant; from then on the pill glides
      requestAnimationFrame(() => (group.dataset.ready = '1'));
    };
    const resized = new ResizeObserver(move);
    resized.observe(group);
    return () => resized.disconnect();
  }, [picked]);

  const inside = (text: string): ReactNode =>
    look === 'rows' ? (
      <>
        <span>{text}</span>
        <ArrowRight size={17} />
      </>
    ) : (
      text
    );
  return (
    <div className={className} role={label ? 'group' : undefined} aria-label={label} data-pill="1" ref={box}>
      <i className="slide-pill" ref={pill} aria-hidden />
      {options.map((text, k) => (
        <button
          key={text}
          className={look === 'rows' ? 'pick-btn' : undefined}
          type="button"
          aria-pressed={k === picked}
          onClick={() => onPick(k)}
        >
          {inside(text)}
        </button>
      ))}
    </div>
  );
}
