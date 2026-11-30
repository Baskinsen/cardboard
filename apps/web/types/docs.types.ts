export interface GuideFile {
  readonly name: string;
  readonly code: string;
}

export interface Guide {
  readonly id: string;
  readonly label: string;
  readonly note?: string;
  readonly files: readonly GuideFile[];
}

export type SignerLanguage = 'python' | 'ruby' | 'php' | 'go' | 'java';
