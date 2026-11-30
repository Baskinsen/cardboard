import type { Scene } from '@cardboard/scene/types';

export interface Starter {
  readonly id: string;
  readonly name: string;
  readonly description: string;
  readonly scene: Scene;
}
