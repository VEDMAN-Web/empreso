'use client';

import { createElement, useEffect, useRef, type HTMLAttributes } from 'react';

/** Each scene is its own small file. It is downloaded only when its section is about to appear. */
const scenes = {
  flight: () => import('@/motion/scenes/flight'),
  film: () => import('@/motion/scenes/film'),
  carousel: () => import('@/motion/scenes/carousel'),
  passport: () => import('@/motion/scenes/passport'),
  places: () => import('@/motion/scenes/places'),
  traffic: () => import('@/motion/scenes/traffic'),
  path: () => import('@/motion/scenes/path'),
  goldCard: () => import('@/motion/scenes/gold-card'),
  boardingPass: () => import('@/motion/scenes/boarding-pass'),
};

type Props = HTMLAttributes<HTMLElement> & {
  name: keyof typeof scenes;
  as?: 'section' | 'div';
  [data: `data-${string}`]: string | undefined;
};

export function Scene({ name, as = 'section', ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let stop: (() => void) | undefined;
    let left = false;
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        near.disconnect();
        scenes[name]().then((scene) => {
          if (!left) stop = scene.default(el);
        });
      },
      { rootMargin: '700px 0px' },
    );
    near.observe(el);
    return () => {
      left = true;
      near.disconnect();
      stop?.();
    };
  }, [name]);
  return createElement(as, { ref, ...rest });
}
