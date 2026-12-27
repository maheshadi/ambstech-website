export const SITE = {
  url: 'https://ambstech.com',
  name: 'AMBSTech',
  legalName: 'AMBSTech LLC',
  indiaLegalName: 'AMBSTech Innovations Private Limited',
  tagline: 'IT consulting, cloud, data & AI and cybersecurity — from strategy to 24/7 operations.',
  phone: '+1 (346) 780-2220',
  phoneTel: '+13467802220',
  email: 'salesinq@ambstech.com',
  careersEmail: 'careers@ambstech.com',
  addressLines: ['Katy, TX 77494', 'United States'],
  linkedin: 'https://www.linkedin.com/company/ambstech/',
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT || '/api/contact.php',
  bookingUrl: import.meta.env.PUBLIC_BOOKING_URL || '',
  year: new Date().getFullYear(),
} as const;

export const PLATFORMS = [
  'AWS',
  'AWS GovCloud',
  'Microsoft Azure',
  'Azure Government',
  'Google Cloud',
  'Salesforce',
  'Snowflake',
  'Databricks',
  'ServiceNow',
  'Kubernetes',
  'Terraform',
  'CrowdStrike',
] as const;

export const STATS = [
  { value: '15', suffix: '', label: 'years of experience', numeric: 15 },
  { value: '90+', suffix: '+', label: 'projects delivered', numeric: 90 },
  { value: '20+', suffix: '+', label: 'enterprise platforms supported', numeric: 20 },
  { value: '24/7', suffix: '', label: 'monitoring & support', numeric: null },
] as const;

export const ORG_JSONLD = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/images/logo.png`,
  email: SITE.email,
  telephone: SITE.phone,
  sameAs: [SITE.linkedin],
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: SITE.phone,
      email: SITE.email,
      contactType: 'sales',
      areaServed: 'US',
    },
  ],
};

export function breadcrumbJsonLd(items: Array<{ name: string; path: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}
