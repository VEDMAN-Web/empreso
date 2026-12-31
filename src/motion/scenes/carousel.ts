// The visa row: swipes by itself, loops for ever, and can be dragged.
import { calm, clamp, onFrame, part, parts, smooth, rem } from '../ticker';

const HOLD = 4200;

export default function carousel(box: HTMLElement) {
  const still = calm();
  const track = part(box, '.visa-track');
  const cards = parts(box, '.visa-card');
  const dots = parts(box, '.visa-dot');
  const n = cards.length;
  const events = new AbortController();
  const on = <K extends keyof HTMLElementEventMap>(el: HTMLElement, name: K, run: (ev: HTMLElementEventMap[K]) => void, capture = false) =>
    el.addEventListener(name, run, { signal: events.signal, capture });

  let at = 0;
  let goal = 0;
  let speed = 0;
  let clock = 0;
  let step = 400;
  let current = -1;
  let drawn = '';
  let over = -1;
  let keys = false;
  let skipClick = false;
  let drag: { x: number; y: number; at: number; dx: number; on: boolean } | null = null;

  const measure = () => {
    const vw = innerWidth;
    step = cards[0].offsetWidth + (vw > 1080 ? 2.25 : vw > 820 ? 1.5 : 1) * rem();
  };
  const resized = new ResizeObserver(measure);
  resized.observe(cards[0]);
  measure();

  const cardOf = (ev: Event) => cards.indexOf((ev.target as Element).closest?.('.visa-card') as HTMLElement);
  const swipe = (by: number) => {
    goal = Math.round(goal) + by;
    clock = 0;
  };
  const swipeTo = (k: number) => swipe(((((k - Math.round(goal) + n / 2) % n) + n) % n) - n / 2);

  on(track, 'dragstart', (ev) => ev.preventDefault());
  on(track, 'pointerdown', (ev) => {
    skipClick = false;
    if (!ev.button) drag = { x: ev.clientX, y: ev.clientY, at, dx: 0, on: false };
  });
  on(track, 'pointermove', (ev) => {
    if (ev.pointerType === 'mouse') over = cardOf(ev);
    if (!drag) return;
    if (ev.pointerType === 'mouse' && !ev.buttons) return void (drag = null);
    drag.dx = ev.clientX - drag.x;
    // an up or down swipe scrolls the page, not the cards
    if (!drag.on && Math.abs(ev.clientY - drag.y) > Math.abs(drag.dx) + 4) return void (drag = null);
    if (!drag.on && Math.abs(drag.dx) > 7) {
      drag.on = skipClick = true;
      track.setPointerCapture(ev.pointerId);
    }
    if (drag.on) {
      at = goal = drag.at - drag.dx / step;
      speed = clock = 0;
    }
  });
  const drop = () => {
    const d = drag;
    drag = null;
    if (!d?.on) return;
    goal = Math.round(d.at) - (Math.abs(d.dx) > 45 ? Math.sign(d.dx) * Math.max(1, Math.round(Math.abs(d.dx) / step)) : 0);
  };
  on(track, 'pointerup', drop);
  on(track, 'pointercancel', drop);
  on(track, 'pointerleave', () => {
    over = -1;
    if (drag && !drag.on) drag = null;
  });
  on(
    track,
    'click',
    (ev) => {
      if (skipClick) {
        skipClick = false;
        ev.preventDefault();
        ev.stopPropagation();
        return;
      }
      const k = cardOf(ev);
      if (k >= 0 && k !== current && !(ev.target as Element).closest('a')) swipeTo(k);
    },
    true,
  );
  on(track, 'focusin', (ev) => {
    if (!(ev.target as Element).matches(':focus-visible')) return;
    keys = true;
    const k = cardOf(ev);
    if (k >= 0) swipeTo(k);
  });
  on(track, 'focusout', () => void (keys = false));
  parts(box, '.visa-arrow').forEach((button) => on(button, 'click', () => swipe(button.classList.contains('prev') ? -1 : 1)));
  dots.forEach((dot, k) => on(dot, 'click', () => swipeTo(k)));

  // a link such as #golden-visa opens the row on that visa
  const byHash = () => {
    const k = cards.findIndex((card) => `#${card.id}` === location.hash);
    if (k >= 0) swipeTo(k);
  };
  byHash();
  addEventListener('hashchange', byHash, { signal: events.signal });

  const stop = onFrame(box, (_, delta) => {
    const ms = clamp(delta, 0, 50);
    const s = ms / 1000;
    if (!still && !drag && !keys && over !== current) {
      clock += ms;
      if (clock >= HOLD) swipe(1);
    }
    if (still) at = goal;
    else if (!drag?.on) {
      speed += ((goal - at) * 42 - speed * 13) * s;
      at += speed * s;
      if (Math.abs(goal - at) < 0.0005 && Math.abs(speed) < 0.005) {
        at = goal;
        speed = 0;
      }
    }
    // the cards are touched only while they move
    const pose = `${at.toFixed(4)} ${step}`;
    if (pose === drawn) return;
    drawn = pose;
    const lean = clamp(speed * 5, -16, 16);
    cards.forEach((card, k) => {
      const d = ((((k - at + n / 2) % n) + n) % n) - n / 2;
      const away = Math.abs(d);
      const shown = (1 - 0.12 * smooth(away, 0, 1) - 0.38 * smooth(away, 1.2, 2)) * (1 - smooth(away, 2.02, 2.46));
      card.style.transform = `translate3d(${(d * step).toFixed(2)}px,0,0) perspective(1200px) rotateY(${(-lean).toFixed(2)}deg)`;
      card.style.opacity = shown.toFixed(3);
      card.style.pointerEvents = shown < 0.1 ? 'none' : '';
    });
    const now = ((Math.round(goal) % n) + n) % n;
    if (now !== current) {
      current = now;
      cards.forEach((card, k) => (card.dataset.on = k === now ? '1' : '0'));
      dots.forEach((dot, k) => dot.setAttribute('aria-current', String(k === now)));
    }
  });
  return () => {
    stop();
    resized.disconnect();
    events.abort();
  };
}
