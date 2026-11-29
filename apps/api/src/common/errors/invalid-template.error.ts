export class InvalidTemplateError extends Error {
  readonly code = 'INVALID_TEMPLATE';

  constructor(
    readonly templateId: string,
    options?: ErrorOptions,
  ) {
    super(
      `Template ${templateId} has a scene that cannot be rendered`,
      options,
    );
    this.name = 'InvalidTemplateError';
  }
}
