export class InvalidSignatureError extends Error {
  readonly code = 'INVALID_SIGNATURE';

  constructor() {
    super('This card link is not signed correctly');
    this.name = 'InvalidSignatureError';
  }
}
