export class TemplateNotFoundError extends Error {
  readonly code = 'TEMPLATE_NOT_FOUND';

  constructor(readonly templateId: string) {
    super(`Template ${templateId} was not found`);
    this.name = 'TemplateNotFoundError';
  }
}
