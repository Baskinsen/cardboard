import type { FieldValues } from '@cardboard/scene/types';

export type CacheStatus = 'MEMORY' | 'HIT' | 'MISS';

export interface RenderedCard {
  readonly png: Buffer;
  readonly cache: CacheStatus;
}

export type CardQuery = FieldValues;
