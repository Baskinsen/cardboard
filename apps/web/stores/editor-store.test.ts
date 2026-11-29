import { describe, expect, it } from 'vitest';
import { createStarterScene } from '@/lib/editor/starter-scene.util';
import { createEditorStore } from './editor-store';

const setup = () => {
  let next = 0;
  return createEditorStore(
    { templateId: null, name: 'Untitled', scene: createStarterScene() },
    () => `layer-${++next}`,
  );
};

describe('editor store', () => {
  it('adds a layer, selects it, and undoes back to the original scene', () => {
    const store = setup();
    const original = store.getState().scene;

    store.getState().addLayer('rect');
    expect(store.getState().selectedId).toBe('layer-1');
    expect(store.getState().scene.layers).toHaveLength(3);

    store.getState().undo();
    expect(store.getState().scene).toBe(original);
    expect(store.getState().selectedId).toBeNull();

    store.getState().redo();
    expect(store.getState().scene.layers).toHaveLength(3);
  });

  it('records one history entry for a whole drag', () => {
    const store = setup();
    const original = store.getState().scene;
    const { beginGesture, updateGesture, endGesture } = store.getState();

    beginGesture();
    for (let x = 81; x <= 100; x++)
      updateGesture('title', { x, y: 80, width: 1040, height: 300 }, []);
    endGesture();

    expect(store.getState().history.past).toEqual([original]);
    store.getState().undo();
    expect(store.getState().scene).toBe(original);
  });

  it('merges consecutive edits that share a coalesce key', () => {
    const store = setup();
    store.getState().select('title');
    store.getState().nudge(1, 0);
    store.getState().nudge(1, 0);
    store.getState().nudge(1, 0);

    expect(store.getState().history.past).toHaveLength(1);
    expect(store.getState().scene.layers[0]?.x).toBe(83);
  });

  it('reports unsaved changes by comparing with the saved scene', () => {
    const store = setup();
    store.getState().addLayer('text');
    expect(store.getState().scene).not.toBe(store.getState().savedScene);

    store.getState().undo();
    expect(store.getState().scene).toBe(store.getState().savedScene);
  });

  it('starts typing straight away in a new text layer and stops on undo', () => {
    const store = setup();
    store.getState().addLayer('text');
    expect(store.getState().editingId).toBe('layer-1');

    store.getState().undo();
    expect(store.getState().editingId).toBeNull();
  });

  it('only starts in-place editing for text layers', () => {
    const store = setup();
    store.getState().addLayer('rect');
    store.getState().startEditing('layer-1');
    expect(store.getState().editingId).toBeNull();

    store.getState().startEditing('title');
    expect(store.getState().editingId).toBe('title');
    expect(store.getState().selectedId).toBe('title');
  });
});
