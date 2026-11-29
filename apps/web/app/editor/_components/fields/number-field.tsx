'use client';

import { useId, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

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
    onChange(Math.min(max ?? Infinity, Math.max(min ?? -Infinity, parsed)));
  };

  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs text-muted-foreground">
        {label}
      </Label>
      <Input
        id={id}
        type="number"
        inputMode="decimal"
        value={draft ?? String(Math.round(value * 100) / 100)}
        min={min}
        max={max}
        step={step}
        onChange={(event) => handleChange(event.target.value)}
        onBlur={() => setDraft(null)}
        className="h-8"
      />
    </div>
  );
}
