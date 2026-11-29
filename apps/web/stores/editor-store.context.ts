import { createContext } from 'react';
import type { EditorStore } from '@/stores/editor-store';

export const EditorStoreContext = createContext<EditorStore | null>(null);
