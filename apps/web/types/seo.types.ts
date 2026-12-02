export interface Crumb {
  readonly name: string;
  readonly path: string;
}

export interface WebSiteNode {
  readonly '@type': 'WebSite';
  readonly '@id': string;
  readonly url: string;
  readonly name: string;
  readonly description: string;
}

export interface BreadcrumbListItem {
  readonly '@type': 'ListItem';
  readonly position: number;
  readonly name: string;
  readonly item: string;
}

export interface BreadcrumbListNode {
  readonly '@type': 'BreadcrumbList';
  readonly itemListElement: readonly BreadcrumbListItem[];
}

export interface StructuredData {
  readonly '@context': 'https://schema.org';
  readonly '@graph': readonly (WebSiteNode | BreadcrumbListNode)[];
}
