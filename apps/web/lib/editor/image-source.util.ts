import { UPLOAD_SOURCE_PREFIX } from '@/constants/upload.constants';

export function browserImageUrl(source: string): string {
  return source.startsWith(UPLOAD_SOURCE_PREFIX)
    ? `/uploads/${encodeURIComponent(source.slice(UPLOAD_SOURCE_PREFIX.length))}`
    : source;
}
