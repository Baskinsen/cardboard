'use client';

import { FONT_FAMILIES, FONT_WEIGHTS } from '@cardboard/fonts/manifest';
import { uniqueFieldKey } from '@cardboard/scene/fields';
import type { ImageLayer, Layer, RectLayer, Scene, TextLayer } from '@cardboard/scene/types';
import { useEditorStore } from '@/hooks/use-editor-store';
import { layerLabel } from '@/lib/editor/layer-factory.util';
import { findLayer } from '@/lib/editor/scene-edit.util';
import { FillField } from './fields/fill-field';
import { NumberField } from './fields/number-field';
import { SelectField } from './fields/select-field';
import { ColorField } from './fields/color-field';
import { FieldToggle } from './fields/field-toggle';
import { TextField } from './fields/text-field';

const FAMILY_OPTIONS = FONT_FAMILIES.map((family) => ({ value: family, label: family }));
const WEIGHT_OPTIONS = FONT_WEIGHTS.map((weight) => ({
  value: weight,
  label: weight === 700 ? 'Bold' : 'Regular',
}));
const ALIGN_OPTIONS = [
  { value: 'left', label: 'Left' },
  { value: 'center', label: 'Centre' },
  { value: 'right', label: 'Right' },
] as const;
const VERTICAL_OPTIONS = [
  { value: 'top', label: 'Top' },
  { value: 'middle', label: 'Middle' },
  { value: 'bottom', label: 'Bottom' },
] as const;
const FIT_OPTIONS = [
  { value: 'cover', label: 'Cover' },
  { value: 'contain', label: 'Contain' },
] as const;

type Update<T extends Layer> = (next: T, field: string) => void;

function suggestKey(scene: Scene, layer: Layer): string {
  const taken = new Set(
    scene.layers.flatMap((other) =>
      other.id !== layer.id && other.type !== 'rect' && other.field ? [other.field.key] : [],
    ),
  );
  return uniqueFieldKey(layerLabel(layer), taken);
}

export function PropertiesPanel() {
  const layer = useEditorStore((state) => findLayer(state.scene, state.selectedId));
  const scene = useEditorStore((state) => state.scene);
  const background = scene.background;
  const updateLayer = useEditorStore((state) => state.updateLayer);
  const setBackground = useEditorStore((state) => state.setBackground);

  if (!layer) {
    return (
      <section aria-label="Properties" className="flex flex-col gap-3">
        <h2 className="text-sm font-semibold text-neutral-200">Card</h2>
        <FillField
          label="Background"
          fill={background}
          onChange={(fill) => setBackground(fill, 'background')}
        />
      </section>
    );
  }

  const update = <T extends Layer>(next: T, field: string) =>
    updateLayer(next, `${next.id}:${field}`);

  return (
    <section aria-label="Properties" className="flex flex-col gap-3">
      <h2 className="text-sm font-semibold text-neutral-200">Layer</h2>
      <TextField
        label="Name"
        value={layer.name ?? ''}
        onChange={(name) => update({ ...layer, name }, 'name')}
      />
      <div className="grid grid-cols-2 gap-2">
        <NumberField label="X" value={layer.x} onChange={(x) => update({ ...layer, x }, 'x')} />
        <NumberField label="Y" value={layer.y} onChange={(y) => update({ ...layer, y }, 'y')} />
        <NumberField
          label="Width"
          value={layer.width}
          min={1}
          onChange={(width) => update({ ...layer, width }, 'width')}
        />
        <NumberField
          label="Height"
          value={layer.height}
          min={1}
          onChange={(height) => update({ ...layer, height }, 'height')}
        />
        <NumberField
          label="Opacity %"
          value={layer.opacity * 100}
          min={0}
          max={100}
          onChange={(percent) => update({ ...layer, opacity: percent / 100 }, 'opacity')}
        />
      </div>
      {layer.type === 'rect' && <RectFields layer={layer} update={update} />}
      {layer.type === 'text' && (
        <TextFields layer={layer} update={update} suggestedKey={() => suggestKey(scene, layer)} />
      )}
      {layer.type === 'image' && (
        <ImageFields layer={layer} update={update} suggestedKey={() => suggestKey(scene, layer)} />
      )}
    </section>
  );
}

function RectFields({ layer, update }: { layer: RectLayer; update: Update<RectLayer> }) {
  return (
    <>
      <NumberField
        label="Corner radius"
        value={layer.cornerRadius}
        min={0}
        onChange={(cornerRadius) => update({ ...layer, cornerRadius }, 'cornerRadius')}
      />
      <FillField
        label="Fill"
        fill={layer.fill}
        onChange={(fill) => update({ ...layer, fill }, 'fill')}
      />
    </>
  );
}

function TextFields({
  layer,
  update,
  suggestedKey,
}: {
  layer: TextLayer;
  update: Update<TextLayer>;
  suggestedKey: () => string;
}) {
  return (
    <>
      <TextField
        label={layer.field ? 'Default text' : 'Text'}
        multiline
        value={layer.text}
        onChange={(text) => update({ ...layer, text }, 'text')}
      />
      <FieldToggle
        field={layer.field}
        suggestedKey={suggestedKey}
        onChange={(field) => update({ ...layer, field }, 'field')}
      />
      <SelectField
        label="Font"
        value={layer.fontFamily}
        options={FAMILY_OPTIONS}
        onChange={(fontFamily) => update({ ...layer, fontFamily }, 'fontFamily')}
      />
      <div className="grid grid-cols-2 gap-2">
        <SelectField
          label="Weight"
          value={layer.fontWeight}
          options={WEIGHT_OPTIONS}
          onChange={(fontWeight) => update({ ...layer, fontWeight }, 'fontWeight')}
        />
        <ColorField
          label="Colour"
          value={layer.color}
          onChange={(color) => update({ ...layer, color }, 'color')}
        />
        <NumberField
          label="Font size"
          value={layer.fontSize}
          min={1}
          onChange={(fontSize) =>
            update(
              { ...layer, fontSize, minFontSize: Math.min(layer.minFontSize, fontSize) },
              'fontSize',
            )
          }
        />
        <NumberField
          label="Min font size"
          value={layer.minFontSize}
          min={1}
          max={layer.fontSize}
          onChange={(minFontSize) => update({ ...layer, minFontSize }, 'minFontSize')}
        />
        <NumberField
          label="Line height"
          value={layer.lineHeight}
          min={0.5}
          step={0.1}
          onChange={(lineHeight) => update({ ...layer, lineHeight }, 'lineHeight')}
        />
        <NumberField
          label="Max lines"
          value={layer.maxLines}
          min={1}
          onChange={(maxLines) => update({ ...layer, maxLines: Math.round(maxLines) }, 'maxLines')}
        />
        <SelectField
          label="Align"
          value={layer.align}
          options={ALIGN_OPTIONS}
          onChange={(align) => update({ ...layer, align }, 'align')}
        />
        <SelectField
          label="Vertical"
          value={layer.verticalAlign}
          options={VERTICAL_OPTIONS}
          onChange={(verticalAlign) => update({ ...layer, verticalAlign }, 'verticalAlign')}
        />
      </div>
    </>
  );
}

function ImageFields({
  layer,
  update,
  suggestedKey,
}: {
  layer: ImageLayer;
  update: Update<ImageLayer>;
  suggestedKey: () => string;
}) {
  return (
    <>
      <TextField
        label={layer.field ? 'Default image URL' : 'Image URL'}
        value={layer.src}
        placeholder="https://…"
        onChange={(src) => update({ ...layer, src }, 'src')}
      />
      <FieldToggle
        field={layer.field}
        suggestedKey={suggestedKey}
        onChange={(field) => update({ ...layer, field }, 'field')}
      />
      <div className="grid grid-cols-2 gap-2">
        <SelectField
          label="Fit"
          value={layer.fit}
          options={FIT_OPTIONS}
          onChange={(fit) => update({ ...layer, fit }, 'fit')}
        />
        <NumberField
          label="Corner radius"
          value={layer.cornerRadius}
          min={0}
          onChange={(cornerRadius) => update({ ...layer, cornerRadius }, 'cornerRadius')}
        />
      </div>
    </>
  );
}
