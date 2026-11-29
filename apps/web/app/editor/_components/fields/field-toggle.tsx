'use client';

import type { LayerField } from '@cardboard/scene/types';
import { toFieldKey } from '@cardboard/scene/fields';
import { useId, useState } from 'react';

interface FieldToggleProps {
  readonly field: LayerField | undefined;
  readonly kind: 'text' | 'image';
  readonly suggestedKey: () => string;
  readonly onChange: (field: LayerField | undefined) => void;
}

export function FieldToggle({ field, kind, suggestedKey, onChange }: FieldToggleProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);

  const handleName = (text: string) => {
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
        Changes per card
      </label>
      <p className="text-xs text-neutral-500">
        {field
          ? `Each card can set its own ${kind === 'text' ? 'text' : 'image'} here. If it doesn't, this ${kind === 'text' ? 'text' : 'image'} is used.`
          : `Turn on for content that differs from card to card, like a post title.`}
      </p>
      {field && (
        <label htmlFor={id} className="flex flex-col gap-1 text-xs text-neutral-400">
          Field name
          <input
            id={id}
            value={draft ?? field.key.replace(/_/g, ' ')}
            onChange={(event) => handleName(event.target.value)}
            onBlur={() => setDraft(null)}
            className="w-full rounded border border-neutral-700 bg-neutral-900 px-2 py-1 text-sm text-neutral-100 focus:border-sky-500 focus:outline-none"
          />
        </label>
      )}
    </div>
  );
}
