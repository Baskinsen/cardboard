'use client';

import { ImageIcon, Link2, Redo2, Square, Type, Undo2 } from 'lucide-react';
import { useRef } from 'react';
import Link from 'next/link';
import { SignInButton } from '@/app/components/auth-buttons';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useEditorStore } from '@/hooks/use-editor-store';

interface ToolbarProps {
  readonly signedIn: boolean;
  readonly onSave: () => void;
  readonly saving: boolean;
  readonly onPickImage: (file: File) => void;
  readonly uploading: boolean;
  readonly onCopyLink: () => void;
  readonly copying: boolean;
}

export function Toolbar({
  signedIn,
  onSave,
  saving,
  onPickImage,
  uploading,
  onCopyLink,
  copying,
}: ToolbarProps) {
  const fileInput = useRef<HTMLInputElement>(null);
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
      <Button
        variant="ghost"
        size="sm"
        disabled={uploading}
        onClick={() => (signedIn ? fileInput.current?.click() : addLayer('image'))}
      >
        <ImageIcon />
        {uploading ? 'Uploading…' : 'Image'}
      </Button>
      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        aria-label="Upload image"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) onPickImage(file);
        }}
      />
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
        {signedIn && (
          <Tooltip>
            <TooltipTrigger asChild>
              <span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onCopyLink}
                  disabled={copying || unsaved}
                >
                  <Link2 />
                  Copy image link
                </Button>
              </span>
            </TooltipTrigger>
            <TooltipContent>
              {unsaved ? 'Save to get a link' : 'Copy a link that renders this card as an image'}
            </TooltipContent>
          </Tooltip>
        )}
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
