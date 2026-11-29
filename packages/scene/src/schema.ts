import { FONT_FAMILIES, FONT_WEIGHTS } from '@cardboard/fonts/manifest';
import { z } from 'zod';
import {
  CARD_HEIGHT,
  CARD_WIDTH,
  FIELD_KEY_PATTERN,
  HEX_COLOR_PATTERN,
  RESERVED_FIELD_KEYS,
  SCENE_VERSION,
} from './constants.ts';

const color = z.string().regex(HEX_COLOR_PATTERN, 'Expected a hex colour such as #0f172a');
const unitInterval = z.number().min(0).max(1);

export const solidFillSchema = z.object({
  type: z.literal('solid'),
  color,
});

export const linearGradientFillSchema = z.object({
  type: z.literal('linear-gradient'),
  angle: z.number(),
  stops: z.array(z.object({ offset: unitInterval, color })).min(2),
});

export const fillSchema = z.discriminatedUnion('type', [solidFillSchema, linearGradientFillSchema]);

export const layerFieldSchema = z.object({
  key: z
    .string()
    .regex(FIELD_KEY_PATTERN, 'Use 1–40 lowercase letters, digits or underscores')
    .refine((key) => !RESERVED_FIELD_KEYS.includes(key), 'This field name is reserved'),
});

const layerBase = {
  id: z.string().min(1),
  name: z.string().optional(),
  x: z.number(),
  y: z.number(),
  width: z.number().positive(),
  height: z.number().positive(),
  opacity: unitInterval.default(1),
  visible: z.boolean().default(true),
};

export const rectLayerSchema = z.object({
  ...layerBase,
  type: z.literal('rect'),
  fill: fillSchema,
  cornerRadius: z.number().min(0).default(0),
});

export const textLayerSchema = z
  .object({
    ...layerBase,
    type: z.literal('text'),
    text: z.string(),
    field: layerFieldSchema.optional(),
    fontFamily: z.enum(FONT_FAMILIES),
    fontWeight: z.literal(FONT_WEIGHTS).default(400),
    fontSize: z.number().positive(),
    minFontSize: z.number().positive(),
    lineHeight: z.number().positive().default(1.2),
    maxLines: z.number().int().min(1).default(3),
    color,
    align: z.enum(['left', 'center', 'right']).default('left'),
    verticalAlign: z.enum(['top', 'middle', 'bottom']).default('top'),
  })
  .refine((layer) => layer.minFontSize <= layer.fontSize, {
    message: 'minFontSize must not exceed fontSize',
    path: ['minFontSize'],
  });

export const imageLayerSchema = z.object({
  ...layerBase,
  type: z.literal('image'),
  src: z.string(),
  field: layerFieldSchema.optional(),
  fit: z.enum(['cover', 'contain']).default('cover'),
  cornerRadius: z.number().min(0).default(0),
});

export const layerSchema = z.discriminatedUnion('type', [
  rectLayerSchema,
  textLayerSchema,
  imageLayerSchema,
]);

export const sceneSchema = z
  .object({
    version: z.literal(SCENE_VERSION),
    width: z.number().int().positive().default(CARD_WIDTH),
    height: z.number().int().positive().default(CARD_HEIGHT),
    background: fillSchema,
    layers: z.array(layerSchema),
  })
  .refine((scene) => new Set(scene.layers.map((layer) => layer.id)).size === scene.layers.length, {
    message: 'Layer ids must be unique',
    path: ['layers'],
  });

export const versionedSceneSchema = z.looseObject({
  version: z.number().int().min(0).optional(),
});

export const legacyLayerSchema = z.looseObject({
  type: z.string(),
  text: z.string().optional(),
  src: z.string().optional(),
});
