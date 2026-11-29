'use client';

import { useId, useState } from 'react';

interface NumberFieldProps {
  readonly label: string;
  readonly value: number;
  readonly onChange: (value: number) => void;
  readonly min?: number;
  readonly max?: number;
  readonly step?: number;
}

export function NumberField({ label, value, onChange, min, max, step = 1 }: NumberFieldProps) {
  const id = useId();
  const [draft, setDraft] = useState<string | null>(null);

  const handleChange = (text: string) => {
    setDraft(text);
    const parsed = Number(text);
    if (text.trim() === '' || !Number.isFinite(parsed)) return;
    const clamped = Math.min(max ?? Infinity, Math.max(min ?? -Infinity, parsed));
    onChange(clamped);
  };

  return (
    <label htmlFor={id} className="flex flex-col gap-1 text-xs text-neutral-400">
      {label}
      <input
        id={id}
        type="number"
        inputMode="decimal"
        value={draft ?? String(Math.round(value * 100) / 100)}
        min={min}
        max={max}
        step={step}
        onChange={(event) => handleChange(event.target.value)}
        onBlur={() => setDraft(null)}
        className="w-full rounded border border-neutral-700 bg-neutral-900 px-2 py-1 text-sm text-neutral-100 focus:border-sky-500 focus:outline-none"
      />
    </label>
  );
}
