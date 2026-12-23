import { calm, onFrame } from './ticker';

/** Moving backgrounds and looping cards stand still while their section is off screen. */
export function restOffscreen(root: HTMLElement) {
  const watch = new IntersectionObserver((list) => list.forEach((x) => x.target.toggleAttribute('data-rest', !x.isIntersecting)), {
    rootMargin: '120px 0px',
  });
  root.querySelectorAll('main > section, footer').forEach((el) => watch.observe(el));
  return () => watch.disconnect();
}

/** Photos marked data-parallax drift a little slower than the page. */
export function parallax(root: HTMLElement) {
  if (calm()) return () => {};
  const stops = Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]')).map((photo) => {
    const frame = photo.parentElement!;
    let last = '';
    return onFrame(frame, () => {
      const box = frame.getBoundingClientRect();
      const shift = (((box.top + box.height / 2) / innerHeight) * -9 + 4.5).toFixed(2);
      if (shift !== last) photo.style.transform = `translateY(${(last = shift)}%) scale(1.13)`;
    });
  });
  return () => stops.forEach((stop) => stop());
}
