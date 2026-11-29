'use client';

import { ImageUp, Link2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { Button } from '@/components/ui/button';
import { UPLOAD_SOURCE_PREFIX } from '@/constants/upload.constants';
import { useImageUpload } from '@/hooks/use-image-upload';
import { TextField } from './text-field';

interface ImageSourceFieldProps {
  readonly value: string;
  readonly onChange: (value: string) => void;
}

export function ImageSourceField({ value, onChange }: ImageSourceFieldProps) {
  const fileInput = useRef<HTMLInputElement>(null);
  const { upload, uploading } = useImageUpload();
  const uploaded = value.startsWith(UPLOAD_SOURCE_PREFIX);
  const [usingLink, setUsingLink] = useState(false);

  const handleFile = async (file: File) => {
    const image = await upload(file);
    if (image) {
      setUsingLink(false);
      onChange(image.src);
    }
  };

  return (
    <div className="flex flex-col gap-2">
      <span className="text-xs text-muted-foreground">Image</span>
      {uploaded && !usingLink ? (
        <p className="text-sm">Uploaded image</p>
      ) : (
        <TextField
          label="Image link"
          value={uploaded ? '' : value}
          placeholder="Paste an image link"
          onChange={onChange}
        />
      )}
      <div className="flex gap-2">
        <Button
          type="button"
          variant="outline"
          size="sm"
          disabled={uploading}
          onClick={() => fileInput.current?.click()}
        >
          <ImageUp />
          {uploading ? 'Uploading…' : uploaded ? 'Replace image' : 'Upload image'}
        </Button>
        {uploaded && !usingLink && (
          <Button type="button" variant="ghost" size="sm" onClick={() => setUsingLink(true)}>
            <Link2 />
            Use a link
          </Button>
        )}
      </div>
      <input
        ref={fileInput}
        type="file"
        accept="image/png,image/jpeg,image/webp,image/gif"
        aria-label="Choose image file"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = '';
          if (file) void handleFile(file);
        }}
      />
    </div>
  );
}
