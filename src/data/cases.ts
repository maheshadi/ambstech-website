export interface StateInitiative {
  agencyType: string;
  title: string;
  scope: string;
  outcome: string;
}

export interface CaseStudy {
  slug: string;
  title: string;
  industry: string;
  industryName: string;
  serviceSlugs: string[];
  client: string;
  duration: string;
  metric: { value: string; label: string };
  metrics: Array<{ value: string; label: string }>;
  summary: string;
  challenge: string;
  approach: string[];
  initiatives?: StateInitiative[];
  results: string;
  quote: { text: string; attribution: string };
  tech: string[];
  isSample?: boolean;
}

// NOTE: Case studies marked isSample: true are illustrative placeholders —
// replace with client-approved engagements before production launch.
export const CASES: CaseStudy[] = [
  {
    slug: 'state-agency-modernization',
    title: 'Modernizing mission-critical systems across state government agencies',
    industry: 'public-sector',
    industryName: 'State & Local Government',
    serviceSlugs: ['cloud', 'cybersecurity', 'salesforce', 'data-ai', 'devops'],
    client: 'Multiple State Agencies (names withheld under NDA)',
    duration: 'Multi-year programs',
    metric: { value: '42%', label: 'faster citizen & agency service delivery' },
    metrics: [
      { value: '42%', label: 'faster service & case processing' },
      { value: '99.95%', label: 'availability across statewide portals' },
      { value: '100%', label: 'NIST 800-53 & Section 508 aligned' },
    ],
    summary:
      'Generalized outcomes across state human services, licensing, workforce, and infrastructure agencies — spanning GovCloud, case management, interagency data, and cybersecurity.',
    challenge:
      'State agencies operate high-stakes public programs on ageing monoliths and siloed databases under tight legislative budgets, strict procurement governance, and expanding federal compliance mandates. Big-bang rewrites carry unacceptable operational risk, yet manual workarounds slow citizen services and strain frontline staff.',
    approach: [
      'Deliver incremental, modular modernization slices every 60–90 days instead of risky multi-year big-bang cut-overs',
      'Codify NIST 800-53, StateRAMP, and HIPAA-aligned AWS GovCloud & Azure Government landing zones from Sprint 0',
      'Build Section 508 / WCAG 2.2 AA accessible citizen portals and mobile field tools alongside agency staff',
      'Unify interagency data exchanges, automated compliance reporting, and co-managed hand-off to state IT teams',
    ],
    initiatives: [
      {
        agencyType: 'Human & Constituent Services',
        title: 'Modular Cloud Case Management & Field Mobility',
        scope:
          'Replaced fragmented legacy intake and eligibility screens with cloud-native case management, mobile field assessments, automated document workflows, and live supervisor workload dashboards.',
        outcome: '42% faster case intake & processing with real-time field-to-office synchronization.',
      },
      {
        agencyType: 'Licensing, Permitting & Workforce',
        title: 'Accessible Self-Service Citizen & Provider Portals',
        scope:
          'Launched Section 508 / WCAG 2.2 AA compliant online application, renewal, and status-tracking portals built on Salesforce Public Sector Solutions and OmniStudio with automated notifications.',
        outcome: 'Reduced manual paper backlogs and cut average application turnaround from weeks to days.',
      },
      {
        agencyType: 'Enterprise State IT & Infrastructure',
        title: 'GovCloud Landing Zones & Legacy Workload Migration',
        scope:
          'Architected Terraform-managed AWS GovCloud and Azure Government landing zones with centralized SIEM logging, IAM/MFA, and wave-based workload migration with rehearsed rollback plans.',
        outcome: '99.95% statewide availability with lower infrastructure overhead and audit-ready controls.',
      },
      {
        agencyType: 'Interagency Data & Analytics',
        title: 'Governed Cross-Agency Data Platform & Reporting',
        scope:
          'Consolidated siloed program databases into a governed cloud data warehouse with automated data-quality checks, role-based access controls, and executive compliance & funding dashboards.',
        outcome: 'Eliminated manual spreadsheet reconciliation and accelerated state & federal reporting cycles.',
      },
    ],
    results:
      'Across state human services, licensing, workforce, and enterprise IT programs, modular cloud modernization cut processing times by up to 42%, improved portal reliability to 99.95%, and gave agency leaders real-time operational and compliance visibility without disrupting citizen services.',
    quote: {
      text: 'Modernizing in modular, audit-ready phases let our teams deliver measurable improvements to citizens and staff in months rather than waiting years for a risky cut-over.',
      attribution: 'IT Modernization Program Lead, State Agency Partner',
    },
    tech: ['AWS GovCloud', 'Azure Government', 'Salesforce Public Sector', 'OmniStudio', 'Terraform', 'Power BI', 'Entra ID', 'NIST 800-53'],
    isSample: true,
  },
  {
    slug: 'hospital-cloud',
    title: 'A regional hospital network moves 220 workloads to Azure',
    industry: 'healthcare',
    industryName: 'Healthcare',
    serviceSlugs: ['cloud', 'managed-it'],
    client: 'Regional hospital network (name withheld)',
    duration: '9 months',
    metric: { value: '38%', label: 'lower monthly infrastructure cost' },
    metrics: [
      { value: '38%', label: 'lower infrastructure cost' },
      { value: '0', label: 'patient-facing outages during cut-over' },
      { value: '220', label: 'workloads migrated' },
    ],
    summary: 'Phased migration with zero patient-facing downtime and a HIPAA-aligned landing zone.',
    challenge:
      'The network ran clinical and back-office systems in two ageing data centres with a hardware refresh due in under a year. Any outage would affect patient care, and every change had to stay within HIPAA requirements.',
    approach: [
      'Discovered and scored 260 applications for migration readiness',
      'Built a HIPAA-aligned Azure landing zone as code',
      'Migrated in eleven waves with replication and tested rollback',
      'Handed over to a 24/7 managed operations team',
    ],
    results:
      'Both data centres were retired on schedule. Monthly infrastructure spend fell by 38% after rightsizing, and the IT team now spends its time on clinical projects instead of hardware.',
    quote: {
      text: 'The migration was so well planned that most of our clinicians never noticed it happened.',
      attribution: 'CIO, regional hospital network',
    },
    tech: ['Azure', 'Azure Migrate', 'Terraform', 'Microsoft Defender', 'Veeam'],
    isSample: true,
  },
  {
    slug: 'lender-genai',
    title: 'A consumer lender launches a GenAI service assistant in 10 weeks',
    industry: 'financial-services',
    industryName: 'Financial Services',
    serviceSlugs: ['data-ai', 'cybersecurity'],
    client: 'Consumer lender (name withheld)',
    duration: '10 weeks',
    metric: { value: '61%', label: 'of routine questions resolved automatically' },
    metrics: [
      { value: '61%', label: 'routine questions auto-resolved' },
      { value: '10 wks', label: 'from kick-off to production' },
      { value: '100%', label: 'of answers logged for audit' },
    ],
    summary:
      'Retrieval-augmented assistant over policy documents with audit logging, PII redaction and human hand-off.',
    challenge:
      'Service agents spent most of their day answering the same policy questions. Leadership wanted GenAI but compliance would not accept a tool without audit trails and data controls.',
    approach: [
      'Ran a two-week AI readiness assessment and picked one high-volume use case',
      'Built retrieval over 4,000 approved policy documents',
      'Added PII redaction, role-based access and full conversation logging',
      'Launched with human hand-off and weekly evaluation reviews',
    ],
    results:
      'The assistant now resolves the majority of routine policy questions and drafts answers for the rest, cutting average handling time while giving compliance a complete audit trail.',
    quote: {
      text: 'They made GenAI something our compliance team could say yes to.',
      attribution: 'Head of Customer Operations, consumer lender',
    },
    tech: ['Azure OpenAI', 'Azure AI Search', 'Python', 'Entra ID', 'Power BI'],
    isSample: true,
  },
  {
    slug: 'payments-devops',
    title: 'A payments provider goes from monthly to daily software releases',
    industry: 'financial-services',
    industryName: 'Financial Services',
    serviceSlugs: ['devops', 'it-strategy'],
    client: 'Payments technology provider (name withheld)',
    duration: '6 months',
    metric: { value: '12×', label: 'faster release cadence' },
    metrics: [
      { value: '12×', label: 'more frequent releases' },
      { value: '−70%', label: 'change failure rate' },
      { value: '45 min', label: 'from commit to production' },
    ],
    summary: 'Terraform, GitHub Actions and Kubernetes platform with automated security scans.',
    challenge:
      'Merchant-portal and payment-API software shipped once a month after a weekend of manual deployment. Failures were common and fixes took days.',
    approach: [
      'Measured the baseline with DORA metrics',
      'Codified every environment in Terraform',
      'Built golden-path pipelines with automated tests and security scans',
      'Moved services to a managed Kubernetes platform with GitOps',
    ],
    results:
      'Teams now release daily with far fewer failed changes, and rollbacks take minutes instead of a weekend.',
    quote: {
      text: "Release day used to be a weekend event. Now it's a non-event.",
      attribution: 'VP Engineering, payments technology provider',
    },
    tech: ['AWS EKS', 'Terraform', 'GitHub Actions', 'Argo CD', 'Datadog'],
    isSample: true,
  },
  {
    slug: 'retailer-data',
    title: 'A specialty retailer builds a single view of the customer',
    industry: 'retail',
    industryName: 'Retail',
    serviceSlugs: ['salesforce', 'data-ai'],
    client: 'Specialty retailer (name withheld)',
    duration: '5 months',
    metric: { value: '24%', label: 'lift in repeat purchases' },
    metrics: [
      { value: '24%', label: 'lift in repeat purchases' },
      { value: '3', label: 'systems unified' },
      { value: '1 day', label: 'to launch a new campaign' },
    ],
    summary: 'Salesforce, Snowflake and a customer-360 model powering personalized campaigns.',
    challenge:
      'Store, e-commerce and loyalty data lived in three systems, so marketing could not see who its best customers were or personalize offers.',
    approach: [
      'Unified customer records in Snowflake with identity resolution',
      'Connected Salesforce Marketing Cloud to the unified profile',
      'Built propensity models for next-best offer',
      'Trained the marketing team on self-service segmentation',
    ],
    results:
      'Marketing now launches targeted campaigns in a day instead of weeks, and repeat purchases rose by about a quarter.',
    quote: {
      text: 'For the first time we can see a customer across every channel.',
      attribution: 'CMO, specialty retailer',
    },
    tech: ['Salesforce Marketing Cloud', 'Snowflake', 'dbt', 'Tableau'],
    isSample: true,
  },
];

export const CASE_BY_SLUG = Object.fromEntries(CASES.map((c) => [c.slug, c]));

// 4-card homepage & highlight strip — one flagship result per industry
export const FEATURED_HOME_CASES = [
  CASE_BY_SLUG['state-agency-modernization'],
  CASE_BY_SLUG['hospital-cloud'],
  CASE_BY_SLUG['lender-genai'],
  CASE_BY_SLUG['retailer-data'],
].filter(Boolean);
