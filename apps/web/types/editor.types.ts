import type { Box, Layer, Scene } from '@cardboard/scene/types';

export type LayerType = Layer['type'];

export type ResizeHandle = 'nw' | 'n' | 'ne' | 'e' | 'se' | 's' | 'sw' | 'w';

export type LayerOrderDirection = 'up' | 'down';

export type GuideOrientation = 'vertical' | 'horizontal';

export interface Point {
  readonly x: number;
  readonly y: number;
}

export interface HandlePoint extends Point {
  readonly handle: ResizeHandle;
}

export interface Guide {
  readonly orientation: GuideOrientation;
  readonly position: number;
}

export interface SnapTargets {
  readonly vertical: readonly number[];
  readonly horizontal: readonly number[];
}

export interface SnapResult {
  readonly box: Box;
  readonly guides: readonly Guide[];
}

export interface History {
  readonly past: readonly Scene[];
  readonly future: readonly Scene[];
}

export interface HistoryStep {
  readonly history: History;
  readonly scene: Scene;
}

export type Gesture =
  | {
      readonly kind: 'move';
      readonly layerId: string;
      readonly origin: Point;
      readonly startBox: Box;
      readonly targets: SnapTargets;
    }
  | {
      readonly kind: 'resize';
      readonly layerId: string;
      readonly handle: ResizeHandle;
      readonly origin: Point;
      readonly startBox: Box;
      readonly targets: SnapTargets;
    };
