import { calm } from './ticker';

/** Counts the numbers inside an element up to what is written there. */
function countUp(el: Element, delay = 0) {
  const text = document.createTreeWalker(el, NodeFilter.SHOW_TEXT).nextNode() as Text | null;
  if (!text || !/\d/.test(text.data)) return;
  const end = text.data;
  const start = performance.now() + delay;
  const at = (share: number) =>
    end.replace(/\d[\d,]*/g, (number) => {
      const goal = Number(number.replace(/,/g, ''));
      // a zero counts down to itself, so that it moves too
      const now = Math.round(goal ? goal * share : 40 * (1 - share));
      return number.includes(',') ? now.toLocaleString('en-US') : String(now);
    });
  const step = (time: number) => {
    const p = Math.max(0, Math.min(1, (time - start) / 1200));
    text.data = p >= 1 ? end : at(1 - Math.pow(1 - p, 4));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

const EASE = 'cubic-bezier(.2,.85,.2,1)';

/** Sections, headings and numbers come alive once, as they scroll into view. */
export function reveal(root: HTMLElement, tilted: boolean) {
  if (calm()) return () => {};
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-reveal], [data-words="1"], [data-count]'));
  const below = items.filter((el) => el.getBoundingClientRect().top > innerHeight * 0.96);
  below.forEach((el) => {
    if (el.dataset.words) el.dataset.words = '0';
    if (el.dataset.in) el.dataset.in = '0';
  });
  const from = tilted
    ? { opacity: 0, transform: 'perspective(1100px) translateY(90px) rotateX(-24deg) scale(.94)' }
    : { opacity: 0, transform: 'translateY(56px)' };
  const to = { opacity: 1, transform: tilted ? 'perspective(1100px)' : 'none' };
  const watch = new IntersectionObserver(
    (entries) => {
      let order = 0;
      entries.forEach(({ isIntersecting, target }) => {
        if (!isIntersecting) return;
        watch.unobserve(target);
        const el = target as HTMLElement;
        if (el.dataset.words) return void (el.dataset.words = '1');
        if (el.dataset.in) el.dataset.in = '1';
        if (el.dataset.count === 'all') el.querySelectorAll('b').forEach((b, i) => countUp(b, i * 90));
        else if (el.dataset.count) return countUp(el);
        if (el.dataset.stagger)
          return Array.from(el.children).forEach((child, i) =>
            child.animate(
              [
                { opacity: 0, transform: 'translateY(46px) scale(.94)' },
                { opacity: 1, transform: 'none' },
              ],
              { duration: 800, delay: i * 85, easing: 'cubic-bezier(.2,.9,.2,1)', fill: 'backwards' },
            ),
          );
        el.animate([from, to], { duration: tilted ? 1050 : 850, delay: order++ * 100, easing: EASE, fill: 'backwards' });
      });
    },
    { threshold: 0.1 },
  );
  below.forEach((el) => watch.observe(el));
  return () => watch.disconnect();
}
