import 'server-only';
import { GetObjectCommand, PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { UPLOAD_URL_TTL_SECONDS, UPLOAD_VIEW_TTL_SECONDS } from '@/constants/upload.constants';
import { getEnv } from '@/lib/env';
import type { UploadRequest } from '@/types/upload.types';

let client: S3Client | null = null;

function getClient(): S3Client {
  client ??= new S3Client({
    region: 'auto',
    endpoint: `https://${getEnv().R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    credentials: {
      accessKeyId: getEnv().R2_ACCESS_KEY_ID,
      secretAccessKey: getEnv().R2_SECRET_ACCESS_KEY,
    },
  });
  return client;
}

export function createUploadUrl(key: string, request: UploadRequest): Promise<string> {
  return getSignedUrl(
    getClient(),
    new PutObjectCommand({
      Bucket: getEnv().R2_UPLOADS_BUCKET,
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
    new GetObjectCommand({ Bucket: getEnv().R2_UPLOADS_BUCKET, Key: key }),
    {
      expiresIn: UPLOAD_VIEW_TTL_SECONDS,
    },
  );
}
