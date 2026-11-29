import type { Scene } from '@cardboard/scene/types';

export interface SaveTemplateInput {
  readonly templateId: string | null;
  readonly name: string;
  readonly scene: Scene;
}

export type SaveTemplateResult =
  | { readonly ok: true; readonly templateId: string }
  | { readonly ok: false; readonly error: string };

export interface TemplateSummary {
  readonly id: string;
  readonly name: string;
  readonly updatedAt: Date;
  readonly scene: unknown;
}

export interface TemplateCardData {
  readonly id: string;
  readonly name: string;
  readonly updatedAt: Date;
  readonly scene: Scene | null;
}

export interface TemplateValues {
  readonly name: string;
  readonly scene: Scene;
}
