import type { Scene } from '@cardboard/scene/types';

export interface TemplateRecord {
  readonly id: string;
  readonly userId: string;
  readonly version: number;
  readonly scene: unknown;
}

export interface RenderableTemplate {
  readonly id: string;
  readonly userId: string;
  readonly version: number;
  readonly scene: Scene;
}
