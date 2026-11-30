export class MissingSigningKeyError extends Error {
  readonly code = 'MISSING_SIGNING_KEY';

  constructor() {
    super(
      'cardboard-url: no signing key. Set CARDBOARD_SIGNING_KEY to the key from your Cardboard dashboard.',
    );
    this.name = 'MissingSigningKeyError';
  }
}
