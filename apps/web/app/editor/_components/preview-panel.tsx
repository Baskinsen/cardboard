'use client';

import { listPlaceholders } from '@cardboard/scene/placeholders';
import { useEditorStore } from '@/hooks/use-editor-store';
import { TextField } from './fields/text-field';

export function PreviewPanel() {
  const scene = useEditorStore((state) => state.scene);
  const previewing = useEditorStore((state) => state.previewing);
  const sampleValues = useEditorStore((state) => state.sampleValues);
  const setPreviewing = useEditorStore((state) => state.setPreviewing);
  const setSampleValue = useEditorStore((state) => state.setSampleValue);
  const names = listPlaceholders(scene);

  return (
    <section aria-label="Preview" className="flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-200">Preview</h2>
        <label className="flex items-center gap-2 text-xs text-neutral-300">
          <input
            type="checkbox"
            checked={previewing}
            onChange={(event) => setPreviewing(event.target.checked)}
          />
          Show sample values
        </label>
      </div>
      {names.length === 0 ? (
        <p className="text-xs text-neutral-500">
          No placeholders. Type <code className="text-neutral-300">{'{{title}}'}</code> in a text
          layer to add one.
        </p>
      ) : (
        names.map((name) => (
          <TextField
            key={name}
            label={`{{${name}}}`}
            value={sampleValues[name] ?? ''}
            onChange={(value) => setSampleValue(name, value)}
          />
        ))
      )}
    </section>
  );
}
