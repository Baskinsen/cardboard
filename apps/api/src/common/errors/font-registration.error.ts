export class FontRegistrationError extends Error {
  readonly code = 'FONT_REGISTRATION_FAILED';

  constructor(readonly faces: readonly string[]) {
    super(`Fonts failed to register: ${faces.join(', ')}`);
    this.name = 'FontRegistrationError';
  }
}
