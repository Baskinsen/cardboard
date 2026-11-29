import { describe, expect, it } from 'vitest';
import { firstImageFile, imageFileProblem } from './image-file.util';

const file = (type: string, size: number) => new File([new Uint8Array(size)], 'x', { type });

describe('image files', () => {
  it('accepts supported images under the size limit', () => {
    expect(imageFileProblem(file('image/png', 10))).toBeNull();
  });

  it('explains unsupported types and oversized files', () => {
    expect(imageFileProblem(file('image/svg+xml', 10))).toMatch(/PNG, JPEG/);
    expect(imageFileProblem(file('image/jpeg', 6 * 1024 * 1024))).toMatch(/5 MB/);
  });

  it('picks the first image among dropped files', () => {
    const image = file('image/webp', 1);
    expect(firstImageFile([file('text/plain', 1), image])).toBe(image);
    expect(firstImageFile([])).toBeNull();
  });
});
