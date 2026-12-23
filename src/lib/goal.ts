import { useSyncExternalStore } from 'react';

// What the visitor wants. On the homepage the visa row, the passport and the form all follow it.
let goal: number | null = null;
const listeners = new Set<() => void>();

export function setGoal(next: number | null) {
  goal = next;
  listeners.forEach((run) => run());
}

const subscribe = (run: () => void) => {
  listeners.add(run);
  return () => void listeners.delete(run);
};

export const useGoal = (first = 0) =>
  useSyncExternalStore(
    subscribe,
    () => goal ?? first,
    () => first,
  );
