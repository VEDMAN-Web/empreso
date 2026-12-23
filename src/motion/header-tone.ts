/** How the menu bar looks over the homepage flight: day, on the move, or night. Null once past it. */
export type Tone = 'day' | 'flying' | 'night' | null;

let tone: Tone = null;
const listeners = new Set<() => void>();

export const getTone = () => tone;
export function setTone(next: Tone) {
  if (next === tone) return;
  tone = next;
  listeners.forEach((run) => run());
}
export function onTone(run: () => void) {
  listeners.add(run);
  return () => void listeners.delete(run);
}
