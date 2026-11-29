import type { UPLOAD_CONTENT_TYPES } from '@/constants/upload.constants';

export type UploadContentType = (typeof UPLOAD_CONTENT_TYPES)[number];

export interface UploadRequest {
  readonly contentType: UploadContentType;
  readonly size: number;
}

export type CreateUploadResult =
  | { readonly ok: true; readonly uploadId: string; readonly uploadUrl: string }
  | { readonly ok: false; readonly error: string };

export type CardLinkResult =
  { readonly ok: true; readonly url: string } | { readonly ok: false; readonly error: string };

export interface UploadedImage {
  readonly src: string;
  readonly width: number;
  readonly height: number;
}
