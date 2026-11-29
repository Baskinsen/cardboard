'use client';

import { listFields } from '@cardboard/scene/fields';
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
        <h2 className="text-sm font-semibold text-neutral-200">Card fields</h2>
        {fields.length > 0 && (
          <label className="flex items-center gap-2 text-xs text-neutral-300">
            <input
              type="checkbox"
              checked={previewing}
              onChange={(event) => setPreviewing(event.target.checked)}
            />
            Preview
          </label>
        )}
      </div>
      {fields.length === 0 ? (
        <p className="text-xs text-neutral-500">
          Nothing changes per card yet. Select a text or image layer and turn on{' '}
          <span className="text-neutral-300">Changes per card</span>.
        </p>
      ) : (
        <>
          <p className="text-xs text-neutral-500">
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
