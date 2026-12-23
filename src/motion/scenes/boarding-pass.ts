// The boarding pass swings in, and a small plane keeps flying from Mumbai to Dubai on it.
import { calm, mouse, onFrame, part, rem } from '../ticker';

export default function boardingPass(stage: HTMLElement) {
  const still = calm();
  const card = part(stage, '.pass-card');
  const photo = part(stage, '.pass-photo img');
  const plane = part(stage, '.pass-plane');
  const start = performance.now();
  return onFrame(stage, (time) => {
    const age = (time - start) / 1000;
    const k = still ? 1 : 1 - Math.pow(1 - Math.min(1, age / 1.5), 4);
    card.style.transform = `translateY(${((1 - k) * 90).toFixed(1)}px) rotateY(${((1 - k) * -24 + mouse.x * 9).toFixed(2)}deg) rotateX(${((1 - k) * 12 - mouse.y * 7).toFixed(2)}deg)`;
    photo.style.transform = `translate3d(${(-mouse.x * 14).toFixed(1)}px,${(1 - mouse.y * 3).toFixed(2)}%,0) scale(1.05)`;
    const w = plane.parentElement!.offsetWidth;
    const q = still ? 0.5 : Math.min(1, (age * 0.24) % 1.35);
    const x = 0.13 + q * 0.74;
    const u = rem();
    const y = (2.5 - 7 * q * (1 - q)) * u;
    const angle = Math.atan2(-7 * u * (1 - 2 * q) * 0.02, w * 0.02) * 57.3 + 90;
    plane.style.transform = `translate(${(x * w).toFixed(1)}px,${y.toFixed(1)}px) rotate(${angle.toFixed(1)}deg)`;
  });
}
