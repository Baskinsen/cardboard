import { Test } from '@nestjs/testing';
import { FontsService } from '../fonts/fonts.service.js';
import { RenderService } from './render.service.js';

function pngSize(png: Buffer): { width: number; height: number } {
  return { width: png.readUInt32BE(16), height: png.readUInt32BE(20) };
}

describe('RenderService', () => {
  it('renders the check scene as a 1200x630 PNG', async () => {
    const moduleRef = await Test.createTestingModule({
      providers: [FontsService, RenderService],
    }).compile();
    await moduleRef.init();

    const png = moduleRef.get(RenderService).renderCheck();

    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect(pngSize(png)).toEqual({ width: 1200, height: 630 });
  });
});
