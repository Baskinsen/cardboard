'use client';

import type { LayerField } from '@cardboard/scene/types';
import { toFieldKey } from '@cardboard/scene/fields';
import { useId, useState } from 'react';

interface FieldToggleProps {
  readonly field: LayerField | undefined;
  readonly suggestedKey: () => string;
  readonly onChange: (field: LayerField | undefined) => void;
}

export function FieldToggle({ field, suggestedKey, onChange }: FieldToggleProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);

  const handleKey = (text: string) => {
    const key = toFieldKey(text);
    setDraft(text);
    if (key) onChange({ key });
  };

  return (
    <div className="flex flex-col gap-2 rounded border border-neutral-800 p-2">
      <label className="flex items-center gap-2 text-xs text-neutral-200">
        <input
          type="checkbox"
          checked={field !== undefined}
          onChange={(event) => onChange(event.target.checked ? { key: suggestedKey() } : undefined)}
        />
        Fill from URL
      </label>
      {field && (
        <label htmlFor={id} className="flex flex-col gap-1 text-xs text-neutral-400">
          URL key
          <div className="flex items-center rounded border border-neutral-700 bg-neutral-900 px-2 focus-within:border-sky-500">
            <span className="font-mono text-sm text-neutral-500">?</span>
            <input
              id={id}
              value={draft ?? field.key}
              onChange={(event) => handleKey(event.target.value)}
              onBlur={() => setDraft(null)}
              className="w-full bg-transparent py-1 font-mono text-sm text-neutral-100 focus:outline-none"
            />
            <span className="font-mono text-sm text-neutral-500">=…</span>
          </div>
          <span className="text-neutral-500">
            Renders replace this layer with the URL&apos;s <code>?{field.key}=</code> value. Without
            it, the layer shows what you typed.
          </span>
        </label>
      )}
    </div>
  );
}
