import { MAX_UPLOAD_BYTES, UPLOAD_CONTENT_TYPES } from '@/constants/upload.constants';
import type { UploadContentType } from '@/types/upload.types';

export function uploadContentType(file: File): UploadContentType | null {
  return UPLOAD_CONTENT_TYPES.find((type) => type === file.type) ?? null;
}

export function imageFileProblem(file: File): string | null {
  if (!uploadContentType(file)) return 'Use a PNG, JPEG, WebP or GIF image.';
  if (file.size > MAX_UPLOAD_BYTES)
    return `Images must be ${MAX_UPLOAD_BYTES / 1024 / 1024} MB or smaller.`;
  return null;
}

export function firstImageFile(files: Iterable<File> | null | undefined): File | null {
  if (!files) return null;
  for (const file of files) if (file.type.startsWith('image/')) return file;
  return null;
}
