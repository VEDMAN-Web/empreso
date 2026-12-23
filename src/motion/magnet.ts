import { calm, isPhone } from './ticker';

/** How long the scroll must be still before the page moves on by itself. */
const PAUSE = 130;
const KEYS = ['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', ' '];

/**
 * Magnetic scrolling: once you pass half way to the next section, the page glides there.
 * It follows your direction and never pulls you back. Any new touch of the wheel stops it.
 * On phones it works inside the flight and the passport only, so that reading is not disturbed.
 */
export function magnet(root: HTMLElement) {
  if (calm()) return () => {};
  const events = new AbortController();
  const on = <K extends keyof WindowEventMap>(name: K, run: (ev: WindowEventMap[K]) => void) =>
    addEventListener(name, run, { passive: true, signal: events.signal });
  let timer = 0;
  let raf = 0;
  let from = scrollY;
  let byHand = false;
  let touching = false;

  function restingPoints() {
    const vh = innerHeight;
    const points: number[] = [];
    const add = (el: Element, height = 0) => {
      const top = el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el).scrollMarginTop);
      points.push(top);
      // a section taller than the screen also rests on its last lines
      if (height > vh * 1.15) points.push(top + height - vh);
    };
    root.querySelectorAll('.stop').forEach((el) => add(el));
    if (!isPhone())
      root
        .querySelectorAll<HTMLElement>('main > section:not(.facts-band), footer')
        .forEach((el) => add(el, el.querySelector('.stop') ? 0 : el.offsetHeight));
    points.push(0);
    const end = document.documentElement.scrollHeight - vh;
    return points.map((y) => Math.max(0, Math.min(end, Math.round(y)))).sort((a, b) => a - b);
  }

  function glide(to: number) {
    const start = scrollY;
    const begin = performance.now();
    const time = 420 + Math.min(480, Math.abs(to - start) * 0.9);
    const step = (now: number) => {
      const k = Math.min(1, (now - begin) / time);
      scrollTo({ top: start + (to - start) * (1 - Math.pow(1 - k, 3)), behavior: 'instant' });
      raf = k < 1 ? requestAnimationFrame(step) : 0;
      if (!raf) from = scrollY;
    };
    raf = requestAnimationFrame(step);
  }

  function settle() {
    if (touching || raf) return;
    const y = scrollY;
    // a jump from a link is not a scroll by hand
    if (!byHand) return void (from = y);
    byHand = false;
    const down = y > from;
    const moved = Math.abs(y - from);
    from = y;
    if (moved < 8 || document.activeElement?.matches('input:not([type=checkbox])')) return;
    const points = restingPoints();
    const before = points.findLast((p) => p <= y + 2) ?? 0;
    const after = points.find((p) => p > y + 2) ?? before;
    const half = Math.min(after - before, innerHeight) / 2;
    const to = down ? after : before;
    if (Math.abs(to - y) > 4 && Math.abs(to - y) <= half) glide(to);
  }

  const hand = () => {
    byHand = true;
    cancelAnimationFrame(raf);
    raf = 0;
    clearTimeout(timer);
    timer = window.setTimeout(settle, PAUSE);
  };
  on('wheel', (ev) => !ev.ctrlKey && hand());
  on('keydown', (ev) => KEYS.includes(ev.key) && !(ev.target as Element).closest('input, button, a') && hand());
  on('touchstart', () => {
    touching = true;
    hand();
  });
  on('touchend', () => {
    touching = false;
    hand();
  });
  on('scroll', () => {
    if (raf) return;
    clearTimeout(timer);
    timer = window.setTimeout(settle, PAUSE);
  });
  return () => {
    events.abort();
    clearTimeout(timer);
    cancelAnimationFrame(raf);
  };
}
