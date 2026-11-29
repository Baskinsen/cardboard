'use client';

import { toFieldKey } from '@cardboard/scene/fields';
import type { LayerField } from '@cardboard/scene/types';
import { useId, useState } from 'react';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

interface FieldToggleProps {
  readonly field: LayerField | undefined;
  readonly kind: 'text' | 'image';
  readonly suggestedKey: () => string;
  readonly onChange: (field: LayerField | undefined) => void;
}

export function FieldToggle({ field, kind, suggestedKey, onChange }: FieldToggleProps) {
  const switchId = useId();
  const nameId = useId();
  const [draft, setDraft] = useState<string | null>(null);
  const noun = kind === 'text' ? 'text' : 'image';

  const handleName = (text: string) => {
    const key = toFieldKey(text);
    setDraft(text);
    if (key) onChange({ key });
  };

  return (
    <div className="flex flex-col gap-2 rounded-lg border p-3">
      <div className="flex items-center justify-between gap-2">
        <Label htmlFor={switchId}>Changes per card</Label>
        <Switch
          id={switchId}
          checked={field !== undefined}
          onCheckedChange={(checked) => onChange(checked ? { key: suggestedKey() } : undefined)}
        />
      </div>
      <p className="text-xs text-muted-foreground">
        {field
          ? `Each card can set its own ${noun} here. If it doesn't, this ${noun} is used.`
          : 'Turn on for content that differs from card to card, like a post title.'}
      </p>
      {field && (
        <div className="flex flex-col gap-1.5">
          <Label htmlFor={nameId} className="text-xs text-muted-foreground">
            Field name
          </Label>
          <Input
            id={nameId}
            value={draft ?? field.key.replace(/_/g, ' ')}
            onChange={(event) => handleName(event.target.value)}
            onBlur={() => setDraft(null)}
            className="h-8"
          />
        </div>
      )}
    </div>
  );
}
