import 'server-only';
import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { UPLOAD_URL_TTL_SECONDS, UPLOAD_VIEW_TTL_SECONDS } from '@/constants/upload.constants';
import { env } from '@/lib/env';
import type { UploadRequest } from '@/types/upload.types';

let client: S3Client | null = null;

function getClient(): S3Client {
  client ??= new S3Client({
    region: 'auto',
    endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: env.R2_ACCESS_KEY_ID,
      secretAccessKey: env.R2_SECRET_ACCESS_KEY,
    },
  });
  return client;
}

export function createUploadUrl(key: string, request: UploadRequest): Promise<string> {
  return getSignedUrl(
    getClient(),
    new PutObjectCommand({
      Bucket: env.R2_UPLOADS_BUCKET,
      Key: key,
      ContentType: request.contentType,
      ContentLength: request.size,
    }),
    {
      expiresIn: UPLOAD_URL_TTL_SECONDS,
      signableHeaders: new Set(['content-type', 'content-length']),
    },
  );
}

export function createViewUrl(key: string): Promise<string> {
  return getSignedUrl(
    getClient(),
    new GetObjectCommand({ Bucket: env.R2_UPLOADS_BUCKET, Key: key }),
    {
      expiresIn: UPLOAD_VIEW_TTL_SECONDS,
    },
  );
}
