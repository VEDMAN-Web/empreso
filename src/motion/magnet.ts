import { calm } from './ticker';

const NEXT = ['ArrowDown', 'PageDown', ' '];
const BACK = ['ArrowUp', 'PageUp'];

/**
 * Magnetic scrolling: one small scroll, swipe or key press carries the page to the next
 * section, or to the next stop inside the flight and the passport.
 */
export function magnet(root: HTMLElement) {
  if (calm()) return () => {};
  const events = new AbortController();
  const { signal } = events;
  let raf = 0;
  let share = 1;
  let lastWheel = 0;
  let lastSize = 0;
  let goal = 0;

  function restingPoints() {
    const vh = innerHeight;
    const points = [0, document.documentElement.scrollHeight - vh];
    const add = (el: Element) => {
      const top = el.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(el).scrollMarginTop);
      points.push(top);
      return top;
    };
    root.querySelectorAll('.stop').forEach(add);
    root.querySelectorAll<HTMLElement>('main > section:not(.flight), footer').forEach((el) => {
      const top = add(el);
      // a section taller than the screen also stops on its last lines
      if (!el.querySelector('.stop') && el.offsetHeight > vh + 16) points.push(top + el.offsetHeight - vh + 40);
    });
    const end = points[1];
    return points
      .map((y) => Math.max(0, Math.min(end, Math.round(y))))
      .filter((y) => y === end || end - y > 60)
      .sort((a, b) => a - b);
  }

  function glide(to: number) {
    cancelAnimationFrame(raf);
    goal = to;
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

  /** One step on from `y`, where the page rested. A long swipe may already be further than that step. */
  function go(direction: 1 | -1, y = scrollY) {
    if (document.fullscreenElement) return;
    const points = restingPoints();
    // a stop a few lines away would feel stuck, so it is passed over
    const far = (p: number) => Math.abs(p - y) > (p === points[0] || p === points.at(-1) ? 6 : 64);
    const next = direction > 0 ? points.find((p) => p > y && far(p)) : points.findLast((p) => p < y && far(p));
    if (next === undefined) return;
    // never skip text: a long way is taken in steps
    const most = innerHeight * 0.85;
    const step = Math.abs(next - y) > innerHeight * 1.25 ? y + direction * most : next;
    glide(direction > 0 ? Math.min(next, Math.max(step, scrollY)) : Math.max(next, Math.min(step, scrollY)));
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

  // The page follows the finger, and glides on when it lets go.
  let finger: { x: number; y: number; from: number; moving: boolean; resume: boolean; late: [number, number] } | null = null;
  const typing = () => document.activeElement?.matches('input, textarea, select');
  addEventListener(
    'touchstart',
    (ev) => {
      const touch = ev.touches[0];
      if (ev.touches.length > 1 || typing()) return void (finger = null);
      cancelAnimationFrame(raf);
      finger = { x: touch.clientX, y: touch.clientY, from: scrollY, moving: false, resume: share < 1, late: [ev.timeStamp, touch.clientY] };
      share = 1;
    },
    { signal, passive: true },
  );
  addEventListener(
    'touchmove',
    (ev) => {
      if (!finger || ev.touches.length > 1) return;
      const { clientX, clientY } = ev.touches[0];
      const dy = finger.y - clientY;
      if (!finger.moving) {
        const dx = Math.abs(finger.x - clientX);
        if (Math.max(dx, Math.abs(dy)) < 5) return;
        // sideways belongs to the rows of cards
        if (dx > Math.abs(dy)) return void (finger = null);
        finger.moving = true;
      }
      if (ev.cancelable) ev.preventDefault();
      if (ev.timeStamp - finger.late[0] > 60) finger.late = [ev.timeStamp, clientY];
      scrollTo({ top: finger.from + dy, behavior: 'instant' });
    },
    { signal, passive: false },
  );
  const lift = (ev: TouchEvent) => {
    const f = finger;
    finger = null;
    if (!f) return;
    if (!f.moving) {
      if (f.resume && !(ev.target as Element).closest('a, button, label')) glide(goal);
      return;
    }
    const moved = f.y - ev.changedTouches[0].clientY;
    const flick = f.late[1] - ev.changedTouches[0].clientY;
    // pulled back before letting go: return to where it was
    if (Math.abs(moved) < 12 || moved * flick < -400) glide(f.from);
    else go(moved > 0 ? 1 : -1, f.from);
  };
  addEventListener('touchend', lift, { signal });
  addEventListener('touchcancel', lift, { signal });

  // a click on a link takes over
  addEventListener(
    'pointerdown',
    (ev) => {
      if (ev.pointerType === 'touch') return;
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
