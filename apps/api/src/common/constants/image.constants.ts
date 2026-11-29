export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export const IMAGE_FETCH_TIMEOUT_MS = 3_000;

export const MAX_IMAGE_REDIRECTS = 3;

export const ALLOWED_IMAGE_TYPES: readonly string[] = [
  'image/png',
  'image/jpeg',
  'image/webp',
  'image/gif',
];

export const UPLOAD_SOURCE_PREFIX = 'upload:';
