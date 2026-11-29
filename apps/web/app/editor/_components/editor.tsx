'use client';

import { useState } from 'react';
import { useEditorShortcuts } from '@/hooks/use-editor-shortcuts';
import { useSaveTemplate } from '@/hooks/use-save-template';
import { createEditorStore } from '@/stores/editor-store';
import { EditorStoreContext } from '@/stores/editor-store.context';
import type { EditorInit } from '@/types/editor-store.types';
import { EditorCanvas } from './editor-canvas';
import { FieldsPanel } from './fields-panel';
import { LayersPanel } from './layers-panel';
import { PropertiesPanel } from './properties-panel';
import { Toolbar } from './toolbar';

interface EditorProps {
  readonly init: EditorInit;
  readonly signedIn: boolean;
}

export function Editor({ init, signedIn }: EditorProps) {
  const [store] = useState(() => createEditorStore(init, () => crypto.randomUUID()));
  return (
    <EditorStoreContext value={store}>
      <EditorShell signedIn={signedIn} />
    </EditorStoreContext>
  );
}

function EditorShell({ signedIn }: { signedIn: boolean }) {
  const { save, saving, error } = useSaveTemplate();
  const handleSave = () => {
    if (signedIn) save();
  };
  useEditorShortcuts(handleSave);

  return (
    <div className="flex h-dvh flex-col bg-background text-foreground">
      <Toolbar signedIn={signedIn} onSave={handleSave} saving={saving} />
      {error && (
        <p
          role="alert"
          className="border-b border-destructive/40 bg-destructive/10 px-4 py-2 text-sm whitespace-pre-wrap text-destructive"
        >
          {error}
        </p>
      )}
      <div className="grid min-h-0 flex-1 grid-cols-[15rem_1fr_19rem]">
        <aside className="overflow-y-auto border-r p-3">
          <LayersPanel />
        </aside>
        <main className="flex min-w-0 items-center justify-center overflow-auto bg-muted/30 p-8">
          <EditorCanvas />
        </main>
        <aside className="flex flex-col gap-6 overflow-y-auto border-l p-3">
          <PropertiesPanel />
          <FieldsPanel />
        </aside>
      </div>
    </div>
  );
}
