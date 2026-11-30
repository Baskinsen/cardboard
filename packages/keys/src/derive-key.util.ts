import { createHmac } from 'node:crypto';
import { SIGNING_KEY_PREFIX } from './constants.ts';

export function deriveSigningKey(masterSecret: string, userId: string, version: number): string {
  const digest = createHmac('sha256', masterSecret)
    .update(`cardboard-signing-key\n${userId}\n${version}`)
    .digest('base64url');
  return `${SIGNING_KEY_PREFIX}${digest}`;
}

export { FIRST_SIGNING_KEY_VERSION, SIGNING_KEY_PREFIX } from './constants.ts';
