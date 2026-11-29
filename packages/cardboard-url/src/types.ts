export type CardFields = Readonly<Record<string, string>>;

export interface CardUrlInput {
  readonly baseUrl: string;
  readonly templateId: string;
  readonly secret: string;
  readonly fields?: CardFields;
}
