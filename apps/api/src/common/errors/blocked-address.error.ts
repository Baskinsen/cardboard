export class BlockedAddressError extends Error {
  readonly code = 'BLOCKED_ADDRESS';

  constructor(readonly hostname: string) {
    super(`${hostname} resolves to an address that is not public`);
    this.name = 'BlockedAddressError';
  }
}
