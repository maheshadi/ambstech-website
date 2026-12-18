import type { IconName } from './services';

export interface IndustryItem {
  slug: string;
  name: string;
  icon: IconName;
  intro: string;
  challenges: string[];
  solutions: string[];
  compliance: string[];
  serviceSlugs: string[];
  detailHref?: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'public-sector',
    name: 'State & Local Government',
    icon: 'scale',
    detailHref: '/public-sector',
    intro:
      'Modernize legacy agency systems, adopt GovCloud and governed AI, and deliver accessible citizen services — backed by experienced state-sector delivery and procurement expertise.',
    challenges: [
      'Ageing mainframe and monolithic agency systems',
      'Strict procurement, audit, and public-records mandates',
      'Interagency data silos and WCAG / Section 508 requirements',
    ],
    solutions: [
      'Phased legacy modernization and AWS GovCloud / Azure Government landing zones',
      'Accessible citizen portals and Salesforce Public Sector Solutions',
      'Governed data platforms, cybersecurity, and Prime / Subcontractor RFP teaming',
    ],
    compliance: ['NIST 800-53', 'StateRAMP / GovRAMP', 'Section 508 / WCAG 2.2 AA', 'HIPAA'],
    serviceSlugs: ['cloud', 'cybersecurity', 'data-ai', 'salesforce'],
  },
  {
    slug: 'healthcare',
    name: 'Healthcare & Life Sciences',
    icon: 'heart',
    intro:
      'Secure, compliant platforms that connect clinical and operational data — without putting patient trust at risk.',
    challenges: [
      'Legacy EHR and on-premises systems',
      'Strict HIPAA and data-residency rules',
      'Clinician time lost to admin work',
    ],
    solutions: [
      'HIPAA-aligned cloud landing zones',
      'EHR integration and interoperability (HL7/FHIR)',
      'GenAI for documentation and patient-service triage',
    ],
    compliance: ['HIPAA', 'HITRUST', 'GDPR'],
    serviceSlugs: ['cloud', 'cybersecurity', 'data-ai'],
  },
  {
    slug: 'financial-services',
    name: 'Banking & Financial Services',
    icon: 'bank',
    intro:
      'Modernize core platforms, detect fraud earlier and adopt AI with the audit trail regulators expect.',
    challenges: [
      'Ageing core systems',
      'Rising fraud and cyber threats',
      'Pressure to adopt AI under tight regulation',
    ],
    solutions: [
      'Core and payments modernization',
      'Real-time fraud analytics',
      'Governed GenAI for service and operations',
    ],
    compliance: ['SOC 2', 'PCI DSS', 'SOX'],
    serviceSlugs: ['data-ai', 'cybersecurity', 'it-strategy'],
  },
  {
    slug: 'retail',
    name: 'Retail & Consumer',
    icon: 'cart',
    intro:
      'Unify customer, product and inventory data to personalize every channel and forecast demand.',
    challenges: [
      'Fragmented customer data',
      'Inventory and demand volatility',
      'Seasonal traffic peaks',
    ],
    solutions: [
      'Customer 360 on Salesforce',
      'Demand forecasting models',
      'Elastic cloud commerce platforms',
    ],
    compliance: ['PCI DSS', 'GDPR', 'CCPA'],
    serviceSlugs: ['salesforce', 'data-ai', 'cloud'],
  },
];

export const NAICS_CODES = [
  { code: '541511', label: 'Custom Computer Programming Services' },
  { code: '541512', label: 'Computer Systems Design Services' },
  { code: '541513', label: 'Computer Facilities Management Services' },
  { code: '541519', label: 'Other Computer Related Services' },
  { code: '541611', label: 'Administrative Management & General Management Consulting' },
] as const;
