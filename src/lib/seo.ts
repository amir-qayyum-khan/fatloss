export const SITE_URL = 'https://fatloss.swiftwf.com';
export const SITE_NAME = 'Fat Loss Guide';
export const DEFAULT_OG_IMAGE = '/og-default.png';

export type JsonLdNode = Record<string, unknown>;

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface MedicalPageInput {
  title: string;
  description: string;
  path: string;
  aboutName: string;
  dateModified?: string;
}

export interface CollectionPageInput {
  title: string;
  description: string;
  path: string;
}

/** Build an absolute canonical URL on the Fat Loss Guide domain. */
export function absUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}

/** Escape closing script tags before embedding JSON-LD into HTML. */
export function serializeJsonLd(data: JsonLdNode | JsonLdNode[]): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

const publisherOrg: JsonLdNode = {
  '@type': 'Organization',
  name: SITE_NAME,
  url: `${SITE_URL}/`,
};

/** JSON-LD for the Fat Loss Guide homepage. */
export function websiteJsonLd(): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    description:
      'A plain-language, evidence-based guide to weight-loss methods, expected results, safety, cost, and medical condition fit.',
    publisher: publisherOrg,
  };
}

/** JSON-LD BreadcrumbList for nested guide pages. */
export function breadcrumbJsonLd(items: BreadcrumbItem[]): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: absUrl(item.path),
    })),
  };
}

/** JSON-LD MedicalWebPage for individual method and health condition guides. */
export function medicalPageJsonLd(input: MedicalPageInput): JsonLdNode {
  const node: JsonLdNode = {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    name: input.title,
    description: input.description,
    url: absUrl(input.path),
    mainEntityOfPage: absUrl(input.path),
    about: {
      '@type': 'MedicalEntity',
      name: input.aboutName,
    },
    publisher: publisherOrg,
  };
  if (input.dateModified) {
    node.dateModified = input.dateModified;
  }
  return node;
}

/** JSON-LD CollectionPage for index, stage, emerging, and news pages. */
export function collectionPageJsonLd(input: CollectionPageInput): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: input.title,
    description: input.description,
    url: absUrl(input.path),
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: `${SITE_URL}/`,
    },
  };
}
