import { isPublicAddress, publicOnlyLookup } from './address.util.js';

describe('isPublicAddress', () => {
  it.each([
    '127.0.0.1',
    '10.1.2.3',
    '172.16.0.1',
    '192.168.1.10',
    '169.254.169.254',
    '100.64.0.1',
    '0.0.0.0',
    '::1',
    'fc00::1',
    'fe80::1',
    '::ffff:127.0.0.1',
    'not-an-ip',
  ])('refuses %s', (address) => {
    expect(isPublicAddress(address)).toBe(false);
  });

  it.each(['8.8.8.8', '140.82.121.6', '2606:4700::6810:84e5'])(
    'allows %s',
    (address) => {
      expect(isPublicAddress(address)).toBe(true);
    },
  );
});

describe('publicOnlyLookup', () => {
  it('refuses a hostname that resolves to loopback', async () => {
    const error = await new Promise<unknown>((resolve) => {
      publicOnlyLookup('localhost', {}, (lookupError) => resolve(lookupError));
    });
    expect(error).toMatchObject({ code: 'BLOCKED_ADDRESS' });
  });
});
