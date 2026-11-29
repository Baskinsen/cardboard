import { createHash } from 'node:crypto';
import type { FieldValues } from '@cardboard/scene/types';
import { canonicalFields } from 'cardboard-url';

export function renderCacheKey(
  templateId: string,
  version: number,
  values: FieldValues,
): string {
  const hash = createHash('sha256')
    .update(`${templateId}\n${version}\n${canonicalFields(values)}`)
    .digest('hex');
  return `renders/${templateId}/${hash}.png`;
}

export function pickFieldValues(
  values: FieldValues,
  keys: ReadonlySet<string>,
): FieldValues {
  return Object.fromEntries(
    Object.entries(values).filter(([key]) => keys.has(key)),
  );
}
