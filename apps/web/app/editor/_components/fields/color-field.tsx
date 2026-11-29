'use client';

import { HEX_COLOR_PATTERN } from '@cardboard/scene/constants';
import { useId, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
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
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={id} className="text-xs text-muted-foreground">
        {label}
      </Label>
      <div className="flex gap-2">
        <input
          type="color"
          aria-label={`${label} picker`}
          value={toPickerColor(value)}
          onChange={(event) => onChange(event.target.value)}
          className="h-8 w-9 shrink-0 cursor-pointer rounded-md border border-input bg-transparent p-0.5"
        />
        <Input
          id={id}
          value={draft ?? value}
          onChange={(event) => handleText(event.target.value)}
          onBlur={() => setDraft(null)}
          className="h-8"
        />
      </div>
    </div>
  );
}
