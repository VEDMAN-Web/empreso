// The endless row of neighbourhoods. It leans into the direction you scroll.
import { calm, clamp, onFrame } from '../ticker';

export default function places(strip: HTMLElement) {
  if (calm()) return () => {};
  const track = strip.firstElementChild as HTMLElement;
  let roll = 0;
  let speed = 0;
  let last = scrollY;
  let loop = track.scrollWidth / 3;
  const resized = new ResizeObserver(() => (loop = track.scrollWidth / 3));
  resized.observe(track);
  const stop = onFrame(strip, (_, delta) => {
    speed = speed * 0.9 + (last - scrollY) * 0.1;
    last = scrollY;
    roll = (roll + (0.6 + Math.min(14, Math.abs(speed) * 0.35)) * Math.min(3, delta / 16.7)) % (loop || 1);
    track.style.transform = `translate3d(${-roll.toFixed(2)}px,0,0) skewX(${clamp(speed * 0.16, -5, 5).toFixed(2)}deg)`;
  });
  return () => {
    stop();
    resized.disconnect();
  };
}
