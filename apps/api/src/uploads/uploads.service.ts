import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { ImageRefusedError } from '../common/errors/image-refused.error.js';
import { StorageService } from '../storage/storage.service.js';
import type { Env } from '../types/env.types.js';
import { UploadsRepository } from './uploads.repository.js';

@Injectable()
export class UploadsService {
  constructor(
    private readonly uploads: UploadsRepository,
    private readonly storage: StorageService,
    private readonly config: ConfigService<Env, true>,
  ) {}

  async read(id: string, ownerId: string): Promise<Buffer> {
    const key = await this.uploads.findKey(id, ownerId);
    const body = key
      ? await this.storage.get(
          this.config.get('R2_UPLOADS_BUCKET', { infer: true }),
          key,
        )
      : null;
    if (!body) {
      throw new ImageRefusedError(
        'upload-missing',
        `Uploaded image ${id} was not found`,
      );
    }
    return body;
  }
}
