'use client';

import { fontFaceName } from '@cardboard/fonts/face-name';
import type { KeyboardEvent } from 'react';
import { useEditorStore } from '@/hooks/use-editor-store';
import { findLayer } from '@/lib/editor/scene-edit.util';

export function TextEditOverlay() {
  const layer = useEditorStore((state) => findLayer(state.scene, state.editingId));
  const sceneWidth = useEditorStore((state) => state.scene.width);
  const sceneHeight = useEditorStore((state) => state.scene.height);
  const updateLayer = useEditorStore((state) => state.updateLayer);
  const stopEditing = useEditorStore((state) => state.stopEditing);

  if (!layer || layer.type !== 'text') return null;

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Escape' || (event.key === 'Enter' && !event.shiftKey)) {
      event.preventDefault();
      event.currentTarget.blur();
    }
  };

  const percent = (value: number, total: number) => `${(value / total) * 100}%`;

  return (
    <textarea
      aria-label="Edit text"
      autoFocus
      value={layer.text}
      onChange={(event) => updateLayer({ ...layer, text: event.target.value }, `${layer.id}:text`)}
      onFocus={(event) => event.currentTarget.select()}
      onBlur={stopEditing}
      onKeyDown={handleKeyDown}
      spellCheck={false}
      className="absolute resize-none overflow-hidden border-0 bg-transparent p-0 outline outline-2 outline-sky-400"
      style={{
        left: percent(layer.x, sceneWidth),
        top: percent(layer.y, sceneHeight),
        width: percent(layer.width, sceneWidth),
        height: percent(layer.height, sceneHeight),
        fontFamily: `"${fontFaceName(layer.fontFamily, layer.fontWeight)}"`,
        fontSize: `${(layer.fontSize / sceneWidth) * 100}cqw`,
        lineHeight: layer.lineHeight,
        color: layer.color,
        opacity: layer.opacity,
        textAlign: layer.align,
        caretColor: layer.color,
      }}
    />
  );
}
