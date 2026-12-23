// Descriptions are justified. Tiny letter-spacing nudges keep the spaces between words even,
// and a line that would still show wide gaps falls back to left aligned.

const NUDGES = ['', '-.006em', '.006em', '-.012em', '.012em', '-.018em', '.018em', '-.024em', '.024em'];
const TEXTS = 'main p:not(.chapter p, .lead-note), .passport-steps li > span, figcaption > span, .other-text, .footer-legal p';

function widestGap(nodes: Text[], range: Range) {
  let widest = 0;
  for (const node of nodes)
    for (let i = node.data.indexOf(' '); i >= 0; i = node.data.indexOf(' ', i + 1)) {
      range.setStart(node, i);
      range.setEnd(node, i + 1);
      const box = range.getClientRects();
      if (box.length === 1) widest = Math.max(widest, box[0].width);
    }
  return widest;
}

function even(el: HTMLElement) {
  if (!el.offsetWidth) return;
  const size = parseFloat(getComputedStyle(el).fontSize);
  const range = document.createRange();
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as Text);
  let best = { gap: 9, nudge: '' };
  el.style.textAlign = '';
  for (const nudge of NUDGES) {
    el.style.letterSpacing = nudge;
    const gap = widestGap(nodes, range) / size;
    if (gap < best.gap - 0.01) best = { gap, nudge };
    if (gap < 0.36) break;
  }
  el.style.letterSpacing = best.gap > 0.72 ? '' : best.nudge;
  if (best.gap > 0.72) {
    const centred = el.closest('.path-steps') && getComputedStyle(el.parentElement!).textAlign === 'center';
    el.style.textAlign = centred ? 'center' : 'left';
  }
}

export function justify(root: HTMLElement) {
  const done = new WeakMap<HTMLElement, string>();
  const queue = new Set<HTMLElement>();
  let timer = 0;
  // Safari has no requestIdleCallback
  const later: (run: () => void) => number =
    typeof requestIdleCallback === 'function' ? requestIdleCallback : (run) => window.setTimeout(run, 60);
  const work = () => {
    timer = 0;
    const start = performance.now();
    for (const el of queue) {
      queue.delete(el);
      const key = `${el.offsetWidth}|${el.textContent}`;
      if (done.get(el) !== key && (done.has(el) || getComputedStyle(el).textAlign === 'justify')) {
        even(el);
        done.set(el, key);
      }
      if (performance.now() - start > 6) break;
    }
    if (queue.size) timer = later(work);
  };
  const add = (el: Element) => {
    queue.add(el as HTMLElement);
    if (!timer) timer = later(work);
  };
  const resized = new ResizeObserver((list) => list.forEach((x) => done.has(x.target as HTMLElement) && add(x.target)));
  const collect = () =>
    root.querySelectorAll(TEXTS).forEach((el) => {
      add(el);
      resized.observe(el);
    });
  const changed = new MutationObserver((list) => {
    if (list.some((x) => x.type === 'childList' && x.addedNodes.length)) collect();
    list.forEach((x) => {
      const el = x.type === 'characterData' ? x.target.parentElement?.closest(TEXTS) : null;
      if (el) add(el);
    });
  });
  document.fonts.ready.then(() => {
    collect();
    changed.observe(root, { childList: true, characterData: true, subtree: true });
  });
  return () => {
    resized.disconnect();
    changed.disconnect();
  };
}
