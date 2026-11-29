import type { Scene } from '@cardboard/scene/types';
import { createStore, type StoreApi } from 'zustand/vanilla';
import { HISTORY_LIMIT } from '@/constants/editor.constants';
import { EMPTY_HISTORY, recordHistory, redoHistory, undoHistory } from '@/lib/editor/history.util';
import { createLayer, createUploadedImageLayer } from '@/lib/editor/layer-factory.util';
import {
  addLayer,
  findLayer,
  moveLayer,
  removeLayer,
  replaceLayer,
  setLayerBox,
} from '@/lib/editor/scene-edit.util';
import type { EditorInit, EditorStoreState } from '@/types/editor-store.types';

export type EditorStore = StoreApi<EditorStoreState>;

export function createEditorStore(init: EditorInit, newId: () => string): EditorStore {
  return createStore<EditorStoreState>()((set, get) => {
    const keepSelection = (scene: Scene, id: string | null) => (findLayer(scene, id) ? id : null);

    const commit = (next: Scene, coalesceKey?: string) => {
      const state = get();
      if (next === state.scene) return;
      const coalesce = coalesceKey !== undefined && coalesceKey === state.coalesceKey;
      set({
        scene: next,
        history: coalesce
          ? { past: state.history.past, future: [] }
          : recordHistory(state.history, state.scene, HISTORY_LIMIT),
        coalesceKey: coalesceKey ?? null,
      });
    };

    return {
      templateId: init.templateId,
      name: init.name,
      savedName: init.name,
      scene: init.scene,
      savedScene: init.scene,
      selectedId: null,
      editingId: null,
      hoveredId: null,
      history: EMPTY_HISTORY,
      coalesceKey: null,
      gestureStart: null,
      guides: [],
      previewing: false,
      sampleValues: {},

      commit,
      updateLayer: (layer, coalesceKey) => commit(replaceLayer(get().scene, layer), coalesceKey),
      setBackground: (fill, coalesceKey) =>
        commit({ ...get().scene, background: fill }, coalesceKey),
      addLayer: (type) => {
        const layer = createLayer(type, get().scene, newId());
        commit(addLayer(get().scene, layer));
        set({ selectedId: layer.id, editingId: layer.type === 'text' ? layer.id : null });
      },
      addUploadedImage: (image, center) => {
        const layer = createUploadedImageLayer(image, get().scene, newId(), center);
        commit(addLayer(get().scene, layer));
        set({ selectedId: layer.id, editingId: null });
      },
      removeLayer: (id) => {
        commit(removeLayer(get().scene, id));
        if (get().selectedId === id) set({ selectedId: null, editingId: null });
      },
      moveLayer: (id, direction) => commit(moveLayer(get().scene, id, direction)),
      nudge: (dx, dy) => {
        const { scene, selectedId } = get();
        const layer = findLayer(scene, selectedId);
        if (!layer) return;
        commit(
          setLayerBox(scene, layer.id, { ...layer, x: layer.x + dx, y: layer.y + dy }),
          `nudge:${layer.id}`,
        );
      },
      select: (id) =>
        set({
          selectedId: id,
          coalesceKey: null,
          editingId: get().editingId === id ? id : null,
        }),
      startEditing: (id) => {
        if (findLayer(get().scene, id)?.type !== 'text') return;
        set({ selectedId: id, editingId: id, coalesceKey: null });
      },
      stopEditing: () => set({ editingId: null, coalesceKey: null }),
      hover: (id) => {
        if (get().hoveredId !== id) set({ hoveredId: id });
      },
      beginGesture: () => set({ gestureStart: get().scene, coalesceKey: null }),
      updateGesture: (layerId, box, guides) =>
        set({ scene: setLayerBox(get().scene, layerId, box), guides }),
      endGesture: () => {
        const { gestureStart, scene, history } = get();
        if (!gestureStart) return;
        set({
          gestureStart: null,
          guides: [],
          history:
            gestureStart === scene ? history : recordHistory(history, gestureStart, HISTORY_LIMIT),
        });
      },
      undo: () => {
        const state = get();
        if (state.gestureStart) return;
        const step = undoHistory(state.history, state.scene);
        if (!step) return;
        set({
          ...step,
          coalesceKey: null,
          editingId: null,
          selectedId: keepSelection(step.scene, state.selectedId),
        });
      },
      redo: () => {
        const state = get();
        if (state.gestureStart) return;
        const step = redoHistory(state.history, state.scene);
        if (!step) return;
        set({
          ...step,
          coalesceKey: null,
          editingId: null,
          selectedId: keepSelection(step.scene, state.selectedId),
        });
      },
      setName: (name) => set({ name }),
      markSaved: (templateId, scene, name) =>
        set({ templateId, savedScene: scene, savedName: name }),
      setPreviewing: (previewing) => set({ previewing }),
      setSampleValue: (name, value) =>
        set({ sampleValues: { ...get().sampleValues, [name]: value } }),
    };
  });
}
