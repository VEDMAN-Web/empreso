// The homepage opening: the word DUBAI between the sky and the city, a gold plane that brings
// day, evening and night, then four stops as you scroll. Only what changes is drawn, so it stays smooth.
import { setTone } from '../header-tone';
import { calm, clamp, mouse, onFrame, part, parts, rem, smooth } from '../ticker';

// one stop is a third of p
const CHAPTERS = [1 / 3, 2 / 3, 1, 4 / 3];
const FIRST_PASS = 1.7;
const LAP = 7.6;
const MOODS = ['day', 'evening', 'night'];

export default function flight(hero: HTMLElement) {
  const still = calm();
  const stage = hero.firstElementChild as HTMLElement;
  const skies = MOODS.map((mood) => part(hero, `[data-sky=${mood}]`));
  const cities = MOODS.map((mood) => part(hero, `[data-city=${mood}]`));
  const depths = parts(hero, '[data-depth]').map((el) => ({ el, depth: Number(el.dataset.depth) }));
  const deep = part(hero, '.deep-night');
  const word = part(hero, '.dubai-word');
  const letters = parts(hero, '.letter');
  const plane = part(hero, '.hero-plane');
  const ui = part(hero, '.hero-ui');
  const chapters = parts(hero, '.chapter').map((el) => ({
    el,
    object: el.firstElementChild as HTMLElement,
    text: el.lastElementChild as HTMLElement,
  }));

  const facts = parts(hero, '[data-fact]').map((el) => ({ el, number: Number(el.dataset.fact) }));

  // writes a style only when it changes, and takes invisible things out of the picture
  const seen = new WeakMap<HTMLElement, string>();
  const fade = (el: HTMLElement, opacity: number) => {
    const value = opacity.toFixed(3);
    if (seen.get(el) === value) return;
    seen.set(el, value);
    el.style.opacity = value;
    el.style.visibility = opacity > 0.002 ? 'visible' : 'hidden';
  };
  const placed = new WeakMap<HTMLElement, string>();
  const move = (el: HTMLElement, transform: string) => {
    if (placed.get(el) === transform) return;
    placed.set(el, transform);
    el.style.transform = transform;
  };

  let vw = 0;
  let vh = 0;
  let wide = 0;
  let unit = 16;
  const measure = () => {
    vw = stage.clientWidth;
    vh = stage.clientHeight;
    wide = depths[0].el.offsetWidth;
    unit = rem();
  };
  const resized = new ResizeObserver(measure);
  resized.observe(stage);
  measure();

  const start = performance.now();
  let progress = 0;

  /** The three moods follow each other as the plane leaves on the right. Two pictures at most are visible. */
  const mood = (age: number) => {
    if (still) return 1;
    const a = age - FIRST_PASS;
    return a < 0 ? 0 : (Math.floor(a / LAP) + smooth((a % LAP) / 5.2, 0.95, 1.4)) % 3;
  };

  const stop = onFrame(hero, (time) => {
    const box = hero.getBoundingClientRect();
    const raw = clamp(-box.top / Math.max(1, box.height - vh));
    progress = still ? 0 : Math.abs(raw - progress) < 0.0004 ? raw : progress + (raw - progress) * 0.2;
    const p = (progress * CHAPTERS.length) / 3;
    const age = (time - start) / 1000;
    const arrive = still ? 1 : 1 - Math.pow(1 - clamp((age - 0.15) / 2.2), 4);
    const night = smooth(p, 0.05, 0.22);

    depths.forEach(({ el, depth }) => {
      const x = -mouse.x * depth * 26;
      const y = -mouse.y * depth * 12 + (1 - arrive) * depth * 0.24 * vh;
      const scale = 1.02 + p * 0.1 * depth;
      move(el, `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${scale.toFixed(4)})`);
    });

    const m = mood(age);
    MOODS.forEach((_, k) => {
      // the next picture fades in over the one before it
      const now = Math.floor(m);
      const share = night >= 1 ? 0 : k === now ? 1 : k === (now + 1) % 3 ? m - now : 0;
      skies[k].style.zIndex = cities[k].style.zIndex = k === now ? '0' : '1';
      fade(skies[k], share);
      fade(cities[k], share);
    });
    fade(deep, night);
    const dark = m > 1.5 && m < 2.6;
    const tone = dark || night > 0.4 ? '1' : '0';
    if (hero.dataset.nt !== tone) hero.dataset.nt = tone;
    setTone(box.bottom < unit * 5 ? null : p > 0.08 ? 'flying' : dark ? 'night' : 'day');

    // the word stands behind the skyline, then lifts away
    const out = smooth(p, 0.04, 0.2);
    fade(word, 1 - out);
    if (out < 1) {
      move(word, `translate3d(${(-mouse.x * 9).toFixed(1)}px,${(-mouse.y * 5 - out * vh * 0.32).toFixed(1)}px,0)`);
      letters.forEach((letter, k) => {
        const up = still ? 1 : 1 - Math.pow(1 - clamp((age - 0.45 - k * 0.12) / 1.1), 4);
        move(letter, `translate3d(0,${((1 - up) * 118).toFixed(2)}%,0)`);
      });
    }
    const away = smooth(p, 0.01, 0.1);
    fade(ui, (1 - away) * (still ? 1 : smooth(age, 1.2, 2.1)));
    move(ui, `translate3d(0,${(-away * 60).toFixed(1)}px,0)`);

    // the plane pulls its own gold trail
    const at = (age < FIRST_PASS ? -1 : (age - FIRST_PASS) % LAP) / 5.2;
    if (still || at < 0 || at > 1.3 || p > 0.12) fade(plane, 0);
    else {
      const big = vw >= 820;
      const spot = (k: number) => [
        vw * (-0.08 + 1.2 * k),
        wide * ((big ? 0.275 : 0.245) - (big ? 0.16 : 0.175) * Math.pow(Math.max(0, k), 1.5)) + Math.sin(k * 5) * 14,
      ];
      const [x, y] = spot(at);
      const [nx, ny] = spot(at + 0.01);
      fade(plane, 1 - smooth(p, 0, 0.12));
      move(plane, `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) rotate(${(Math.atan2(ny - y, nx - x) * 57.3).toFixed(2)}deg)`);
    }

    chapters.forEach(({ el, object, text }, k) => {
      const q = (p - CHAPTERS[k]) / 0.19;
      const near = !still && q > -1 && q < 1;
      const come = smooth(q, -1, -0.12);
      const gone = smooth(q, 0.12, 1);
      fade(el, near ? Math.min(1, come * 1.2) * (1 - gone) : 0);
      if (!near) return;
      if (k === 3) {
        facts.forEach(({ el: fact, number }) => {
          const value = String(Math.round(number * smooth(q, -0.9, -0.1)));
          if (fact.textContent !== value) fact.textContent = value;
        });
        move(object, `translate3d(0,${((1 - come) * 60 - gone * 50).toFixed(1)}px,0)`);
        move(text, `translate3d(0,${((1 - come) * 130 - gone * 50).toFixed(1)}px,0)`);
        return;
      }
      const side = (k === 1 ? -1 : 1) * (vw < 820 ? 0.42 : 1);
      move(
        object,
        `translate3d(${(-side * (1 - come) * 240 - side * gone * 260).toFixed(1)}px,${((1 - come) * 90 - gone * 50).toFixed(1)}px,0) rotateY(${(Math.sign(side) * ((1 - come) * 110 + 12 - gone * 40) + mouse.x * 22).toFixed(2)}deg) rotateX(${(5 - mouse.y * 16 - (1 - come) * 20).toFixed(2)}deg)`,
      );
      move(text, `translate3d(${(side * (1 - come) * 140).toFixed(1)}px,${((1 - come) * 40 - gone * 50).toFixed(1)}px,0)`);
    });
  });

  hero.dataset.live = '1';
  return () => {
    stop();
    resized.disconnect();
    setTone(null);
  };
}
