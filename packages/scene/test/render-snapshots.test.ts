import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createCanvas, loadImage } from '@napi-rs/canvas';
import { describe, expect, it } from 'vitest';
import { listFixtures, renderFixture } from '../node/render-node.ts';

const SNAPSHOT_DIR = new URL('./__image_snapshots__/', import.meta.url);
const FAILURE_DIR = new URL('../out/failures/', import.meta.url);
const CHANNEL_TOLERANCE = 32;
const MAX_DIFFERENT_PIXELS = 0.005;
const updating = process.env.UPDATE_SNAPSHOTS === '1';

async function pixels(
  png: Buffer,
): Promise<{ width: number; height: number; data: Uint8ClampedArray }> {
  const image = await loadImage(png);
  const canvas = createCanvas(image.width, image.height);
  const ctx = canvas.getContext('2d');
  ctx.drawImage(image, 0, 0);
  return ctx.getImageData(0, 0, image.width, image.height);
}

async function differentPixelRatio(actual: Buffer, expected: Buffer): Promise<number> {
  const a = await pixels(actual);
  const b = await pixels(expected);
  if (a.width !== b.width || a.height !== b.height) return 1;
  let different = 0;
  for (let i = 0; i < a.data.length; i += 4) {
    for (let channel = 0; channel < 4; channel += 1) {
      if (Math.abs((a.data[i + channel] ?? 0) - (b.data[i + channel] ?? 0)) > CHANNEL_TOLERANCE) {
        different += 1;
        break;
      }
    }
  }
  return different / (a.width * a.height);
}

describe('drawScene image snapshots', () => {
  mkdirSync(SNAPSHOT_DIR, { recursive: true });

  for (const fixture of listFixtures()) {
    it(`renders ${fixture.name} like the stored image`, async () => {
      const actual = renderFixture(fixture);
      const snapshot = new URL(`${fixture.name}.png`, SNAPSHOT_DIR);

      if (updating || !existsSync(snapshot)) {
        writeFileSync(snapshot, actual);
        return;
      }

      const ratio = await differentPixelRatio(actual, readFileSync(snapshot));
      if (ratio > MAX_DIFFERENT_PIXELS) {
        mkdirSync(FAILURE_DIR, { recursive: true });
        writeFileSync(new URL(`${fixture.name}.actual.png`, FAILURE_DIR), actual);
      }
      expect(
        ratio,
        `${(ratio * 100).toFixed(2)}% of pixels differ; see out/failures/`,
      ).toBeLessThanOrEqual(MAX_DIFFERENT_PIXELS);
    });
  }
});
