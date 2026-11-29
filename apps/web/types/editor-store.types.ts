import type { Box, Fill, Layer, Scene } from '@cardboard/scene/types';
import type { Guide, History, LayerOrderDirection, LayerType, Point } from '@/types/editor.types';
import type { UploadedImage } from '@/types/upload.types';

export interface EditorInit {
  readonly templateId: string | null;
  readonly name: string;
  readonly scene: Scene;
}

export interface EditorState {
  readonly templateId: string | null;
  readonly name: string;
  readonly savedName: string;
  readonly scene: Scene;
  readonly savedScene: Scene;
  readonly selectedId: string | null;
  readonly editingId: string | null;
  readonly hoveredId: string | null;
  readonly history: History;
  readonly coalesceKey: string | null;
  readonly gestureStart: Scene | null;
  readonly guides: readonly Guide[];
  readonly previewing: boolean;
  readonly sampleValues: Readonly<Record<string, string>>;
}

export interface EditorActions {
  commit(next: Scene, coalesceKey?: string): void;
  updateLayer(layer: Layer, coalesceKey?: string): void;
  setBackground(fill: Fill, coalesceKey?: string): void;
  addLayer(type: LayerType): void;
  addUploadedImage(image: UploadedImage, center?: Point): void;
  removeLayer(id: string): void;
  moveLayer(id: string, direction: LayerOrderDirection): void;
  nudge(dx: number, dy: number): void;
  select(id: string | null): void;
  startEditing(id: string): void;
  stopEditing(): void;
  hover(id: string | null): void;
  beginGesture(): void;
  updateGesture(layerId: string, box: Box, guides: readonly Guide[]): void;
  endGesture(): void;
  undo(): void;
  redo(): void;
  setName(name: string): void;
  markSaved(templateId: string, scene: Scene, name: string): void;
  setPreviewing(previewing: boolean): void;
  setSampleValue(name: string, value: string): void;
}

export type EditorStoreState = EditorState & EditorActions;
