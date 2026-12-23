import { calm, mouse } from './ticker';

/** Mouse effects: the light on glass, buttons that lean towards the mouse, and cards that tilt. */
export function pointer(root: HTMLElement) {
  if (calm()) return () => {};
  let magnet: HTMLElement | null = null;
  let tilted: HTMLElement | null = null;
  const move = (ev: PointerEvent) => {
    if (ev.pointerType === 'touch') return;
    mouse.toX = ev.clientX / innerWidth - 0.5;
    mouse.toY = ev.clientY / innerHeight - 0.5;
    const over = (selector: string) => (ev.target as Element).closest?.(selector) as HTMLElement | null;
    const place = (el: HTMLElement) => {
      const box = el.getBoundingClientRect();
      return { x: ev.clientX - box.left, y: ev.clientY - box.top, w: box.width, h: box.height };
    };
    const glass = over('.frost');
    if (glass) {
      const { x, y } = place(glass);
      glass.style.setProperty('--mx', `${x.toFixed(0)}px`);
      glass.style.setProperty('--my', `${y.toFixed(0)}px`);
    }
    const button = over('[data-magnet]');
    if (button !== magnet && magnet) magnet.style.transform = '';
    magnet = button;
    if (magnet) {
      const { x, y, w, h } = place(magnet);
      magnet.style.transform = `translate(${((x - w / 2) * 0.16).toFixed(1)}px, ${((y - h / 2) * 0.28).toFixed(1)}px)`;
    }
    const card = over('[data-tilt]');
    if (card !== tilted && tilted) tilted.style.transform = '';
    tilted = card;
    if (tilted) {
      const { x, y, w, h } = place(tilted);
      tilted.style.transform = `perspective(800px) rotateX(${((0.5 - y / h) * 13).toFixed(2)}deg) rotateY(${((x / w - 0.5) * 15).toFixed(2)}deg) translateZ(14px)`;
      tilted.style.setProperty('--gx', `${(x / w) * 100}%`);
      tilted.style.setProperty('--gy', `${(y / h) * 100}%`);
    }
  };
  root.addEventListener('pointermove', move, { passive: true });
  return () => root.removeEventListener('pointermove', move);
}
