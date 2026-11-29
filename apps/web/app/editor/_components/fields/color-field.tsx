'use client';

import { HEX_COLOR_PATTERN } from '@cardboard/scene/constants';
import { useId, useState } from 'react';
import { toPickerColor } from '@/lib/editor/color.util';

interface ColorFieldProps {
  readonly label: string;
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function ColorField({ label, value, onChange }: ColorFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);

  const handleText = (text: string) => {
    setDraft(text);
    if (HEX_COLOR_PATTERN.test(text)) onChange(text);
  };

  return (
    <div className="flex flex-col gap-1 text-xs text-neutral-400">
      <label htmlFor={id}>{label}</label>
      <div className="flex gap-2">
        <input
          type="color"
          aria-label={`${label} picker`}
          value={toPickerColor(value)}
          onChange={(event) => onChange(event.target.value)}
          className="h-7 w-9 cursor-pointer rounded border border-neutral-700 bg-neutral-900"
        />
        <input
          id={id}
          type="text"
          value={draft ?? value}
          onChange={(event) => handleText(event.target.value)}
          onBlur={() => setDraft(null)}
          className="w-full rounded border border-neutral-700 bg-neutral-900 px-2 py-1 font-mono text-sm text-neutral-100 focus:border-sky-500 focus:outline-none"
        />
      </div>
    </div>
  );
}
