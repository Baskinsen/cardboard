import type { Scene } from '@cardboard/scene/types';
import { describe, expect, it } from 'vitest';
import { EMPTY_HISTORY, recordHistory, redoHistory, undoHistory } from './history.util';

const scene = (color: string): Scene => ({
  version: 2,
  width: 1200,
  height: 630,
  background: { type: 'solid', color },
  layers: [],
});

describe('history', () => {
  it('undoes to the previous scene and makes it redoable', () => {
    const a = scene('#000000');
    const b = scene('#ffffff');
    const history = recordHistory(EMPTY_HISTORY, a, 100);

    const undone = undoHistory(history, b);
    expect(undone?.scene).toBe(a);

    const redone = undone && redoHistory(undone.history, undone.scene);
    expect(redone?.scene).toBe(b);
  });

  it('returns null when there is nothing to undo or redo', () => {
    expect(undoHistory(EMPTY_HISTORY, scene('#000000'))).toBeNull();
    expect(redoHistory(EMPTY_HISTORY, scene('#000000'))).toBeNull();
  });

  it('keeps only the most recent snapshots up to the limit', () => {
    const scenes = Array.from({ length: 5 }, (_, i) => scene(`#00000${i}`));
    const history = scenes.reduce((h, s) => recordHistory(h, s, 3), EMPTY_HISTORY);
    expect(history.past).toEqual(scenes.slice(2));
  });

  it('clears redo when a new change is recorded', () => {
    const a = scene('#000000');
    const undone = undoHistory(recordHistory(EMPTY_HISTORY, a, 100), scene('#111111'));
    expect(undone && recordHistory(undone.history, a, 100).future).toEqual([]);
  });
});
