// The letters of an old airport board: each one is a pair of flaps that fold over.
import { calm } from './ticker';

const LETTERS = 'ABCDEFGHIJKLMNOPRSTUVWY';

export class Flap {
  value = ' ';
  private turn = 0;
  private parts: HTMLElement[];

  constructor(box: HTMLElement) {
    const cell = document.createElement('span');
    cell.className = 'flap';
    cell.append(...Array.from({ length: 4 }, () => document.createElement('i')));
    box.append(cell);
    this.parts = Array.from(cell.children) as HTMLElement[];
  }

  show(letter: string) {
    this.value = letter;
    this.parts[0].textContent = this.parts[1].textContent = letter.trim();
  }

  /** Folds over to a letter. */
  fold(letter: string, ms: number, then?: () => void) {
    if (calm()) {
      this.show(letter);
      return then?.();
    }
    const [top, bottom, falling, rising] = this.parts;
    const old = this.value;
    const turn = this.turn;
    this.value = letter;
    top.textContent = rising.textContent = letter.trim();
    falling.textContent = bottom.textContent = old.trim();
    falling.style.visibility = rising.style.visibility = 'visible';
    const down = falling.animate([{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(-90deg)' }], {
      duration: ms / 2,
      easing: 'ease-in',
      fill: 'both',
    });
    const up = rising.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0deg)' }], {
      duration: ms / 2,
      delay: ms / 2,
      easing: 'ease-out',
      fill: 'both',
    });
    up.onfinish = () => {
      if (this.turn !== turn) return;
      bottom.textContent = letter.trim();
      falling.style.visibility = rising.style.visibility = '';
      down.cancel();
      up.cancel();
      then?.();
    };
  }

  /** Flicks through a few random letters before it settles. */
  roll(letter: string, wait: number, place: number) {
    const turn = ++this.turn;
    this.parts.forEach((part) => {
      part.getAnimations().forEach((animation) => animation.cancel());
      part.style.visibility = '';
    });
    this.show(this.value);
    if (letter === ' ' && this.value === ' ') return;
    if (calm()) return this.show(letter);
    let left = letter === ' ' ? 0 : 4 + Math.round(Math.random() * 3 + place * 0.14);
    const next = () => {
      if (this.turn !== turn) return;
      if (left-- > 0) this.fold(LETTERS[Math.floor(Math.random() * LETTERS.length)], 92, next);
      else this.fold(letter, 190);
    };
    setTimeout(next, wait + place * 16);
  }
}

/** Fills a box with flaps, one for each letter of the word. */
export const flapsFor = (box: HTMLElement, length: number) => {
  box.replaceChildren();
  return Array.from({ length }, () => new Flap(box));
};
