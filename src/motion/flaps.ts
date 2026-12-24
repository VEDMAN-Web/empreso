// The letters of an old airport board. A whole row is one canvas, so a hundred letters
// can fold at once without slowing the page down.
import { calm, onFrame } from './ticker';

const LETTERS = 'ABCDEFGHIJKLMNOPRSTUVWY';
const GAP = 2;

type Cell = { value: string; old: string; start: number; ms: number; next: string[] };

/** One letter on its two flaps, drawn once and then stamped. */
const faces = new Map<string, HTMLCanvasElement>();
function face(letter: string, w: number, h: number, colour: string, family: string) {
  const key = [letter, w, h, colour, family].join();
  let canvas = faces.get(key);
  if (canvas) return canvas;
  canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const g = canvas.getContext('2d')!;
  const half = Math.floor(h / 2);
  const round = w * 0.15;
  const flap = (y: number, height: number, corners: number[], from: string, to: string) => {
    const paint = g.createLinearGradient(0, y, 0, y + height);
    paint.addColorStop(0, from);
    paint.addColorStop(1, to);
    g.fillStyle = paint;
    g.beginPath();
    g.roundRect(0, y, w, height, corners);
    g.fill();
  };
  flap(0, half, [round, round, 0, 0], '#24447e', '#17336a');
  flap(half, h - half, [0, 0, round, round], '#0f2857', '#143064');
  g.fillStyle = 'rgba(255,255,255,.18)';
  g.fillRect(round, 0, w - round * 2, 1);
  g.fillStyle = colour;
  g.font = `800 ${w * 0.9}px ${family}`;
  g.textAlign = 'center';
  g.fillText(letter, w / 2, h / 2 + g.measureText('H').actualBoundingBoxAscent / 2);
  g.clearRect(0, half, w, Math.max(1, Math.round(h * 0.025)));
  faces.set(key, canvas);
  return canvas;
}

export class FlapRow {
  private cells: Cell[];
  private canvas = document.createElement('canvas');
  private stale = true;
  private stops: (() => void)[] = [];

  constructor(
    private box: HTMLElement,
    length: number,
  ) {
    this.cells = Array.from({ length }, () => ({ value: ' ', old: ' ', start: 0, ms: 0, next: [] }));
    box.style.setProperty('--n', String(length));
    box.replaceChildren(this.canvas);
    const size = new ResizeObserver(() => this.redraw());
    size.observe(box);
    document.fonts.ready.then(() => {
      faces.clear();
      this.redraw();
    });
    this.stops = [() => size.disconnect(), onFrame(box, (time) => this.frame(time))];
  }

  stop() {
    this.stops.forEach((stop) => stop());
  }

  redraw() {
    this.stale = true;
  }

  /** Folds over to a word. With `spin`, it first flicks through a few random letters. */
  turn(word: string, wait = 0, spin = false, place = 0) {
    const now = performance.now();
    this.cells.forEach((cell, i) => {
      const letter = word[i] ?? ' ';
      if (calm()) {
        Object.assign(cell, { value: letter, start: 0, next: [] });
        return;
      }
      if (letter === cell.value && !cell.next.length && (!spin || letter === ' ')) return;
      const extra = spin && letter !== ' ' ? 4 + Math.round(Math.random() * 3 + (place + i) * 0.14) : 0;
      cell.next = [...Array.from({ length: extra }, () => LETTERS[Math.floor(Math.random() * LETTERS.length)]), letter];
      cell.start = now + wait + (place + i) * 16;
      cell.ms = 0;
      cell.old = cell.value;
    });
    this.redraw();
  }

  private frame(time: number) {
    let busy = false;
    for (const cell of this.cells) {
      while (cell.start && time >= cell.start + cell.ms) {
        if (!cell.next.length) {
          cell.start = 0;
          break;
        }
        cell.start += cell.ms;
        cell.old = cell.value;
        cell.value = cell.next.shift()!;
        cell.ms = cell.next.length ? 92 : 210;
        // after a pause off screen, go straight on from now
        if (time - cell.start > 200) cell.start = time;
      }
      busy ||= cell.start > 0;
    }
    if (!busy && !this.stale) return;
    this.stale = false;
    this.draw(time);
  }

  private draw(time: number) {
    const { box, canvas, cells } = this;
    const scale = Math.min(devicePixelRatio, 2);
    const width = Math.round(box.clientWidth * scale);
    const h = Math.round(box.clientHeight * scale);
    if (!width || !h) return;
    if (canvas.width !== width || canvas.height !== h) {
      canvas.width = width;
      canvas.height = h;
    }
    const { color, fontFamily } = getComputedStyle(box);
    const g = canvas.getContext('2d')!;
    g.clearRect(0, 0, width, h);
    const gap = GAP * scale;
    const step = (width + gap) / cells.length;
    const w = Math.round(step - gap);
    const half = Math.floor(h / 2);
    cells.forEach((cell, i) => {
      const x = Math.round(i * step);
      const k = cell.start && cell.ms ? Math.min(1, Math.max(0, (time - cell.start) / cell.ms)) : 1;
      const now = face(cell.value.trim(), w, h, color, fontFamily);
      if (k === 1) return g.drawImage(now, x, 0);
      const old = face(cell.old.trim(), w, h, color, fontFamily);
      g.drawImage(now, 0, 0, w, half, x, 0, w, half);
      g.drawImage(old, 0, half, w, h - half, x, half, w, h - half);
      // the upper flap falls to the middle, then lands as the lower one
      const falling = k < 0.5;
      const tilt = falling ? Math.cos(4 * k * k * (Math.PI / 2)) : Math.sin((1 - 4 * (1 - k) * (1 - k)) * (Math.PI / 2));
      const tall = Math.max(1, half * tilt);
      if (falling) g.drawImage(old, 0, 0, w, half, x, half - tall, w, tall);
      else g.drawImage(now, 0, half, w, h - half, x, half, w, tall);
      g.fillStyle = `rgba(4,12,34,${(0.55 * (1 - tilt)).toFixed(3)})`;
      g.fillRect(x, falling ? half - tall : half, w, tall);
    });
  }
}
