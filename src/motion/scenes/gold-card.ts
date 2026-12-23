// The Golden Visa card floats, and tilts while the mouse is on it.
import { calm, clamp, onFrame, part } from '../ticker';

export default function goldCard(stage: HTMLElement) {
  const still = calm();
  const card = part(stage, '.gold-card');
  const start = performance.now();
  const hover = { on: false, x: 0, y: 0 };
  let amount = 0;
  let rx = 0;
  let ry = 0;
  const move = (ev: PointerEvent) => {
    if (still || ev.pointerType === 'touch') return;
    // measured from the still frame, so the tilt never chases itself
    const box = stage.getBoundingClientRect();
    const x = (ev.clientX - box.left - box.width / 2) / card.offsetWidth;
    const y = (ev.clientY - box.top - box.height / 2) / card.offsetHeight;
    hover.on = Math.abs(x) < 0.54 && Math.abs(y) < 0.56;
    if (hover.on) Object.assign(hover, { x: clamp(x, -0.5, 0.5), y: clamp(y, -0.5, 0.5) });
  };
  const leave = () => (hover.on = false);
  stage.addEventListener('pointermove', move, { passive: true });
  stage.addEventListener('pointerleave', leave);
  const stop = onFrame(stage, (time, delta) => {
    const age = (time - start) / 1000;
    const k = still ? 1 : 1 - Math.pow(1 - Math.min(1, age / 1.9), 4);
    const ease = 1 - Math.exp(-clamp(delta, 0, 60) / 170);
    amount += ((hover.on ? 1 : 0) - amount) * ease;
    ry = still ? -10 : ry + ((hover.on ? hover.x * 14 : -10) - ry) * ease;
    rx = still ? 6 : rx + ((hover.on ? hover.y * -12 : 6) - rx) * ease;
    const float = still ? 0 : Math.sin(time / 1800) * 5 * (1 - amount);
    card.style.transform = `translateY(${((1 - k) * 70 + float).toFixed(2)}px) rotateY(${((1 - k) * -34 + ry).toFixed(2)}deg) rotateX(${((1 - k) * 10 + rx).toFixed(2)}deg) rotateZ(${(-2 * (1 - amount)).toFixed(2)}deg) scale(${(0.92 + 0.08 * k).toFixed(3)})`;
    const s = still ? 0 : Math.min(1, (Math.max(0, age - 1.3) % 6.5) / 1.7);
    card.style.setProperty('--sh', `${(s * s * (3 - 2 * s) * 220 - 110).toFixed(1)}%`);
  });
  return () => {
    stop();
    stage.removeEventListener('pointermove', move);
    stage.removeEventListener('pointerleave', leave);
  };
}
