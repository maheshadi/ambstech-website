import type { IconName } from './services';

export interface IndustryCapability {
  icon: IconName;
  title: string;
  desc: string;
}

export interface IndustryComplianceBadge {
  name: string;
  detail: string;
}

export interface IndustryItem {
  slug: string;
  name: string;
  shortName: string;
  icon: IconName;
  intro: string;
  challenges: string[];
  solutions: string[];
  compliance: string[];
  serviceSlugs: string[];
  detailHref: string;
  // Dedicated detail-page fields (used by /industries/[slug].astro)
  eyebrow?: string;
  heroTitleHtml?: string;
  heroLead?: string;
  capabilitiesTitle?: string;
  capabilitiesLead?: string;
  capabilities?: IndustryCapability[];
  complianceTitle?: string;
  complianceLead?: string;
  complianceBadges?: IndustryComplianceBadge[];
  engagementHeading?: string;
  engagementLead?: string;
  engagementModels?: Array<{ title: string; detail: string }>;
  caseSlug?: string;
  faqs?: Array<{ question: string; answer: string }>;
  ctaTitleHtml?: string;
}

export const INDUSTRIES: IndustryItem[] = [
  {
    slug: 'public-sector',
    name: 'State & Local Government',
    shortName: 'Public Sector',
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
    shortName: 'Healthcare',
    icon: 'heart',
    detailHref: '/industries/healthcare',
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
    serviceSlugs: ['cloud', 'cybersecurity', 'data-ai', 'salesforce'],
    eyebrow: 'Industry · Healthcare & Life Sciences',
    heroTitleHtml: `Resilient, HIPAA-ready IT for <span class="text-accent">healthcare &amp; life sciences</span>`,
    heroLead:
      'We help health systems, payers, and life-sciences organizations modernize clinical infrastructure, unify patient data, and adopt governed AI — with zero disruption to patient care.',
    capabilitiesTitle: 'Built for clinical uptime and patient trust',
    capabilitiesLead:
      'From retiring ageing hospital data centers to deploying HL7/FHIR interoperability and Health Cloud portals, every system is engineered for availability and auditability.',
    capabilities: [
      {
        icon: 'cloud',
        title: 'HIPAA-Aligned Cloud & Data Center Exit',
        desc: 'Wave-based migrations to AWS and Microsoft Azure with BAA-covered landing zones, automated backup/DR, and zero patient-facing downtime.',
      },
      {
        icon: 'loop',
        title: 'EHR Integration & HL7 / FHIR Interoperability',
        desc: 'Connect Epic, Cerner, labs, imaging, and payer feeds through modern APIs and MuleSoft integrations for a unified clinical view.',
      },
      {
        icon: 'brain',
        title: 'Governed Clinical & Operational AI',
        desc: 'Private-tenancy GenAI assistants for clinical documentation, prior-authorization triage, and policy lookup with strict PHI redaction.',
      },
      {
        icon: 'shield',
        title: 'Healthcare Cybersecurity & Ransomware Defense',
        desc: 'Zero-trust segmentation, endpoint EDR, privileged identity controls, and 24/7 threat monitoring protecting clinical networks.',
      },
      {
        icon: 'layers',
        title: 'Salesforce Health Cloud & Patient Portals',
        desc: 'Care coordination, referral management, and WCAG 2.2 AA accessible patient/member engagement portals integrated with EHRs.',
      },
      {
        icon: 'headset',
        title: '24/7 Managed Clinical IT Operations',
        desc: 'Round-the-clock infrastructure monitoring, CVE patching, and SLA-backed escalation alongside your internal hospital IT team.',
      },
    ],
    complianceTitle: 'Security and privacy built into every clinical workflow',
    complianceLead:
      'We codify healthcare security controls as code so HIPAA audits, HITRUST assessments, and third-party risk reviews stay continuously green.',
    complianceBadges: [
      { name: 'HIPAA & HITECH', detail: 'Technical safeguards, encryption & BAA architectures' },
      { name: 'HITRUST CSF', detail: 'Controls mapping & continuous audit evidence' },
      { name: 'HL7 / FHIR R4', detail: 'Standards-based clinical interoperability' },
      { name: 'FDA 21 CFR Part 11', detail: 'Audit trails & electronic records for life sciences' },
      { name: 'SOC 2 Type II', detail: 'Security, availability & confidentiality controls' },
      { name: 'WCAG 2.2 AA', detail: 'Accessible patient & member digital experiences' },
    ],
    engagementHeading: 'How we partner with healthcare teams',
    engagementLead:
      'Whether retiring legacy hospital hardware or launching a governed clinical AI workflow, we structure engagements around clinical safety windows and measurable ROI.',
    engagementModels: [
      { title: 'Zero-downtime migration waves', detail: 'Cut-overs scheduled around clinical windows with tested rollback paths.' },
      { title: '2-week AI & data readiness', detail: 'Fixed-fee review of PHI governance, EHR feeds, and prioritized clinical AI use cases.' },
      { title: 'Co-managed 24/7 operations', detail: 'Augment your internal IT team with round-the-clock monitoring, patching, and DR.' },
      { title: 'Audit-ready documentation', detail: 'Runbooks, architecture decision records, and compliance evidence delivered every sprint.' },
    ],
    caseSlug: 'hospital-cloud',
    faqs: [
      {
        question: 'How do you migrate clinical workloads without disrupting patient care?',
        answer:
          'We score every application for dependencies, migrate in small replicated waves during agreed clinical maintenance windows, and rehearse rollback paths before each cut-over.',
      },
      {
        question: 'Can GenAI be used safely with PHI?',
        answer:
          'Yes — when deployed inside your own cloud tenancy (Azure OpenAI / AWS Bedrock) under a BAA with zero-data-retention, PII/PHI redaction, role-based access, and full audit logging.',
      },
      {
        question: 'Do you integrate with existing EHR systems like Epic or Cerner?',
        answer:
          'Yes. We build HL7/FHIR and API-led integrations connecting EHRs with cloud data platforms, Salesforce Health Cloud, and analytics tools.',
      },
      {
        question: 'Can you work alongside our internal hospital IT staff?',
        answer:
          'Yes. Co-managed delivery and 24/7 operations are our most common model for healthcare organizations.',
      },
    ],
    ctaTitleHtml: `Modernizing clinical systems or <span class="text-accent">healthcare cloud</span>?`,
  },
  {
    slug: 'financial-services',
    name: 'Banking & Financial Services',
    shortName: 'Financial Services',
    icon: 'bank',
    detailHref: '/industries/financial-services',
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
    serviceSlugs: ['data-ai', 'cybersecurity', 'devops', 'it-strategy'],
    eyebrow: 'Industry · Banking & Financial Services',
    heroTitleHtml: `Audit-ready modernization for <span class="text-accent">banking &amp; financial services</span>`,
    heroLead:
      'We help banks, lenders, payments providers, and wealth firms modernize core platforms, accelerate compliant software delivery, and deploy GenAI that passes risk and regulatory review.',
    capabilitiesTitle: 'Engineered for high-throughput, regulated finance',
    capabilitiesLead:
      'Combine rapid product delivery with rigorous security, immutable audit trails, and real-time risk analytics across retail banking, lending, and payments.',
    capabilities: [
      {
        icon: 'brain',
        title: 'Governed GenAI & Agentic Service Assistants',
        desc: 'Policy-grounded GenAI for customer operations, underwriting support, and compliance research with PII redaction and 100% audit logging.',
      },
      {
        icon: 'loop',
        title: 'DevSecOps & High-Velocity Release Platforms',
        desc: 'Golden-path CI/CD pipelines, Infrastructure as Code, and automated security/compliance gates taking releases from monthly to daily.',
      },
      {
        icon: 'shield',
        title: 'Fraud Analytics & Financial Cybersecurity',
        desc: 'Real-time transaction anomaly detection, zero-trust IAM, encryption/key management, and 24/7 SOC threat triage.',
      },
      {
        icon: 'cloud',
        title: 'Core Banking & Payments Modernization',
        desc: 'Incremental strangler-fig modernization of legacy cores and payment APIs onto resilient, multi-region cloud platforms.',
      },
      {
        icon: 'layers',
        title: 'Salesforce Financial Services Cloud',
        desc: 'Unified advisor, wealth, and commercial-banking workflows integrated with core banking, KYC/AML, and document systems.',
      },
      {
        icon: 'compass',
        title: 'Technology Strategy, FinOps & Governance',
        desc: 'Board-ready modernization roadmaps, DORA/NIST alignment, vendor evaluation, and cloud spend optimization.',
      },
    ],
    complianceTitle: 'Controls designed to satisfy internal risk and regulators',
    complianceLead:
      'Every architecture ships with automated policy-as-code guardrails, separation of duties, and traceable audit evidence built into the pipeline.',
    complianceBadges: [
      { name: 'SOC 2 Type II', detail: 'Automated controls & continuous evidence collection' },
      { name: 'PCI DSS 4.0', detail: 'Cardholder data segmentation & encryption' },
      { name: 'SOX ITGCs', detail: 'Change management, access reviews & audit trails' },
      { name: 'GLBA & FFIEC', detail: 'Financial privacy & operational resilience' },
      { name: 'NIST CSF / Zero Trust', detail: 'Least-privilege IAM & continuous monitoring' },
      { name: 'Model Risk & AI Audit', detail: 'Prompt/model versioning & human-in-the-loop governance' },
    ],
    engagementHeading: 'How we partner with financial institutions',
    engagementLead:
      'We align engineering velocity with risk, compliance, and audit stakeholders from day one — so initiatives reach production instead of stalling in review.',
    engagementModels: [
      { title: '10-week governed GenAI delivery', detail: 'From 2-week AI readiness assessment to a production, audit-logged assistant.' },
      { title: 'DORA-driven DevSecOps uplift', detail: 'Baseline delivery metrics, codify environments in Terraform, and automate compliance gates.' },
      { title: 'Compliance-first cloud landing zones', detail: 'Multi-account AWS/Azure foundations with guardrails preventing misconfiguration.' },
      { title: 'Dedicated cross-functional pods', detail: 'Senior cloud, data, security, and Salesforce engineers embedded with your product teams.' },
    ],
    caseSlug: 'lender-genai',
    faqs: [
      {
        question: 'How do you get GenAI approved by legal and compliance teams?',
        answer:
          'We deploy inside your private cloud tenancy with zero training opt-outs, document-level access control, automated PII redaction, citation enforcement, and 100% immutable conversation logging.',
      },
      {
        question: 'Can you help reduce release risk while shipping software faster?',
        answer:
          'Yes. By codifying environments in Terraform, automating security scanning in CI/CD, and adopting GitOps on Kubernetes, our clients cut change failure rates while increasing release cadence.',
      },
      {
        question: 'Do you support PCI DSS 4.0 and SOC 2 readiness?',
        answer:
          'Yes — we run gap assessments, implement missing technical controls, and provide audit-ready evidence through certification.',
      },
      {
        question: 'Are your recommendations vendor-neutral?',
        answer:
          'Yes. We advise based on fit, regulatory alignment, and total cost of ownership rather than resale incentives.',
      },
    ],
    ctaTitleHtml: `Accelerating compliant <span class="text-accent">financial modernization</span>?`,
  },
  {
    slug: 'retail',
    name: 'Retail & Consumer',
    shortName: 'Retail',
    icon: 'cart',
    detailHref: '/industries/retail',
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
    serviceSlugs: ['salesforce', 'data-ai', 'cloud', 'cybersecurity'],
    eyebrow: 'Industry · Retail & Consumer',
    heroTitleHtml: `Connected data and elastic commerce for <span class="text-accent">modern retail</span>`,
    heroLead:
      'We help multi-channel retailers and consumer brands unify store, e-commerce, and loyalty data — powering personalized campaigns, accurate demand forecasting, and peak-season resilience.',
    capabilitiesTitle: 'Built for omnichannel growth and peak-season scale',
    capabilitiesLead:
      'Turn fragmented POS, web, and loyalty silos into a single real-time Customer 360 backed by elastic cloud infrastructure and predictive analytics.',
    capabilities: [
      {
        icon: 'layers',
        title: 'Salesforce Commerce, Marketing & Data Cloud',
        desc: 'Unified customer profiles, personalized omnichannel journeys, loyalty programs, and Agentforce shopping/service assistants.',
      },
      {
        icon: 'brain',
        title: 'Demand Forecasting & Personalization AI',
        desc: 'Machine-learning models for SKU-level inventory forecasting, dynamic pricing, churn prediction, and next-best-offer recommendations.',
      },
      {
        icon: 'cloud',
        title: 'Elastic Cloud & Peak-Traffic Resilience',
        desc: 'Auto-scaling AWS/Azure architectures and FinOps tuning engineered to sail through Black Friday and holiday traffic spikes.',
      },
      {
        icon: 'loop',
        title: 'ERP, POS & Supply-Chain Integration',
        desc: 'Real-time MuleSoft and data-pipeline integrations syncing inventory, orders, fulfillment, and returns across every channel.',
      },
      {
        icon: 'shield',
        title: 'PCI DSS & Customer Data Privacy',
        desc: 'Payment security, bot/account-takeover defense, and automated CCPA/GDPR consent and data-retention controls.',
      },
      {
        icon: 'headset',
        title: '24/7 Store & Commerce Operations',
        desc: 'Proactive monitoring, incident response, and managed Salesforce/cloud operations keeping checkout and stores online around the clock.',
      },
    ],
    complianceTitle: 'Protect customer trust across every channel',
    complianceLead:
      'Safeguard payment flows, loyalty accounts, and first-party customer data while meeting regional privacy and accessibility standards.',
    complianceBadges: [
      { name: 'PCI DSS 4.0', detail: 'Secure checkout, tokenization & network segmentation' },
      { name: 'CCPA / CPRA', detail: 'Consumer privacy rights & consent governance' },
      { name: 'GDPR', detail: 'Cross-border data protection & preference controls' },
      { name: 'WCAG 2.2 AA', detail: 'Accessible storefront & checkout experiences' },
      { name: 'Peak-Season Resilience', detail: 'Load testing, autoscaling & multi-region DR' },
      { name: 'Zero-Trust Commerce', detail: 'API protection, WAF & credential-stuffing defense' },
    ],
    engagementHeading: 'How we partner with retail & consumer brands',
    engagementLead:
      'We tie every technology sprint directly to commercial KPIs — repeat purchase lift, campaign velocity, forecast accuracy, and checkout uptime.',
    engagementModels: [
      { title: 'Customer 360 quick-start', detail: 'Unify POS, e-commerce, and loyalty data in Snowflake/Data Cloud in 8–12 weeks.' },
      { title: 'Peak-readiness & FinOps audit', detail: 'Load-test critical paths, eliminate cloud waste, and harden failover before Q4.' },
      { title: 'Multi-cloud Salesforce delivery', detail: 'Connect Commerce, Service, Marketing, and Data Cloud with MuleSoft.' },
      { title: 'Managed omnichannel run', detail: '24/7 monitoring, release management, and continuous optimization.' },
    ],
    caseSlug: 'retailer-data',
    faqs: [
      {
        question: 'How fast can we unify our store, web, and loyalty customer data?',
        answer:
          'Most retailers see a working Customer 360 in Snowflake or Salesforce Data Cloud within 8–12 weeks, with self-service segmentation ready for marketing teams.',
      },
      {
        question: 'Can you prepare our cloud platform for holiday traffic spikes?',
        answer:
          'Yes. We run load testing, configure Kubernetes/cloud autoscaling, optimize caching, and set up 24/7 alerting and FinOps guardrails so you scale smoothly without overpaying year-round.',
      },
      {
        question: 'Do you integrate Salesforce with our existing ERP and POS systems?',
        answer:
          'Yes — using MuleSoft, APIs, and modern ETL/ELT pipelines (dbt, Airflow, Snowflake) so inventory and order status stay synchronized across channels.',
      },
      {
        question: 'How do you handle CCPA and GDPR requirements in customer analytics?',
        answer:
          'We build consent flags, PII masking, and automated deletion workflows directly into your data warehouse and Marketing Cloud pipelines.',
      },
    ],
    ctaTitleHtml: `Ready to unify your <span class="text-accent">customer &amp; commerce stack</span>?`,
  },
];

export const INDUSTRY_BY_SLUG = Object.fromEntries(INDUSTRIES.map((i) => [i.slug, i]));

export const NAICS_CODES = [
  { code: '541511', label: 'Custom Computer Programming Services' },
  { code: '541512', label: 'Computer Systems Design Services' },
  { code: '541513', label: 'Computer Facilities Management Services' },
  { code: '541519', label: 'Other Computer Related Services' },
  { code: '541611', label: 'Administrative Management & General Management Consulting' },
] as const;
