import { createHmac, timingSafeEqual } from 'node:crypto';
import { CARD_PATH, SIGNATURE_PARAM } from './constants.ts';
import { MissingSigningKeyError } from './errors.ts';
import type { CardFields, CardUrlInput } from './types.ts';

export function canonicalFields(fields: CardFields): string {
  return Object.keys(fields)
    .filter((key) => key !== SIGNATURE_PARAM)
    .sort()
    .map((key) => `${encodeURIComponent(key)}=${encodeURIComponent(fields[key] ?? '')}`)
    .join('&');
}

export function cardSignature(secret: string, templateId: string, fields: CardFields): string {
  return createHmac('sha256', secret)
    .update(`${templateId}\n${canonicalFields(fields)}`)
    .digest('base64url');
}

export function verifyCardSignature(
  secret: string,
  templateId: string,
  fields: CardFields,
  signature: string,
): boolean {
  const expected = Buffer.from(cardSignature(secret, templateId, fields));
  const given = Buffer.from(signature);
  return given.length === expected.length && timingSafeEqual(given, expected);
}

export function buildCardUrl({ baseUrl, templateId, secret, fields = {} }: CardUrlInput): string {
  if (!secret) throw new MissingSigningKeyError();
  const query = canonicalFields(fields);
  const signature = cardSignature(secret, templateId, fields);
  const path = `${CARD_PATH}/${encodeURIComponent(templateId)}`;
  return `${baseUrl.replace(/\/+$/, '')}${path}?${query ? `${query}&` : ''}${SIGNATURE_PARAM}=${signature}`;
}

export { MissingSigningKeyError } from './errors.ts';
export type { CardFields, CardUrlInput } from './types.ts';
