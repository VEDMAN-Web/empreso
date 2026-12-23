import { calm } from './ticker';

const NEXT = ['ArrowDown', 'PageDown', ' '];
const BACK = ['ArrowUp', 'PageUp'];

/**
 * Magnetic scrolling for mouse, trackpad and keyboard: one small scroll carries the page
 * to the next section, or to the next stop inside the flight and the passport.
 * Touch screens get the same from CSS scroll snapping, see base.css.
 */
export function magnet(root: HTMLElement) {
  if (calm() || matchMedia('(pointer: coarse)').matches) return () => {};
  const events = new AbortController();
  const { signal } = events;
  let raf = 0;
  let share = 1;
  let lastWheel = 0;
  let lastSize = 0;

  function restingPoints() {
    const vh = innerHeight;
    const points = [0, document.documentElement.scrollHeight - vh];
    const add = (el: Element) => {
      const top = el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el).scrollMarginTop);
      points.push(top);
      return top;
    };
    root.querySelectorAll('.stop').forEach(add);
    root.querySelectorAll<HTMLElement>('main > section:not(.flight, .film), footer').forEach((el) => {
      const top = add(el);
      // a section taller than the screen also stops on its last lines
      if (!el.querySelector('.stop') && el.offsetHeight > vh * 1.1) points.push(top + el.offsetHeight - vh + 40);
    });
    return points.map((y) => Math.max(0, Math.min(points[1], Math.round(y)))).sort((a, b) => a - b);
  }

  function glide(to: number) {
    cancelAnimationFrame(raf);
    const start = scrollY;
    const begin = performance.now();
    const time = 520 + Math.min(280, Math.abs(to - start) * 0.35);
    share = 0;
    const step = (now: number) => {
      share = Math.min(1, Math.max(0, (now - begin) / time));
      const eased = 1 - Math.pow(1 - share, 4);
      scrollTo({ top: start + (to - start) * eased, behavior: 'instant' });
      if (share < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  }

  function go(direction: 1 | -1) {
    const y = scrollY;
    const points = restingPoints();
    const next = direction > 0 ? points.find((p) => p > y + 6) : points.findLast((p) => p < y - 6);
    if (next === undefined) return;
    // never skip text: a long way is taken in steps
    const most = innerHeight * 0.85;
    glide(Math.abs(next - y) > innerHeight * 1.25 ? y + direction * most : next);
  }

  addEventListener(
    'wheel',
    (ev) => {
      if (ev.ctrlKey || Math.abs(ev.deltaX) > Math.abs(ev.deltaY) || !ev.deltaY) return;
      ev.preventDefault();
      const size = Math.abs(ev.deltaY);
      // a trackpad keeps sending ever smaller steps after the fingers left: that is not a new scroll
      const fresh = ev.timeStamp - lastWheel > 140 || size > lastSize * 1.4;
      lastWheel = ev.timeStamp;
      lastSize = size;
      if (share < 0.75 || (share < 1 && !fresh) || (!fresh && size < 90)) return;
      go(ev.deltaY > 0 ? 1 : -1);
    },
    { passive: false, signal },
  );
  addEventListener(
    'keydown',
    (ev) => {
      if (ev.ctrlKey || ev.metaKey || ev.altKey || (ev.target as Element).closest('input, textarea, select, button, a, summary')) return;
      const direction = NEXT.includes(ev.key) && !ev.shiftKey ? 1 : BACK.includes(ev.key) || ev.key === ' ' ? -1 : 0;
      if (!direction) return;
      ev.preventDefault();
      if (share >= 0.75) go(direction);
    },
    { signal },
  );
  // a click on a link takes over
  addEventListener(
    'pointerdown',
    () => {
      cancelAnimationFrame(raf);
      share = 1;
    },
    { signal, passive: true },
  );
  return () => {
    events.abort();
    cancelAnimationFrame(raf);
  };
}
