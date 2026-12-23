// One animation loop for the whole site. A task runs only while its element is on screen,
// and the loop stops completely when nothing needs it.

type Frame = (time: number, delta: number) => void;
type Task = { run: Frame; on: boolean };

const tasks = new Map<Element, Task[]>();
let raf = 0;
let last = 0;
let frames = 0;
let slow = 0;

/** Mouse position from -0.5 to 0.5, eased so that things follow it softly. */
export const mouse = { x: 0, y: 0, toX: 0, toY: 0 };

export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
export const isPhone = () => matchMedia('(max-width: 820px)').matches;
/** The base text size in pixels. The whole site is measured in it. */
export const rem = () => parseFloat(getComputedStyle(document.documentElement).fontSize);
export const isLite = () => document.documentElement.dataset.lite === '1';

function loop(time: number) {
  const delta = last ? time - last : 16;
  last = time;
  mouse.x += (mouse.toX - mouse.x) * 0.06;
  mouse.y += (mouse.toY - mouse.y) * 0.06;
  // If a device struggles, drop the glass blur and some lights instead of lagging. That takes three
  // seconds in which most frames are slow. Very long gaps only mean that the window was in the background.
  if (delta < 200) {
    frames++;
    if (delta > 30) slow++;
    if (frames === 120) {
      if (slow > 80) document.documentElement.dataset.lite = '1';
      frames = slow = 0;
    }
  }
  let busy = false;
  tasks.forEach((list) =>
    list.forEach((task) => {
      if (!task.on) return;
      busy = true;
      task.run(time, delta);
    }),
  );
  raf = busy ? requestAnimationFrame(loop) : 0;
  if (!busy) last = 0;
}

const wake = () => {
  if (!raf) raf = requestAnimationFrame(loop);
};

let watcher: IntersectionObserver | undefined;

export function onFrame(el: Element, run: Frame) {
  watcher ??= new IntersectionObserver(
    (entries) =>
      entries.forEach((entry) => {
        tasks.get(entry.target)?.forEach((task) => (task.on = entry.isIntersecting));
        if (entry.isIntersecting) wake();
      }),
    { rootMargin: '80px 0px' },
  );
  const task = { run, on: false };
  const list = tasks.get(el) ?? [];
  list.push(task);
  tasks.set(el, list);
  // Observing again reports the current state, also for a second task on the same element.
  watcher.unobserve(el);
  watcher.observe(el);
  return () => {
    const rest = (tasks.get(el) ?? []).filter((other) => other !== task);
    if (rest.length) tasks.set(el, rest);
    else {
      tasks.delete(el);
      watcher?.unobserve(el);
    }
  };
}

export const clamp = (value: number, min = 0, max = 1) => Math.max(min, Math.min(max, value));

/** 0 before a, 1 after b, and a soft curve between them. */
export const smooth = (value: number, a: number, b: number) => {
  const k = clamp((value - a) / (b - a));
  return k * k * (3 - 2 * k);
};

/** Shorthand for finding parts inside a scene. */
export const part = <T extends Element = HTMLElement>(root: ParentNode, selector: string) => root.querySelector(selector) as unknown as T;
export const parts = <T extends Element = HTMLElement>(root: ParentNode, selector: string) =>
  Array.from(root.querySelectorAll(selector)) as unknown as T[];

/** Clears a canvas, resizing it first if its box changed. */
export function freshCanvas(canvas: HTMLCanvasElement, width: number, height: number) {
  const w = Math.round(width);
  const h = Math.round(height);
  if (canvas.width !== w || canvas.height !== h) {
    canvas.width = w;
    canvas.height = h;
  }
  const g = canvas.getContext('2d')!;
  g.setTransform(1, 0, 0, 1, 0, 0);
  g.globalAlpha = 1;
  g.globalCompositeOperation = 'source-over';
  g.clearRect(0, 0, w, h);
  return g;
}

/** A soft round light, drawn once and then stamped many times. */
export function lightDot(rgb: string) {
  const dot = document.createElement('canvas');
  dot.width = dot.height = 32;
  const g = dot.getContext('2d')!;
  const glow = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  glow.addColorStop(0, 'rgba(255,255,255,1)');
  glow.addColorStop(0.18, `rgba(${rgb},.9)`);
  glow.addColorStop(1, `rgba(${rgb},0)`);
  g.fillStyle = glow;
  g.fillRect(0, 0, 32, 32);
  return dot;
}
