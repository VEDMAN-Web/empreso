// A passport that opens, gets stamped and turns its pages as you scroll.
import { calm, clamp, mouse, onFrame, part, parts, smooth } from '../ticker';

// four pages, one for each third of the scroll
const STAMP_AT = [-1, 0.2, 0.53, 0.87];
const STEP_END = [0.2, 0.53, 0.87, 1.01];

export default function passport(section: HTMLElement) {
  const still = calm();
  const pin = section.firstElementChild as HTMLElement;
  const book = part(section, '.passport-book');
  const leaves = parts(section, '[data-leaf]').sort((a, b) => Number(a.dataset.leaf) - Number(b.dataset.leaf));
  const pages = parts(section, '[data-page]');
  const steps = parts(section, '[data-step]');
  let q = 0;
  let current = -1;
  let jolt = 0;
  let stickyTop = 0;
  let count = 0;
  const timers: number[] = [];

  const stop = onFrame(section, (time) => {
    const box = section.getBoundingClientRect();
    if (count++ % 60 === 0) stickyTop = parseFloat(getComputedStyle(pin).top) || 0;
    const raw = clamp(-(box.top - stickyTop) / Math.max(1, box.height - pin.clientHeight));
    q = still ? 0 : q + (raw - q) * 0.2;
    // the cover opens while the section arrives
    const open = still ? 1 : smooth(innerHeight - box.top, innerHeight * 0.45, innerHeight * 0.95);
    const turned = [open, smooth(q, 0.08, 0.26), smooth(q, 0.41, 0.59), smooth(q, 0.74, 0.92)];
    leaves.forEach((leaf, k) => {
      const t = turned[k];
      const lift = Math.sin(t * Math.PI);
      leaf.style.transform = `translateZ(${((1 - t) * (4 - k) * 1.4 + t * (k + 1) * 1.4 + lift * 6).toFixed(2)}px) rotateY(${(-180 * t).toFixed(2)}deg) skewY(${(-lift * 3.5).toFixed(2)}deg)`;
    });
    const shut = 1 - open;
    const float = still ? 0 : Math.sin(time / 1500) * 5;
    jolt *= 0.86;
    book.style.transform = `translate3d(${(section.clientWidth < 820 ? 1 : shut) * -25}%,${(float + shut * 30).toFixed(2)}px,0) rotateX(${(24 - open * 15 - mouse.y * 12 + jolt).toFixed(2)}deg) rotateY(${(shut * -26 + mouse.x * 16).toFixed(2)}deg) rotateZ(${(shut * 7).toFixed(2)}deg) scale(${(0.94 + open * 0.06).toFixed(4)})`;

    const now = q < STAMP_AT[1] ? 0 : q < STAMP_AT[2] ? 1 : q < STAMP_AT[3] ? 2 : 3;
    if (now !== current) {
      current = now;
      steps.forEach((el, k) => (el.dataset.on = k === now ? '1' : '0'));
    }
    steps.forEach((el, k) => {
      const from = k ? STAMP_AT[k] : 0;
      el.style.setProperty('--f', k < now ? '1' : k > now ? '0' : clamp((q + 0.02 - from) / (STEP_END[k] - from), 0.06).toFixed(3));
    });
    pages.forEach((el) => {
      const on = open > 0.6 && q > STAMP_AT[Number(el.dataset.page)] ? '1' : '0';
      if (el.dataset.on === on) return;
      el.dataset.on = on;
      // the book jumps a little when the stamp lands
      if (on === '1' && !still) timers.push(window.setTimeout(() => (jolt = 5), 1480));
    });
  });
  return () => {
    stop();
    timers.forEach(clearTimeout);
  };
}
