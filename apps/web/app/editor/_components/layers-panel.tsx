'use client';

import { ArrowDown, ArrowUp, Eye, EyeOff, ImageIcon, Square, Trash2, Type } from 'lucide-react';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { useEditorStore } from '@/hooks/use-editor-store';
import { layerLabel } from '@/lib/editor/layer-factory.util';
import { cn } from '@/lib/utils';

const LAYER_ICONS = { text: Type, rect: Square, image: ImageIcon } as const;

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
      <h2 className="text-sm font-semibold">Layers</h2>
      {topFirst.length === 0 && <p className="text-xs text-muted-foreground">No layers yet.</p>}
      <ul className="flex flex-col gap-0.5">
        {topFirst.map((layer, index) => {
          const label = layerLabel(layer);
          const selected = layer.id === selectedId;
          const Icon = LAYER_ICONS[layer.type];
          return (
            <li
              key={layer.id}
              className={cn(
                'group flex items-center gap-0.5 rounded-md pl-1',
                selected ? 'bg-accent' : 'hover:bg-accent/50',
              )}
            >
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => select(layer.id)}
                className={cn(
                  'flex min-w-0 flex-1 items-center gap-2 py-1.5 text-left text-sm',
                  !layer.visible && 'text-muted-foreground line-through',
                )}
              >
                <Icon className="size-3.5 shrink-0 text-muted-foreground" />
                <span className="truncate">{label}</span>
                {layer.type !== 'rect' && layer.field && (
                  <span
                    role="img"
                    title="Changes per card"
                    aria-label="Changes per card"
                    className="size-1.5 shrink-0 rounded-full bg-sky-400"
                  />
                )}
              </button>
              <LayerAction
                label={`${layer.visible ? 'Hide' : 'Show'} ${label}`}
                onClick={() => updateLayer({ ...layer, visible: !layer.visible })}
              >
                {layer.visible ? <Eye /> : <EyeOff />}
              </LayerAction>
              <LayerAction
                label={`Move ${label} up`}
                disabled={index === 0}
                onClick={() => moveLayer(layer.id, 'up')}
              >
                <ArrowUp />
              </LayerAction>
              <LayerAction
                label={`Move ${label} down`}
                disabled={index === topFirst.length - 1}
                onClick={() => moveLayer(layer.id, 'down')}
              >
                <ArrowDown />
              </LayerAction>
              <LayerAction label={`Delete ${label}`} onClick={() => removeLayer(layer.id)}>
                <Trash2 />
              </LayerAction>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

function LayerAction({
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
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          variant="ghost"
          size="icon-xs"
          aria-label={label}
          disabled={disabled}
          onClick={onClick}
          className="text-muted-foreground hover:text-foreground"
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent>{label}</TooltipContent>
    </Tooltip>
  );
}
