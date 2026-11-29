import { describe, expect, it } from 'vitest';
import { resizeBox, roundBox } from './box.util';

const start = { x: 100, y: 100, width: 200, height: 100 };

describe('resizeBox', () => {
  it('moves only the edges the handle owns', () => {
    expect(resizeBox(start, 'se', 50, 20, 8)).toEqual({ x: 100, y: 100, width: 250, height: 120 });
    expect(resizeBox(start, 'nw', 50, 20, 8)).toEqual({ x: 150, y: 120, width: 150, height: 80 });
    expect(resizeBox(start, 'e', 50, 999, 8)).toEqual({ x: 100, y: 100, width: 250, height: 100 });
  });

  it('stops at the minimum size instead of flipping', () => {
    expect(resizeBox(start, 'w', 500, 0, 8)).toEqual({ x: 292, y: 100, width: 8, height: 100 });
    expect(resizeBox(start, 'n', 0, 500, 8)).toEqual({ x: 100, y: 192, width: 200, height: 8 });
  });
});

describe('roundBox', () => {
  it('rounds edges to whole pixels', () => {
    expect(roundBox({ x: 10.4, y: 10.6, width: 20.2, height: 5.1 })).toEqual({
      x: 10,
      y: 11,
      width: 21,
      height: 5,
    });
  });
});
