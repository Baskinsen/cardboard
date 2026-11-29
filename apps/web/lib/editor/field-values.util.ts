import type { FieldValues } from '@cardboard/scene/types';

export function sampleFieldValues(samples: FieldValues): FieldValues {
  return Object.fromEntries(Object.entries(samples).filter(([, value]) => value !== ''));
}
