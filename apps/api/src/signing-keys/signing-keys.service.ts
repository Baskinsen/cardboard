import {
  deriveSigningKey,
  FIRST_SIGNING_KEY_VERSION,
} from '@cardboard/keys/derive';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import type { Env } from '../types/env.types.js';
import { SigningKeysRepository } from './signing-keys.repository.js';

@Injectable()
export class SigningKeysService {
  constructor(
    private readonly keys: SigningKeysRepository,
    private readonly config: ConfigService<Env, true>,
  ) {}

  async keyFor(userId: string): Promise<string> {
    const version =
      (await this.keys.findVersion(userId)) ?? FIRST_SIGNING_KEY_VERSION;
    return deriveSigningKey(
      this.config.get('RENDER_SIGNING_SECRET', { infer: true }),
      userId,
      version,
    );
  }
}
