import { use } from 'react';
import { useStore } from 'zustand';
import type { EditorStore } from '@/stores/editor-store';
import { EditorStoreContext } from '@/stores/editor-store.context';
import type { EditorStoreState } from '@/types/editor-store.types';

export function useEditorStoreApi(): EditorStore {
  const store = use(EditorStoreContext);
  if (!store) throw new Error('useEditorStoreApi must be used inside <Editor>');
  return store;
}

export function useEditorStore<T>(selector: (state: EditorStoreState) => T): T {
  return useStore(useEditorStoreApi(), selector);
}
