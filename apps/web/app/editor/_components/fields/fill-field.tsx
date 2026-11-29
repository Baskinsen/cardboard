'use client';

import type { Fill } from '@cardboard/scene/types';
import { Plus, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { gradientFromColor, solidFromFill } from '@/lib/editor/color.util';
import { ColorField } from './color-field';
import { NumberField } from './number-field';
import { SelectField } from './select-field';

interface FillFieldProps {
  readonly label: string;
  readonly fill: Fill;
  readonly onChange: (fill: Fill) => void;
}

const FILL_TYPES = [
  { value: 'solid', label: 'Solid' },
  { value: 'linear-gradient', label: 'Linear gradient' },
] as const;

export function FillField({ label, fill, onChange }: FillFieldProps) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="mb-1 text-sm font-medium">{label}</legend>
      <SelectField
        label="Type"
        value={fill.type}
        options={FILL_TYPES}
        onChange={(type) =>
          onChange(type === 'solid' ? solidFromFill(fill) : gradientFromColor(fill))
        }
      />
      {fill.type === 'solid' ? (
        <ColorField
          label="Colour"
          value={fill.color}
          onChange={(color) => onChange({ ...fill, color })}
        />
      ) : (
        <>
          <NumberField
            label="Angle (deg)"
            value={fill.angle}
            onChange={(angle) => onChange({ ...fill, angle })}
          />
          {fill.stops.map((stop, index) => (
            <div key={index} className="grid grid-cols-[1fr_5rem_auto] items-end gap-2">
              <ColorField
                label={`Stop ${index + 1}`}
                value={stop.color}
                onChange={(color) =>
                  onChange({
                    ...fill,
                    stops: fill.stops.map((s, i) => (i === index ? { ...s, color } : s)),
                  })
                }
              />
              <NumberField
                label="At %"
                value={stop.offset * 100}
                min={0}
                max={100}
                onChange={(percent) =>
                  onChange({
                    ...fill,
                    stops: fill.stops.map((s, i) =>
                      i === index ? { ...s, offset: percent / 100 } : s,
                    ),
                  })
                }
              />
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                aria-label={`Remove stop ${index + 1}`}
                disabled={fill.stops.length <= 2}
                onClick={() =>
                  onChange({ ...fill, stops: fill.stops.filter((_, i) => i !== index) })
                }
              >
                <X />
              </Button>
            </div>
          ))}
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() =>
              onChange({
                ...fill,
                stops: [...fill.stops, { offset: 1, color: fill.stops.at(-1)?.color ?? '#ffffff' }],
              })
            }
            className="self-start"
          >
            <Plus />
            Add stop
          </Button>
        </>
      )}
    </fieldset>
  );
}
