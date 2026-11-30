import { SlidingWindowLimiter } from './sliding-window-limiter.js';

describe('SlidingWindowLimiter', () => {
  it('allows up to the limit within a window, then refuses', () => {
    const limiter = new SlidingWindowLimiter(2, 1000);

    expect(limiter.take('ip', 0)).toEqual({
      allowed: true,
      remaining: 1,
      retryAfterMs: 0,
    });
    expect(limiter.take('ip', 100).allowed).toBe(true);
    expect(limiter.take('ip', 200)).toEqual({
      allowed: false,
      remaining: 0,
      retryAfterMs: 800,
    });
  });

  it('allows again once the oldest request leaves the window', () => {
    const limiter = new SlidingWindowLimiter(1, 1000);
    limiter.take('ip', 0);

    expect(limiter.take('ip', 999).allowed).toBe(false);
    expect(limiter.take('ip', 1000).allowed).toBe(true);
  });

  it('counts each key separately', () => {
    const limiter = new SlidingWindowLimiter(1, 1000);
    limiter.take('a', 0);

    expect(limiter.take('b', 0).allowed).toBe(true);
  });

  it('drops expired keys once over the key limit', () => {
    const limiter = new SlidingWindowLimiter(1, 1000, 1);
    limiter.take('a', 0);
    limiter.take('b', 2000);

    expect(limiter.take('a', 2000).allowed).toBe(true);
  });
});
