import type { z } from 'zod';
import type {
  fillSchema,
  imageLayerSchema,
  layerFieldSchema,
  layerSchema,
  linearGradientFillSchema,
  rectLayerSchema,
  sceneSchema,
  solidFillSchema,
  textLayerSchema,
  versionedSceneSchema,
} from './schema.ts';

export type Scene = z.output<typeof sceneSchema>;
export type SceneInput = z.input<typeof sceneSchema>;
export type Layer = z.output<typeof layerSchema>;
export type RectLayer = z.output<typeof rectLayerSchema>;
export type TextLayer = z.output<typeof textLayerSchema>;
export type ImageLayer = z.output<typeof imageLayerSchema>;
export type Fill = z.output<typeof fillSchema>;
export type SolidFill = z.output<typeof solidFillSchema>;
export type LinearGradientFill = z.output<typeof linearGradientFillSchema>;

export type VersionedScene = z.output<typeof versionedSceneSchema>;

export type SceneMigration = (scene: VersionedScene) => VersionedScene;

export type LayerField = z.output<typeof layerFieldSchema>;

export type FieldValues = Readonly<Record<string, string>>;

export interface SceneField {
  readonly key: string;
  readonly type: 'text' | 'image';
  readonly layerId: string;
  readonly defaultValue: string;
}

export interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

export interface GradientLine {
  readonly x0: number;
  readonly y0: number;
  readonly x1: number;
  readonly y1: number;
}

export interface ImagePlacement {
  readonly sx: number;
  readonly sy: number;
  readonly sw: number;
  readonly sh: number;
  readonly dx: number;
  readonly dy: number;
  readonly dw: number;
  readonly dh: number;
}

export interface TextFitStyle {
  readonly fontSize: number;
  readonly minFontSize: number;
  readonly lineHeight: number;
  readonly maxLines: number;
}

export type MeasureText = (text: string, fontSize: number) => number;

export interface TextLayout {
  readonly fontSize: number;
  readonly lineHeight: number;
  readonly lines: readonly string[];
  readonly truncated: boolean;
}

export interface SceneGradient {
  addColorStop(offset: number, color: string): void;
}

export interface SceneImage {
  readonly width: number;
  readonly height: number;
}

export interface SceneContext<TImage extends SceneImage> {
  fillStyle: string | object;
  font: string;
  globalAlpha: number;
  textAlign: 'left' | 'right' | 'center' | 'start' | 'end';
  textBaseline: 'top' | 'hanging' | 'middle' | 'alphabetic' | 'ideographic' | 'bottom';
  save(): void;
  restore(): void;
  beginPath(): void;
  clip(): void;
  fill(): void;
  fillRect(x: number, y: number, width: number, height: number): void;
  roundRect(x: number, y: number, width: number, height: number, radius: number): void;
  fillText(text: string, x: number, y: number): void;
  measureText(text: string): { readonly width: number };
  createLinearGradient(x0: number, y0: number, x1: number, y1: number): SceneGradient;
  drawImage(
    image: TImage,
    sx: number,
    sy: number,
    sw: number,
    sh: number,
    dx: number,
    dy: number,
    dw: number,
    dh: number,
  ): void;
}

export interface RenderData<TImage extends SceneImage> {
  readonly values: FieldValues;
  readonly images: ReadonlyMap<string, TImage>;
}
