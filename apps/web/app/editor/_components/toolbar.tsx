'use client';

import { ImageIcon, Redo2, Square, Type, Undo2 } from 'lucide-react';
import Link from 'next/link';
import { SignInButton } from '@/app/components/auth-buttons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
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
    <header className="flex flex-wrap items-center gap-2 border-b px-4 py-2">
      <Link href="/" className="mr-2 text-sm font-semibold">
        Cardboard
      </Link>
      <Input
        aria-label="Card name"
        value={name}
        onChange={(event) => setName(event.target.value)}
        className="h-8 w-48 border-transparent bg-transparent shadow-none hover:border-input dark:bg-transparent"
      />
      <Separator orientation="vertical" className="mx-1 h-5!" />
      <Button variant="ghost" size="sm" onClick={() => addLayer('text')}>
        <Type />
        Text
      </Button>
      <Button variant="ghost" size="sm" onClick={() => addLayer('rect')}>
        <Square />
        Rectangle
      </Button>
      <Button variant="ghost" size="sm" onClick={() => addLayer('image')}>
        <ImageIcon />
        Image
      </Button>
      <Separator orientation="vertical" className="mx-1 h-5!" />
      <Button variant="ghost" size="sm" onClick={undo} disabled={!canUndo}>
        <Undo2 />
        Undo
      </Button>
      <Button variant="ghost" size="sm" onClick={redo} disabled={!canRedo}>
        <Redo2 />
        Redo
      </Button>
      <div className="ml-auto flex items-center gap-3">
        <span role="status" className="text-xs text-muted-foreground">
          {saving ? 'Saving…' : unsaved ? 'Unsaved changes' : 'Saved'}
        </span>
        {signedIn ? (
          <Button size="sm" onClick={onSave} disabled={saving}>
            Save
          </Button>
        ) : (
          <SignInButton callbackURL="/editor" />
        )}
      </div>
    </header>
  );
}
