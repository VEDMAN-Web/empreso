import { useSyncExternalStore } from 'react';
import type { Goal } from './site';

// What the visitor wants. On the homepage the visa row, the passport and the form all follow it.
let goal: Goal | null = null;
const listeners = new Set<() => void>();

export function setGoal(next: Goal | null) {
  goal = next;
  listeners.forEach((run) => run());
}

const subscribe = (run: () => void) => {
  listeners.add(run);
  return () => void listeners.delete(run);
};

export const useGoal = (first: Goal = 'Golden Visa') =>
  useSyncExternalStore(
    subscribe,
    () => goal ?? first,
    () => first,
  );
