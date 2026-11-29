'use client';

import { listFields } from '@cardboard/scene/fields';
import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';
import { useEditorStore } from '@/hooks/use-editor-store';
import { layerLabel } from '@/lib/editor/layer-factory.util';
import { findLayer } from '@/lib/editor/scene-edit.util';
import { TextField } from './fields/text-field';

export function FieldsPanel() {
  const scene = useEditorStore((state) => state.scene);
  const previewing = useEditorStore((state) => state.previewing);
  const sampleValues = useEditorStore((state) => state.sampleValues);
  const setPreviewing = useEditorStore((state) => state.setPreviewing);
  const setSampleValue = useEditorStore((state) => state.setSampleValue);
  const fields = listFields(scene);

  return (
    <section aria-label="Card fields" className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold">Card fields</h2>
        {fields.length > 0 && (
          <div className="flex items-center gap-2">
            <Label htmlFor="card-fields-preview" className="text-xs">
              Preview
            </Label>
            <Switch
              id="card-fields-preview"
              size="sm"
              checked={previewing}
              onCheckedChange={setPreviewing}
            />
          </div>
        )}
      </div>
      {fields.length === 0 ? (
        <p className="text-xs text-muted-foreground">
          Nothing changes per card yet. Select a text or image layer and turn on{' '}
          <span className="text-foreground">Changes per card</span>.
        </p>
      ) : (
        <>
          <p className="text-xs text-muted-foreground">
            Try out content for one card. Leave a field empty to keep what&apos;s on the canvas.
          </p>
          {fields.map((field) => {
            const layer = findLayer(scene, field.layerId);
            return (
              <TextField
                key={field.key}
                label={layer ? layerLabel(layer) : field.key}
                value={sampleValues[field.key] ?? ''}
                placeholder={field.type === 'image' ? 'Paste an image link' : field.defaultValue}
                onChange={(value) => setSampleValue(field.key, value)}
              />
            );
          })}
        </>
      )}
    </section>
  );
}
