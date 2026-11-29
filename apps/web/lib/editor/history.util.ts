import type { Scene } from '@cardboard/scene/types';
import type { History, HistoryStep } from '@/types/editor.types';

export const EMPTY_HISTORY: History = { past: [], future: [] };

export function recordHistory(history: History, previous: Scene, limit: number): History {
  return { past: [...history.past, previous].slice(-limit), future: [] };
}

export function undoHistory(history: History, current: Scene): HistoryStep | null {
  const previous = history.past.at(-1);
  if (!previous) return null;
  return {
    scene: previous,
    history: { past: history.past.slice(0, -1), future: [current, ...history.future] },
  };
}

export function redoHistory(history: History, current: Scene): HistoryStep | null {
  const [next, ...rest] = history.future;
  if (!next) return null;
  return { scene: next, history: { past: [...history.past, current], future: rest } };
}
