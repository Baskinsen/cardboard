import { useState } from 'react';
import { toast } from 'sonner';
import { createImageUpload } from '@/app/editor/upload-actions';
import { UPLOAD_SOURCE_PREFIX } from '@/constants/upload.constants';
import { imageFileProblem, uploadContentType } from '@/lib/editor/image-file.util';
import type { UploadedImage } from '@/types/upload.types';

export function useImageUpload() {
  const [uploading, setUploading] = useState(false);

  const upload = async (file: File): Promise<UploadedImage | null> => {
    const problem = imageFileProblem(file);
    const contentType = uploadContentType(file);
    if (problem || !contentType) {
      toast.error(problem ?? 'Unsupported image.');
      return null;
    }

    setUploading(true);
    try {
      const [bitmap, created] = await Promise.all([
        createImageBitmap(file),
        createImageUpload({ contentType, size: file.size }),
      ]);
      const size = { width: bitmap.width, height: bitmap.height };
      bitmap.close();
      if (!created.ok) {
        toast.error(created.error);
        return null;
      }
      const response = await fetch(created.uploadUrl, {
        method: 'PUT',
        headers: { 'Content-Type': contentType },
        body: file,
      });
      if (!response.ok) {
        toast.error('The image could not be uploaded. Try again.');
        return null;
      }
      return { src: `${UPLOAD_SOURCE_PREFIX}${created.uploadId}`, ...size };
    } catch {
      toast.error('The image could not be uploaded. Check your connection.');
      return null;
    } finally {
      setUploading(false);
    }
  };

  return { upload, uploading };
}
