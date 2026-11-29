export type ImageRefusalReason =
  | 'invalid-url'
  | 'not-https'
  | 'blocked-address'
  | 'too-many-redirects'
  | 'bad-status'
  | 'not-an-image'
  | 'too-large'
  | 'timeout'
  | 'unreadable'
  | 'upload-missing';

export interface LookupAddress {
  readonly address: string;
  readonly family: number;
}
