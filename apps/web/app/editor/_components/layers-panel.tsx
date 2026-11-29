'use client';

import type { ReactNode } from 'react';
import { useEditorStore } from '@/hooks/use-editor-store';
import { layerLabel } from '@/lib/editor/layer-factory.util';

export function LayersPanel() {
  const layers = useEditorStore((state) => state.scene.layers);
  const selectedId = useEditorStore((state) => state.selectedId);
  const select = useEditorStore((state) => state.select);
  const updateLayer = useEditorStore((state) => state.updateLayer);
  const moveLayer = useEditorStore((state) => state.moveLayer);
  const removeLayer = useEditorStore((state) => state.removeLayer);
  const topFirst = [...layers].reverse();

  return (
    <section aria-label="Layers" className="flex flex-col gap-2">
      <h2 className="text-sm font-semibold text-neutral-200">Layers</h2>
      {topFirst.length === 0 && <p className="text-xs text-neutral-500">No layers yet.</p>}
      <ul className="flex flex-col gap-1">
        {topFirst.map((layer, index) => {
          const label = layerLabel(layer);
          const selected = layer.id === selectedId;
          return (
            <li
              key={layer.id}
              className={`group flex items-center gap-1 rounded px-1 ${selected ? 'bg-sky-900/50' : 'hover:bg-neutral-800'}`}
            >
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => select(layer.id)}
                className={`min-w-0 flex-1 truncate py-1 text-left text-sm ${layer.visible ? 'text-neutral-200' : 'text-neutral-500 line-through'}`}
              >
                <span className="mr-2 text-xs uppercase text-neutral-500">{layer.type}</span>
                {label}
                {layer.type !== 'rect' && layer.field && (
                  <span
                    role="img"
                    title="Changes per card"
                    aria-label="Changes per card"
                    className="ml-2 inline-block h-1.5 w-1.5 rounded-full bg-sky-400 align-middle"
                  />
                )}
              </button>
              <IconButton
                label={`${layer.visible ? 'Hide' : 'Show'} ${label}`}
                onClick={() => updateLayer({ ...layer, visible: !layer.visible })}
              >
                {layer.visible ? '◉' : '○'}
              </IconButton>
              <IconButton
                label={`Move ${label} up`}
                disabled={index === 0}
                onClick={() => moveLayer(layer.id, 'up')}
              >
                ↑
              </IconButton>
              <IconButton
                label={`Move ${label} down`}
                disabled={index === topFirst.length - 1}
                onClick={() => moveLayer(layer.id, 'down')}
              >
                ↓
              </IconButton>
              <IconButton label={`Delete ${label}`} onClick={() => removeLayer(layer.id)}>
                ×
              </IconButton>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function IconButton({
  label,
  onClick,
  disabled,
  children,
}: {
  label: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      disabled={disabled}
      onClick={onClick}
      className="rounded px-1.5 py-0.5 text-xs text-neutral-400 hover:bg-neutral-700 hover:text-neutral-100 disabled:opacity-30"
    >
      {children}
    </button>
  );
}
