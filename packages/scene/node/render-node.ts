import { readdirSync, readFileSync } from 'node:fs';
import { basename } from 'node:path';
import { fontFilesOnDisk } from '@cardboard/fonts/node';
import { type Canvas, createCanvas, GlobalFonts } from '@napi-rs/canvas';
import { z } from 'zod';
import { drawScene } from '../src/draw-scene.ts';
import type { PlaceholderValues, SceneContext } from '../src/types.ts';
import { parseScene } from '../src/utils/parse-scene.util.ts';

const fixtureFileSchema = z.object({
  description: z.string().optional(),
  values: z.record(z.string(), z.string()).default({}),
  scene: z.unknown(),
});

export const FIXTURES_DIR = new URL('../fixtures/', import.meta.url);

export interface Fixture {
  readonly name: string;
  readonly values: PlaceholderValues;
  readonly scene: unknown;
}

let fontsRegistered = false;

export function registerFonts(): void {
  if (fontsRegistered) return;
  const fonts = fontFilesOnDisk();
  for (const font of fonts) GlobalFonts.registerFromPath(font.path, font.faceName);
  const registered = new Set(GlobalFonts.families.map((family) => family.family));
  const missing = fonts.filter((font) => !registered.has(font.faceName));
  if (missing.length > 0) {
    throw new Error(`Fonts failed to register: ${missing.map((font) => font.faceName).join(', ')}`);
  }
  fontsRegistered = true;
}

export function listFixtures(): Fixture[] {
  return readdirSync(FIXTURES_DIR)
    .filter((file) => file.endsWith('.json'))
    .sort()
    .map((file) => {
      const raw: unknown = JSON.parse(readFileSync(new URL(file, FIXTURES_DIR), 'utf8'));
      const { values, scene } = fixtureFileSchema.parse(raw);
      return { name: basename(file, '.json'), values, scene };
    });
}

export function fixtureImages(): Map<string, Canvas> {
  return new Map([
    ['fixture:avatar', avatarImage()],
    ['fixture:photo', photoImage()],
  ]);
}

export function renderFixture(fixture: Fixture): Buffer {
  registerFonts();
  const scene = parseScene(fixture.scene);
  const canvas = createCanvas(scene.width, scene.height);
  const ctx: SceneContext<Canvas> = canvas.getContext('2d');
  drawScene(ctx, scene, { values: fixture.values, images: fixtureImages() });
  return canvas.toBuffer('image/png');
}

function avatarImage(): Canvas {
  const canvas = createCanvas(400, 400);
  const ctx = canvas.getContext('2d');
  const colors = ['#f97316', '#facc15', '#22c55e', '#0ea5e9', '#6366f1'];
  colors.forEach((color, index) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(200, 200, 200 - index * 40, 0, Math.PI * 2);
    ctx.fill();
  });
  return canvas;
}

function photoImage(): Canvas {
  const canvas = createCanvas(800, 400);
  const ctx = canvas.getContext('2d');
  for (let i = 0; i < 16; i += 1) {
    ctx.fillStyle = i % 2 === 0 ? '#1e293b' : '#334155';
    ctx.fillRect(i * 50, 0, 50, 400);
  }
  ctx.fillStyle = '#e11d48';
  ctx.fillRect(375, 175, 50, 50);
  return canvas;
}
