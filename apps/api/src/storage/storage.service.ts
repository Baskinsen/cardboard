import {
  GetObjectCommand,
  NoSuchKey,
  PutObjectCommand,
  S3Client,
} from '@aws-sdk/client-s3';
import { Injectable, type OnApplicationShutdown } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { STORAGE_TIMEOUT_MS } from '../common/constants/storage.constants.js';
import type { Env } from '../types/env.types.js';
import type { StoredObject } from '../types/storage.types.js';

@Injectable()
export class StorageService implements OnApplicationShutdown {
  private readonly client: S3Client;

  constructor(config: ConfigService<Env, true>) {
    this.client = new S3Client({
      region: 'auto',
      endpoint: `https://${config.get('R2_ACCOUNT_ID', { infer: true })}.r2.cloudflarestorage.com`,
      credentials: {
        accessKeyId: config.get('R2_ACCESS_KEY_ID', { infer: true }),
        secretAccessKey: config.get('R2_SECRET_ACCESS_KEY', { infer: true }),
      },
    });
  }

  async get(bucket: string, key: string): Promise<Buffer | null> {
    try {
      const result = await this.client.send(
        new GetObjectCommand({ Bucket: bucket, Key: key }),
        { abortSignal: AbortSignal.timeout(STORAGE_TIMEOUT_MS) },
      );
      if (!result.Body) return null;
      return Buffer.from(await result.Body.transformToByteArray());
    } catch (error) {
      if (error instanceof NoSuchKey) return null;
      throw error;
    }
  }

  async put(bucket: string, key: string, object: StoredObject): Promise<void> {
    await this.client.send(
      new PutObjectCommand({
        Bucket: bucket,
        Key: key,
        Body: object.body,
        ContentType: object.contentType,
        CacheControl: object.cacheControl,
      }),
      { abortSignal: AbortSignal.timeout(STORAGE_TIMEOUT_MS) },
    );
  }

  onApplicationShutdown(): void {
    this.client.destroy();
  }
}
