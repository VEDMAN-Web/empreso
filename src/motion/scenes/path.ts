// The gold plane follows the steps as you scroll, and each step lights up when it passes.
import { calm, clamp, isPhone, onFrame, part, parts } from '../ticker';

export default function path(box: HTMLElement) {
  const still = calm();
  const plane = part(box, '.path-plane');
  const track = plane.parentElement!;
  const dots = parts(box, '[data-dot]');
  const steps = parts(box, '.path-steps li');
  // the same curve as the drawn line, whose box is 120 units tall
  const height = (x: number) => ((60 - 30 * Math.sin(x * Math.PI * 2.4 + 0.4)) * track.offsetHeight) / 120;
  let k = 0;
  return onFrame(box, (time) => {
    const down = isPhone();
    const area = box.getBoundingClientRect();
    const vh = innerHeight;
    const goal = still ? 1 : clamp(down ? (vh * 0.62 - area.top) / area.height : (vh * 0.86 - area.top) / (vh * 0.5));
    k += (goal - k) * (still ? 1 : 0.09);
    box.style.setProperty('--k', k.toFixed(4));
    const w = track.offsetWidth;
    if (down) plane.style.transform = `translate(14px,${(k * track.offsetHeight).toFixed(1)}px) rotate(180deg)`;
    else {
      const angle = Math.atan2(height(k + 0.01) - height(k - 0.01), w * 0.02) * 57.3 + 90;
      plane.style.transform = `translate(${(k * w).toFixed(1)}px,${(height(k) + Math.sin(time / 700) * 2).toFixed(1)}px) rotate(${angle.toFixed(1)}deg)`;
    }
    dots.forEach((dot, i) => {
      const on = k >= Number(dot.dataset.dot) - 0.01 ? '1' : '0';
      if (dot.dataset.on === on) return;
      dot.dataset.on = on;
      if (steps[i]) steps[i].dataset.on = on;
    });
  });
}
