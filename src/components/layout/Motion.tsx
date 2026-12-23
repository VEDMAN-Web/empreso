'use client';

import { useEffect } from 'react';
import { setGoal } from '@/lib/goal';
import { justify } from '@/motion/justify';
import { parallax, restOffscreen } from '@/motion/offscreen';
import { magnet } from '@/motion/magnet';
import { pointer } from '@/motion/pointer';
import { reveal } from '@/motion/reveal';

/** Starts the effects that every page shares, and cleans them up when you leave the page. */
export function Motion({ tilted = false }: { tilted?: boolean }) {
  useEffect(() => {
    const root = document.querySelector<HTMLElement>('.site')!;
    const stops = [reveal(root, tilted), justify(root), pointer(root), parallax(root), restOffscreen(root), magnet(root)];
    // links such as "See its papers" also pick that visa for the passport and the form
    const pick = (ev: MouseEvent) => {
      const link = (ev.target as Element).closest<HTMLElement>('[data-goal]');
      if (link) setGoal(Number(link.dataset.goal));
    };
    root.addEventListener('click', pick);
    return () => {
      stops.forEach((stop) => stop());
      root.removeEventListener('click', pick);
      setGoal(null);
    };
  }, [tilted]);
  return null;
}
