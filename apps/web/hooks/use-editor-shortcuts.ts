import { useEffect, useEffectEvent } from 'react';
import { NUDGE_STEP, NUDGE_STEP_LARGE } from '@/constants/editor.constants';
import { useEditorStoreApi } from '@/hooks/use-editor-store';
import { isEditableTarget } from '@/lib/editor/keyboard.util';

export function useEditorShortcuts(onSave: () => void): void {
  const store = useEditorStoreApi();

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    const state = store.getState();
    const mod = event.metaKey || event.ctrlKey;
    const key = event.key.toLowerCase();

    if (mod && key === 's') {
      event.preventDefault();
      onSave();
      return;
    }
    if (isEditableTarget(event.target)) return;

    if (mod && key === 'z') {
      event.preventDefault();
      if (event.shiftKey) state.redo();
      else state.undo();
      return;
    }
    if (mod && key === 'y') {
      event.preventDefault();
      state.redo();
      return;
    }
    if (key === 'escape') {
      state.select(null);
      return;
    }
    if (!state.selectedId) return;
    if (key === 'enter') {
      event.preventDefault();
      state.startEditing(state.selectedId);
      return;
    }
    if (key === 'delete' || key === 'backspace') {
      event.preventDefault();
      state.removeLayer(state.selectedId);
      return;
    }
    const step = event.shiftKey ? NUDGE_STEP_LARGE : NUDGE_STEP;
    const moves: Record<string, readonly [number, number]> = {
      arrowleft: [-step, 0],
      arrowright: [step, 0],
      arrowup: [0, -step],
      arrowdown: [0, step],
    };
    const move = moves[key];
    if (move) {
      event.preventDefault();
      state.nudge(move[0], move[1]);
    }
  });

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);
}
