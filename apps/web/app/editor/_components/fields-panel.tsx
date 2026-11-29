'use client';

import { listFields } from '@cardboard/scene/fields';
import { useEditorStore } from '@/hooks/use-editor-store';
import { TextField } from './fields/text-field';

export function FieldsPanel() {
  const scene = useEditorStore((state) => state.scene);
  const previewing = useEditorStore((state) => state.previewing);
  const sampleValues = useEditorStore((state) => state.sampleValues);
  const setPreviewing = useEditorStore((state) => state.setPreviewing);
  const setSampleValue = useEditorStore((state) => state.setSampleValue);
  const fields = listFields(scene);

  return (
    <section aria-label="URL fields" className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-200">URL fields</h2>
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
          Turn on <span className="text-neutral-300">Fill from URL</span> for a text or image layer
          to change it per render, for example a blog post title.
        </p>
      ) : (
        <>
          <p className="text-xs text-neutral-500">
            Try values here. Empty fields use the layer&apos;s own text or image.
          </p>
          {fields.map((field) => (
            <TextField
              key={field.key}
              label={`?${field.key}=`}
              value={sampleValues[field.key] ?? ''}
              placeholder={field.defaultValue || (field.type === 'image' ? 'Image URL' : '')}
              onChange={(value) => setSampleValue(field.key, value)}
            />
          ))}
        </>
      )}
    </section>
  );
}
