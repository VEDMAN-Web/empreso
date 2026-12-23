// Cars moving along the roads of the night photo behind the form.
import { calm, freshCanvas, isPhone, lightDot, onFrame, part } from '../ticker';
import { ROADS } from './roads';

const PHOTO = { width: 1900, height: 1269 };

/** Turns a few points into a smooth road, 14 steps between each pair. */
function smoothRoad(flat: number[]) {
  const points = Array.from({ length: flat.length / 2 }, (_, i) => [flat[i * 2], flat[i * 2 + 1]]);
  const road: number[][] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const [a, b, c, d] = [points[Math.max(0, i - 1)], points[i], points[i + 1], points[Math.min(points.length - 1, i + 2)]];
    for (let s = 0; s < 14; s++) {
      const u = s / 14;
      const mix = (x: 0 | 1) =>
        0.5 *
        (2 * b[x] + (c[x] - a[x]) * u + (2 * a[x] - 5 * b[x] + 4 * c[x] - d[x]) * u * u + (3 * b[x] - a[x] - 3 * c[x] + d[x]) * u * u * u);
      road.push([mix(0), mix(1)]);
    }
  }
  return road;
}

export default function traffic(section: HTMLElement) {
  if (calm()) return () => {};
  const canvas = part<HTMLCanvasElement>(section, 'canvas');
  const roads = ROADS.map(smoothRoad);
  const headlight = lightDot('255,214,130');
  const cars = Array.from({ length: isPhone() ? 26 : 48 }, (_, i) => ({
    road: roads[i % 10],
    offset: (i * 0.618) % 1,
    speed: (0.055 + (i % 7) * 0.012) * (i % 3 ? 1 : -1),
    colour: i % 3 ? (i % 2 ? '255,236,190' : '255,196,92') : '255,92,70',
    size: 1.3 + (i % 3) * 0.7,
    lane: (((i * 7) % 5) - 2) * 2.2,
  }));
  let count = 0;
  return onFrame(canvas, (time) => {
    // moving lights are soft anyway: half the size and every second frame look the same
    if (count++ % 2) return;
    const w = canvas.clientWidth * 0.6;
    const h = canvas.clientHeight * 0.6;
    const g = freshCanvas(canvas, w, h);
    const k = Math.max(w / PHOTO.width, h / PHOTO.height);
    const ox = (w - PHOTO.width * k) * 0.5;
    const oy = (h - PHOTO.height * k) * 0.88;
    g.globalCompositeOperation = 'lighter';
    g.lineCap = 'round';
    for (const car of cars) {
      const n = car.road.length;
      const u = ((((((time / 1000) * car.speed * 60) / n) * 1.6 + car.offset) % 1) + 1) % 1;
      const at = Math.floor(u * n);
      const back = car.speed > 0 ? 1 : -1;
      for (let s = 0; s < 7; s++) {
        const a = car.road[at - s * back];
        const b = car.road[at - (s + 1) * back];
        if (!a || !b) break;
        g.strokeStyle = `rgba(${car.colour},${(1 - s / 7) * 0.8})`;
        g.lineWidth = car.size * k * (2.2 - s * 0.2);
        g.beginPath();
        g.moveTo(ox + a[0] * k, oy + (a[1] + car.lane) * k);
        g.lineTo(ox + b[0] * k, oy + (b[1] + car.lane) * k);
        g.stroke();
      }
      const front = car.road[at];
      if (!front) continue;
      const z = 9 * k * car.size;
      g.globalAlpha = 0.75;
      g.drawImage(headlight, ox + front[0] * k - z, oy + (front[1] + car.lane) * k - z, z * 2, z * 2);
      g.globalAlpha = 1;
    }
  });
}
