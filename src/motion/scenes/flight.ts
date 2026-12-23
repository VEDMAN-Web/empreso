// The homepage opening: a skyline in layers, the word DUBAI behind it, a gold plane,
// day turning to evening and night, then a flight into the city as you scroll.
import { setTone } from '../header-tone';
import { calm, clamp, freshCanvas, isLite, isPhone, lightDot, mouse, onFrame, part, parts, smooth } from '../ticker';
import { CITY_LIGHTS } from './city-lights';

const ZOOM = [0.06, 0.3, 0.78, 1.75];
const DRIFT = [6, 14, 30, 62];
const RISE = [0, 0.16, 0.32, 0.5];
const FALL = [0, 22, 60, 150];
const CHAPTERS = [0.27, 0.47, 0.67];
const FIRST_PASS = 1.7;
const LAP = 7.6;

export default function flight(hero: HTMLElement) {
  const still = calm();
  const phone = isPhone();
  const stage = hero.firstElementChild as HTMLElement;
  const layers = parts(hero, '[data-layer]');
  const nights = parts(hero, '.night, [data-night]');
  const days = parts(hero, '.day, [data-day]');
  const word = part(hero, '.dubai-word');
  const letters = parts(hero, '.letter').map((el) => ({ el, left: 0, width: 1, shine: '' }));
  const [sky, lamps] = parts<HTMLCanvasElement>(hero, 'canvas');
  const mist = part(hero, '.mist');
  const dim = part(hero, '[data-dim]');
  const bloom = part(hero, '[data-bloom]');
  const numbers = hero.nextElementSibling as HTMLElement;
  const plane = part(hero, '.hero-plane');
  const ui = part(hero, '.hero-ui');
  const chapters = parts(hero, '.chapter').map((el) => ({
    el,
    object: el.firstElementChild as HTMLElement,
    text: el.lastElementChild as HTMLElement,
  }));
  const stars = Array.from({ length: phone ? 60 : 120 }, (_, k) => [
    (k * 61.8) % 100,
    (k * k * 7.3 + k * 13) % 43,
    0.5 + (k % 5) * 0.28,
    k * 1.7,
  ]);
  const dots = [lightDot('190,232,255'), lightDot('255,214,130')];

  const start = performance.now();
  let progress = 0;
  let night = -1;
  let day = -1;
  let measured = 0;
  let count = 0;

  // one flight path, shared by the plane, its trail and the light on the letters
  const route = (age: number, vw: number, w: number) => {
    const wide = vw >= 820;
    const a = wide ? 0.275 : 0.245;
    const b = wide ? 0.16 : 0.175;
    return {
      at: (age < FIRST_PASS ? -1 : (age - FIRST_PASS) % LAP) / 5.2,
      size: wide ? Math.min(1.5, vw / 1030) : 0.6,
      point: (k: number) => [vw * (-0.08 + 1.2 * k), w * (a - b * Math.pow(Math.max(0, k), 1.5)) + Math.sin(k * 5) * 14],
    };
  };

  // day, evening, night, then dawn again: moves on as the plane clears the right edge
  const light = (age: number): [number, number] => {
    if (still) return [0, 0];
    const a = age - FIRST_PASS;
    if (a < 0) return [1, 0];
    const m = (Math.floor(a / LAP) + smooth((a % LAP) / 5.2, 0.9, 1.4)) % 3;
    return [m < 1 ? 1 - m : smooth(m, 2.45, 3), m < 2 ? smooth(m, 1, 2) : 1 - smooth(m, 2, 2.75)];
  };

  function drawSky(time: number, age: number, p: number, vw: number, vh: number, w: number) {
    const { at, point, size } = route(age, vw, w);
    const planeUp = at >= 0 && at <= 1.35 && p < 0.2;
    if (night > 0.3 || planeUp || count % 30 === 0) {
      const g = freshCanvas(sky, vw, vh);
      if (night > 0.3) {
        g.fillStyle = '#fff';
        const shown = (night - 0.3) / 0.7;
        for (const [x, y, r, phase] of stars) {
          g.globalAlpha = shown * (0.35 + 0.5 * Math.abs(Math.sin(time / 900 + phase))) * (1 - y / 50);
          g.beginPath();
          g.arc((x / 100) * vw - mouse.x * 5, (y / 100) * vh, r, 0, 7);
          g.fill();
        }
        g.globalAlpha = 1;
      }
      if (planeUp) {
        const fade = 1 - smooth(p, 0, 0.16);
        const thick = Math.max(1, size);
        g.lineCap = 'round';
        for (let k = 0; k < 44; k++) {
          const z = at - k * 0.0125;
          if (z < 0 || z > 1.1) continue;
          const [x0, y0] = point(z);
          const [x1, y1] = point(z - 0.0135);
          const alpha = (1 - k / 44) * (1 - smooth(at, 1, 1.35)) * fade;
          for (const [colour, share, width] of [
            ['255,214,120', 0.85, 5.5],
            ['255,255,245', 0.9, 1.6],
          ] as const) {
            g.strokeStyle = `rgba(${colour},${alpha * share})`;
            g.lineWidth = width * thick * (1 - k / 50);
            g.beginPath();
            g.moveTo(x0, y0);
            g.lineTo(x1, y1);
            g.stroke();
          }
        }
        const [x, y] = point(at);
        const [nx, ny] = point(at + 0.01);
        const angle = Math.atan2(ny - y, nx - x) * 57.3 + 90;
        plane.style.opacity = String(fade);
        plane.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${angle.toFixed(2)}deg) scale(${(size * (0.92 + 0.08 * Math.cos(at * 9))).toFixed(3)},${size.toFixed(3)})`;
      }
    }
    if (!planeUp) plane.style.opacity = '0';
  }

  // windows that flicker, tied to their own tower
  function drawLamps(time: number, vw: number, vh: number, w: number, left: number, pose: number[][]) {
    const g = freshCanvas(lamps, vw, vh);
    const tall = w * 0.573;
    const ox = w * 0.53;
    const oy = tall * 0.5;
    g.globalCompositeOperation = 'lighter';
    for (let k = 0; k < CITY_LIGHTS.length; k += isLite() ? 3 : phone ? 2 : 1) {
      const [lx, ly, layer, warm] = CITY_LIGHTS[k];
      const [scale, dx, dy] = pose[layer + 1];
      const x = left + ox + ((lx / 100) * w - ox) * scale + dx;
      const y = oy + ((ly / 100) * tall - oy) * scale + dy;
      if (x < -20 || x > vw + 20 || y > vh + 20) continue;
      const glow =
        Math.pow(Math.max(0, Math.sin(time / (700 + (k % 9) * 170) + k * 2.1)), 3) * (0.4 + night * 0.6) * (1 - day * (1 - night) * 0.8);
      if (glow < 0.03) continue;
      const size = (9 + (k % 4) * 3) * scale;
      g.globalAlpha = glow;
      g.drawImage(dots[warm], x - size, y - size, size * 2, size * 2);
    }
  }

  const stop = onFrame(hero, (time) => {
    count++;
    const vh = stage.clientHeight;
    const vw = stage.clientWidth;
    const w = layers[0].offsetWidth;
    const left = layers[0].offsetLeft;
    const box = hero.getBoundingClientRect();
    const raw = clamp(-box.top / Math.max(1, box.height - vh));
    progress += (raw - progress) * (still ? 1 : 0.13);
    const p = still ? 0 : progress;
    const age = (time - start) / 1000;
    const arrive = still ? 1 : 1 - Math.pow(1 - clamp((age - 0.15) / 2.5), 4);
    const breath = still ? 0 : Math.sin(time / 4200) * 0.006;
    const fly = smooth(p, 0, 0.92) * 0.55 + p * 0.45;

    const pose = layers.map((el, k) => {
      const scale = 1 + fly * ZOOM[k] + (1 - arrive) * 0.1 * k + breath * (k + 1);
      const x = -mouse.x * DRIFT[k];
      const y = -mouse.y * DRIFT[k] * 0.45 + (1 - arrive) * RISE[k] * vh + fly * FALL[k];
      el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${scale.toFixed(4)})`;
      return [scale, x, y];
    });

    const [dayNow, dark] = light(age);
    const nightNow = Math.max(smooth(p, 0.05, 0.22), dark, still ? 0 : 1 - smooth(age, 0.5, 2.6));
    if (nightNow !== night || dayNow !== day) {
      night = nightNow;
      day = dayNow;
      nights.forEach((el) => (el.style.opacity = String(night)));
      days.forEach((el) => (el.style.opacity = String(day)));
      mist.style.opacity = String((1 - night * 0.86) * (1 - day * 0.75));
      hero.dataset.nt = night > 0.45 ? '1' : '0';
    }
    setTone(
      box.bottom <= innerHeight * 0.72 ? null : box.top < -20 && p > 0.13 && p < 0.79 ? 'flying' : night > 0.4 && p < 0.5 ? 'night' : 'day',
    );

    // the word stands behind the skyline, then lifts away into the night
    const out = smooth(p, 0.08, 0.24);
    const path = route(age, vw, w);
    const beam = path.point(path.at)[0];
    if (measured !== vw || count % 60 === 0) {
      measured = vw;
      letters.forEach((l) => {
        l.left = l.el.offsetLeft;
        l.width = l.el.offsetWidth || 1;
      });
    }
    word.style.transform = `translate3d(${(-mouse.x * 9).toFixed(2)}px,${(-mouse.y * 5).toFixed(2)}px,0) scale(${(1 + fly * 0.1 + out * 0.5).toFixed(4)})`;
    letters.forEach((l, k) => {
      const up = still ? 1 : 1 - Math.pow(1 - clamp((age - 0.55 - k * 0.13) / 1.25), 4);
      l.el.style.transform = `translate3d(${out * (k - 2) * 40}%,${(1 - up) * 118 - out * (70 + (k % 2) * 40)}%,0) rotate(${out * (k - 2) * 5}deg)`;
      l.el.style.opacity = String(1 - out);
      const shine = clamp(((1.4 - (beam - l.left) / l.width) / 1.6) * 100, -40, 130).toFixed(1);
      if (shine !== l.shine) l.el.style.setProperty('--sx', `${still ? 130 : (l.shine = shine)}%`);
    });

    const away = smooth(p, 0.015, 0.1);
    ui.style.opacity = String((1 - away) * (still ? 1 : smooth(age, 1.5, 2.5)));
    ui.style.transform = `translateY(${-away * 60}px)`;
    ui.style.visibility = away > 0.98 ? 'hidden' : 'visible';
    dim.style.opacity = String(smooth(p, 0.12, 0.2) * (1 - smooth(p, 0.75, 0.83)));
    bloom.style.opacity = String(smooth(p, 0.75, 0.83));
    if (!still) numbers.style.opacity = String(smooth(p, 0.82, 0.92));

    chapters.forEach(({ el, object, text }, k) => {
      const q = (p - CHAPTERS[k]) / 0.105;
      if (still || q <= -1.02 || q >= 1.02) {
        if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden';
        return;
      }
      const come = smooth(q, -1, -0.42);
      const gone = Math.pow(clamp((q - 0.5) / 0.5), 1.6);
      const side = (k === 1 ? -1 : 1) * (vw < 820 ? 0.42 : 1);
      el.style.visibility = 'visible';
      el.style.opacity = String(Math.min(1, come * 1.3) * (1 - gone));
      object.style.transform = `translate3d(${-side * (1 - come) * 260 - side * gone * 330}px,${(1 - come) * 130 + Math.sin(time / 900 + k) * 8}px,${-1500 * (1 - come) + gone * 620}px) rotateY(${Math.sign(side) * ((1 - come) * 150 + 20 - q * 16 - gone * 40) + mouse.x * 26}deg) rotateX(${6 - mouse.y * 20 - (1 - come) * 30}deg)`;
      text.style.transform = `translate3d(${side * (1 - come) * 160}px,${(1 - come) * 60 - gone * 60}px,${-520 * (1 - come) + gone * 260}px)`;
    });

    if (still) return;
    drawSky(time, age, p, vw, vh, w);
    // flickering windows are slow, so every second frame is enough while the city stands still
    if (count % 2 || Math.abs(raw - progress) > 0.0005) drawLamps(time, vw, vh, w, left, pose);
  });

  // "Fly in" takes you to the first chapter slowly, like a landing
  const flyIn = part<HTMLAnchorElement>(hero, '[data-fly-in]');
  const glide = (ev: Event) => {
    if (still) return;
    ev.preventDefault();
    const from = scrollY;
    const to = from + part(hero, flyIn.getAttribute('href')!).getBoundingClientRect().top;
    const begin = performance.now();
    let halted = false;
    const halt = () => (halted = true);
    ['wheel', 'touchstart', 'keydown'].forEach((name) => addEventListener(name, halt, { once: true, passive: true }));
    const run = (time: number) => {
      const k = Math.min(1, (time - begin) / 3000);
      const eased = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      if (halted) return;
      scrollTo({ top: from + (to - from) * eased, behavior: 'instant' });
      if (k < 1) requestAnimationFrame(run);
    };
    requestAnimationFrame(run);
  };
  flyIn.addEventListener('click', glide);

  hero.dataset.live = '1';
  return () => {
    stop();
    setTone(null);
    flyIn.removeEventListener('click', glide);
  };
}
