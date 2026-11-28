import { describe, expect, it } from 'vitest';
import { gradientLine, placeImage, textAnchorX } from './geometry.util.ts';

const box = { x: 0, y: 0, width: 200, height: 100 };

describe('gradientLine', () => {
  it('runs bottom to top at 0deg, like CSS', () => {
    const line = gradientLine(box, 0);
    expect(line.x0).toBeCloseTo(100);
    expect(line.y0).toBeCloseTo(100);
    expect(line.x1).toBeCloseTo(100);
    expect(line.y1).toBeCloseTo(0);
  });

  it('runs left to right at 90deg', () => {
    const line = gradientLine(box, 90);
    expect(line.x0).toBeCloseTo(0);
    expect(line.x1).toBeCloseTo(200);
    expect(line.y0).toBeCloseTo(50);
  });
});

describe('placeImage', () => {
  const wide = { width: 400, height: 100 };

  it('contain letterboxes a wide image inside the box', () => {
    expect(placeImage(wide, box, 'contain')).toEqual({
      sx: 0,
      sy: 0,
      sw: 400,
      sh: 100,
      dx: 0,
      dy: 25,
      dw: 200,
      dh: 50,
    });
  });

  it('cover crops the centre of a wide image to fill the box', () => {
    expect(placeImage(wide, box, 'cover')).toEqual({
      sx: 100,
      sy: 0,
      sw: 200,
      sh: 100,
      dx: 0,
      dy: 0,
      dw: 200,
      dh: 100,
    });
  });
});

describe('textAnchorX', () => {
  it('anchors left, centre and right edges', () => {
    expect([
      textAnchorX(box, 'left'),
      textAnchorX(box, 'center'),
      textAnchorX(box, 'right'),
    ]).toEqual([0, 100, 200]);
  });
});
