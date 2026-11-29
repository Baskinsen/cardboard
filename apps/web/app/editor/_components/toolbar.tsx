'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { SignInButton } from '@/app/components/auth-buttons';
import { useEditorStore } from '@/hooks/use-editor-store';

interface ToolbarProps {
  readonly signedIn: boolean;
  readonly onSave: () => void;
  readonly saving: boolean;
}

export function Toolbar({ signedIn, onSave, saving }: ToolbarProps) {
  const name = useEditorStore((state) => state.name);
  const setName = useEditorStore((state) => state.setName);
  const addLayer = useEditorStore((state) => state.addLayer);
  const undo = useEditorStore((state) => state.undo);
  const redo = useEditorStore((state) => state.redo);
  const canUndo = useEditorStore((state) => state.history.past.length > 0);
  const canRedo = useEditorStore((state) => state.history.future.length > 0);
  const unsaved = useEditorStore(
    (state) =>
      state.scene !== state.savedScene || state.name !== state.savedName || !state.templateId,
  );

  return (
    <header className="flex flex-wrap items-center gap-2 border-b border-neutral-800 px-4 py-2">
      <Link href="/" className="mr-2 text-sm font-semibold text-neutral-100">
        Cardboard
      </Link>
      <input
        aria-label="Card name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="w-48 rounded border border-transparent bg-transparent px-2 py-1 text-sm text-neutral-200 hover:border-neutral-700 focus:border-sky-500 focus:outline-none"
      />
      <div className="mx-2 h-5 w-px bg-neutral-800" />
      <ToolButton onClick={() => addLayer('text')}>Text</ToolButton>
      <ToolButton onClick={() => addLayer('rect')}>Rectangle</ToolButton>
      <ToolButton onClick={() => addLayer('image')}>Image</ToolButton>
      <div className="mx-2 h-5 w-px bg-neutral-800" />
      <ToolButton onClick={undo} disabled={!canUndo}>
        Undo
      </ToolButton>
      <ToolButton onClick={redo} disabled={!canRedo}>
        Redo
      </ToolButton>
      <div className="ml-auto flex items-center gap-3">
        <span role="status" className="text-xs text-neutral-500">
          {saving ? 'Saving…' : unsaved ? 'Unsaved changes' : 'Saved'}
        </span>
        {signedIn ? (
          <button
            type="button"
            onClick={onSave}
            disabled={saving}
            className="rounded bg-sky-600 px-3 py-1 text-sm font-medium text-white hover:bg-sky-500 disabled:opacity-50"
          >
            Save
          </button>
        ) : (
          <SignInButton callbackURL="/editor" />
        )}
      </div>
    </header>
  );
}

function ToolButton({
  onClick,
  disabled,
  children,
}: {
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="rounded px-2 py-1 text-sm text-neutral-300 hover:bg-neutral-800 hover:text-neutral-100 disabled:opacity-40"
    >
      {children}
    </button>
  );
}
