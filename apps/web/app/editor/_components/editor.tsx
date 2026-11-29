'use client';

import { useEffect, useEffectEvent, useState } from 'react';
import { useCopyCardLink } from '@/hooks/use-copy-card-link';
import { useEditorStoreApi } from '@/hooks/use-editor-store';
import { useEditorShortcuts } from '@/hooks/use-editor-shortcuts';
import { useImageUpload } from '@/hooks/use-image-upload';
import { firstImageFile } from '@/lib/editor/image-file.util';
import { isEditableTarget } from '@/lib/editor/keyboard.util';
import { useSaveTemplate } from '@/hooks/use-save-template';
import { createEditorStore } from '@/stores/editor-store';
import { EditorStoreContext } from '@/stores/editor-store.context';
import type { EditorInit } from '@/types/editor-store.types';
import type { Point } from '@/types/editor.types';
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
  const store = useEditorStoreApi();
  const { save, saving, error } = useSaveTemplate();
  const { upload, uploading } = useImageUpload();
  const { copy, copying } = useCopyCardLink();
  const handleSave = () => {
    if (signedIn) save();
  };
  useEditorShortcuts(handleSave);

  const addImageFile = async (file: File, at?: Point) => {
    if (!signedIn) return;
    const image = await upload(file);
    if (image) store.getState().addUploadedImage(image, at);
  };

  const handlePaste = useEffectEvent((event: ClipboardEvent) => {
    if (isEditableTarget(event.target)) return;
    const file = firstImageFile(event.clipboardData?.files);
    if (!file) return;
    event.preventDefault();
    void addImageFile(file);
  });

  useEffect(() => {
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, []);

  return (
    <div className="flex h-dvh flex-col bg-background text-foreground">
      <Toolbar
        signedIn={signedIn}
        onSave={handleSave}
        saving={saving}
        onPickImage={(file) => void addImageFile(file)}
        uploading={uploading}
        onCopyLink={copy}
        copying={copying}
      />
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
          <EditorCanvas
            onDropImage={signedIn ? (file, at) => void addImageFile(file, at) : undefined}
          />
        </main>
        <aside className="flex flex-col gap-6 overflow-y-auto border-l p-3">
          <PropertiesPanel />
          <FieldsPanel />
        </aside>
      </div>
    </div>
  );
}
