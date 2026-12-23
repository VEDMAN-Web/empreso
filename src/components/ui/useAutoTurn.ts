import { useEffect, useRef, useState } from 'react';

/**
 * Shows items one after another until someone picks one.
 * The timing comes from the CSS progress bar: when its "hbar" animation ends, the next item opens.
 */
export function useAutoTurn(count: number) {
  const box = useRef<HTMLDivElement>(null);
  const [{ now, before, auto }, set] = useState({ now: 0, before: -1, auto: true });
  useEffect(() => {
    const el = box.current!;
    const next = (ev: AnimationEvent) => {
      if (ev.animationName !== 'hbar') return;
      set((s) => (s.auto ? { now: (s.now + 1) % count, before: s.now, auto: true } : s));
    };
    el.addEventListener('animationend', next);
    return () => el.removeEventListener('animationend', next);
  }, [count]);
  const pick = (k: number) => set((s) => ({ now: k, before: s.now === k ? s.before : s.now, auto: false }));
  return { box, now, before, auto, pick };
}
