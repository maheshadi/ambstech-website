export type IconName =
  | 'brain'
  | 'cloud'
  | 'shield'
  | 'loop'
  | 'layers'
  | 'headset'
  | 'compass'
  | 'heart'
  | 'bank'
  | 'cart'
  | 'users'
  | 'spark'
  | 'spark4'
  | 'target'
  | 'grad'
  | 'globe'
  | 'scale'
  | 'eye'
  | 'zap'
  | 'phone'
  | 'mail'
  | 'pin'
  | 'clock'
  | 'check'
  | 'alert'
  | 'chat'
  | 'right'
  | 'left'
  | 'down'
  | 'chev'
  | 'plus'
  | 'menu'
  | 'close'
  | 'book';

export interface ServiceItem {
  slug: string;
  name: string;
  icon: IconName;
  scene: string;
  short: string;
  headlinePrefix: string;
  headlineHighlight: string;
  intro: string;
  gets: string[];
  offerings: Array<{ title: string; description: string }>;
  tech: string[];
  caseSlug: string;
  faqs: Array<{ question: string; answer: string }>;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'data-ai',
    name: 'Data, Analytics & AI',
    icon: 'brain',
    scene: 'data-ai',
    short: 'Move AI from pilot to production with governed data platforms, ML models and GenAI assistants.',
    headlinePrefix: 'Put AI to work —',
    headlineHighlight: 'safely and at scale',
    intro:
      'Most AI programmes stall between a promising pilot and a production system people trust. We close that gap: a solid data foundation, models that are monitored, and GenAI that respects your security and compliance rules.',
    gets: [
      'AI readiness assessment and prioritized use-case roadmap',
      'Modern data platform on Snowflake, Databricks or Fabric',
      'Production-grade GenAI assistants with retrieval (RAG) and guardrails',
      'MLOps: versioning, monitoring and drift alerts',
      'Dashboards your leadership team actually uses',
    ],
    offerings: [
      { title: 'AI strategy & readiness', description: 'A two-week, fixed-fee assessment of data, use cases, risk and ROI, ending in a costed roadmap.' },
      { title: 'Generative AI & agents', description: 'Assistants and agents grounded in your documents and systems, with access control, audit logging and PII redaction.' },
      { title: 'Data engineering', description: 'Pipelines, lakehouse and warehouse design, data quality checks and cataloguing.' },
      { title: 'Machine learning', description: 'Forecasting, classification and recommendation models deployed with MLOps.' },
      { title: 'Analytics & BI', description: 'Semantic models and self-service dashboards in Power BI, Tableau or Looker.' },
      { title: 'Responsible AI', description: 'Policies, evaluation harnesses and human-in-the-loop review that satisfy auditors.' },
    ],
    tech: ['Snowflake', 'Databricks', 'Microsoft Fabric', 'Azure OpenAI', 'Anthropic Claude', 'AWS Bedrock', 'Power BI', 'Airflow', 'dbt'],
    caseSlug: 'lender-genai',
    faqs: [
      { question: 'Is our data ready for AI?', answer: 'Usually partly. The readiness assessment tells you which use cases your data supports today and what to fix first.' },
      { question: 'Will our data be used to train public models?', answer: 'No. We deploy on enterprise endpoints in your own cloud tenancy with training opt-outs and data-residency controls.' },
      { question: 'How long until something is in production?', answer: 'A scoped GenAI assistant typically reaches production in 8–12 weeks after discovery.' },
    ],
  },
  {
    slug: 'cloud',
    name: 'Cloud Consulting & Migration',
    icon: 'cloud',
    scene: 'cloud',
    short: 'Assess, plan and migrate with minimal disruption — then optimize for cost and performance.',
    headlinePrefix: 'Move to the cloud',
    headlineHighlight: 'without the disruption',
    intro:
      'We assess your existing infrastructure, build a cloud adoption roadmap and execute the migration in controlled waves. After go-live our engineers keep tuning performance and cost so the business case keeps paying off.',
    gets: [
      'Application and infrastructure discovery with a migration-readiness score',
      'Secure landing zone on AWS, Azure or Google Cloud',
      'Wave-based migration plan with rollback for every workload',
      'FinOps reporting and rightsizing after go-live',
      'Runbooks and knowledge transfer to your team',
    ],
    offerings: [
      { title: 'Cloud strategy & business case', description: 'TCO modelling, platform selection and a roadmap aligned to your business goals.' },
      { title: 'Landing zones', description: 'Account structure, networking, identity and guardrails as code.' },
      { title: 'Migration & modernization', description: 'Rehost, replatform or refactor — chosen per workload, executed in waves.' },
      { title: 'Hybrid & multi-cloud', description: 'Consistent operations across on-premises and multiple clouds.' },
      { title: 'Cost optimization (FinOps)', description: 'Rightsizing, reserved capacity, tagging and showback dashboards.' },
      { title: 'Disaster recovery', description: 'Cross-region backup and recovery designed to your RTO and RPO targets.' },
    ],
    tech: ['AWS', 'Microsoft Azure', 'Google Cloud', 'VMware', 'Terraform', 'Azure Migrate', 'AWS MGN', 'CloudHealth'],
    caseSlug: 'hospital-cloud',
    faqs: [
      { question: 'How do you avoid downtime during migration?', answer: 'Workloads move in small waves with replication, cut-over windows agreed with your teams and a tested rollback path.' },
      { question: 'Which cloud should we choose?', answer: 'It depends on your existing licences, skills and workloads. We give a vendor-neutral recommendation in the strategy phase.' },
      { question: 'Can you help after we have migrated?', answer: 'Yes — our Managed IT and FinOps services cover operations and continuous cost optimization.' },
    ],
  },
  {
    slug: 'cybersecurity',
    name: 'Cybersecurity',
    icon: 'shield',
    scene: 'cybersecurity',
    short: 'Assessments, identity, encryption and continuous monitoring aligned to your compliance needs.',
    headlinePrefix: 'Security that',
    headlineHighlight: 'keeps pace with your business',
    intro:
      'We protect your business with vulnerability assessments, compliance audits and real-time threat monitoring — and we fix what we find. Our end-to-end services cover network and endpoint security, encryption and identity & access management.',
    gets: [
      'Risk assessment with a prioritized remediation plan',
      'Identity & access management with MFA and least privilege',
      '24/7 threat monitoring and incident response',
      'Compliance readiness for SOC 2, HIPAA, PCI DSS and GDPR',
      'Board-ready security reporting',
    ],
    offerings: [
      { title: 'Security assessments', description: 'Vulnerability scanning, penetration testing and cloud posture reviews.' },
      { title: 'Identity & access (IAM)', description: 'SSO, MFA, privileged access and joiner-mover-leaver automation.' },
      { title: 'Network & endpoint', description: 'Zero-trust networking, EDR rollout and hardening baselines.' },
      { title: 'Data protection', description: 'Encryption, key management, DLP and backup immutability.' },
      { title: 'Managed detection & response', description: '24/7 monitoring, triage and incident response playbooks.' },
      { title: 'Governance & compliance', description: 'Policies, controls mapping and audit support.' },
    ],
    tech: ['Microsoft Defender', 'CrowdStrike', 'Okta', 'Entra ID', 'Palo Alto', 'Wiz', 'Splunk', 'HashiCorp Vault'],
    caseSlug: 'lender-genai',
    faqs: [
      { question: 'Do you replace our existing security tools?', answer: 'Not by default. We start with what you own and only recommend changes where there is a clear gap.' },
      { question: 'Can you help us pass a SOC 2 audit?', answer: 'Yes. We run a readiness assessment, implement the missing controls and support you through the audit.' },
      { question: 'Do you provide incident response?', answer: 'Yes, as part of managed detection & response or as a retained service.' },
    ],
  },
  {
    slug: 'devops',
    name: 'DevOps & Platform Engineering',
    icon: 'loop',
    scene: 'devops',
    short: 'CI/CD pipelines, infrastructure as code and Kubernetes platforms that cut time-to-market.',
    headlinePrefix: 'Ship faster,',
    headlineHighlight: 'break less',
    intro:
      'We help engineering teams streamline development with continuous integration and delivery, infrastructure as code, microservices and Kubernetes-based platforms — reducing time-to-market for new applications.',
    gets: [
      'Delivery maturity assessment against DORA metrics',
      'Golden-path CI/CD pipelines with built-in security scanning',
      'Infrastructure as code for every environment',
      'Production-ready Kubernetes platform',
      'Observability: logs, metrics and traces in one place',
    ],
    offerings: [
      { title: 'CI/CD', description: 'Pipelines on GitHub Actions, GitLab or Azure DevOps with automated tests and approvals.' },
      { title: 'Infrastructure as code', description: 'Terraform and Bicep modules, policy as code and drift detection.' },
      { title: 'Kubernetes platforms', description: 'EKS, AKS or GKE with GitOps, autoscaling and multi-tenant guardrails.' },
      { title: 'DevSecOps', description: 'SAST, dependency and container scanning shifted left into every build.' },
      { title: 'Observability & SRE', description: 'SLOs, alerting and incident runbooks.' },
      { title: 'Microservices', description: 'Domain-driven decomposition and API gateway design.' },
    ],
    tech: ['Kubernetes', 'Terraform', 'GitHub Actions', 'Argo CD', 'Docker', 'Helm', 'Datadog', 'Prometheus', 'Grafana'],
    caseSlug: 'payments-devops',
    faqs: [
      { question: 'We already use Jenkins. Do we have to switch?', answer: 'No. We modernize what you have where it makes sense and migrate only when the benefit is clear.' },
      { question: 'How do you measure improvement?', answer: 'With the four DORA metrics — deployment frequency, lead time, change failure rate and time to restore.' },
      { question: 'Do you build internal developer platforms?', answer: 'Yes, including self-service templates and golden paths on Backstage or similar.' },
    ],
  },
  {
    slug: 'salesforce',
    name: 'Salesforce Solutions',
    icon: 'layers',
    scene: 'salesforce',
    short: 'End-to-end implementation, MuleSoft integration, Data Cloud, Agentforce AI, and Public Sector Solutions across the Salesforce ecosystem.',
    headlinePrefix: 'Get the full value',
    headlineHighlight: 'from Salesforce',
    intro:
      'We help enterprises and public-sector agencies unlock the full Salesforce platform — spanning Sales, Service, Experience, Marketing, Health, and Public Sector Solutions alongside Data Cloud, MuleSoft, OmniStudio, and Agentforce AI. Whether you are modernizing legacy workflows, consolidating orgs, or scaling ongoing operations, we deliver secure, maintainable solutions.',
    gets: [
      'Org health check, architecture review, and multi-cloud roadmap',
      'Implementation across Sales, Service, Marketing, Commerce, Experience, Revenue (CPQ), Health, Financial Services, and Public Sector Solutions',
      'Data Cloud unification, Tableau analytics, and MuleSoft / API integrations with ERP, EHR, and agency systems',
      'Workflow automation and AI agents with Flow, OmniStudio, Slack, and Agentforce',
      'CI/CD release management, security & compliance hardening, admin enablement, and managed Salesforce support',
    ],
    offerings: [
      { title: 'Multi-cloud implementation', description: 'Greenfield and phased rollouts across Sales, Service, Experience, Marketing, Health, and Financial Services Cloud.' },
      { title: 'Public Sector Solutions', description: 'Licensing, permitting, benefits, and case-management portals built with OmniStudio and Section 508 accessibility.' },
      { title: 'Data Cloud & Agentforce AI', description: 'Unified customer and constituent profiles, Flow automation, and governed AI agents grounded in your org data.' },
      { title: 'MuleSoft & enterprise integration', description: 'API-led and event-driven integrations connecting Salesforce with ERP, EHR, data warehouses, and legacy systems.' },
      { title: 'Org modernization & migration', description: 'Technical-debt clean-up, org consolidation, security reviews, and clean migration from legacy CRMs.' },
      { title: 'Managed Salesforce & DevOps', description: 'Ongoing administration, automated release pipelines, enhancements, and SLA-backed support.' },
    ],
    tech: [
      'Agentforce',
      'Data Cloud',
      'Sales Cloud',
      'Service Cloud',
      'Marketing Cloud',
      'Commerce Cloud',
      'Experience Cloud',
      'Revenue Cloud (CPQ)',
      'Tableau',
      'MuleSoft',
      'Slack',
      'Salesforce Platform',
      'Heroku',
      'Public Sector Solutions',
      'Health Cloud',
      'Financial Services Cloud',
      'Net Zero Cloud',
      'OmniStudio',
    ],
    caseSlug: 'state-agency-modernization',
    faqs: [
      { question: 'Can you take over and stabilize an existing Salesforce org?', answer: 'Yes. We start with a comprehensive org health check, resolve performance and security bottlenecks, and establish clean release management before adding new features.' },
      { question: 'Do you implement Public Sector Solutions, Data Cloud, and Agentforce?', answer: 'Yes — we deliver OmniStudio and Public Sector Solutions for state agencies as well as Data Cloud unification and governed Agentforce AI use cases.' },
      { question: 'Do you offer ongoing support after go-live?', answer: 'Yes, through a managed Salesforce retainer with agreed response times, proactive release readiness, and continuous enhancements.' },
    ],
  },
  {
    slug: 'managed-it',
    name: 'Managed IT Services',
    icon: 'headset',
    scene: 'managed-it',
    short: '24/7 monitoring, patching, backup and end-user support with clear SLAs.',
    headlinePrefix: 'IT that runs',
    headlineHighlight: 'around the clock',
    intro:
      'Entrust your IT operations to our team for continuous monitoring, comprehensive support and proactive maintenance — so your people can focus on the business, not on keeping the lights on.',
    gets: [
      '24/7 infrastructure and cloud monitoring',
      'Patch, backup and disaster-recovery management',
      'Service desk with agreed response times',
      'Monthly service reviews and quarterly roadmap sessions',
      'Transparent, per-user or per-asset pricing',
    ],
    offerings: [
      { title: 'Infrastructure management', description: 'Servers, networks, storage and cloud resources monitored and maintained.' },
      { title: 'Service desk', description: 'Multi-channel end-user support with escalation to senior engineers.' },
      { title: 'Backup & DR', description: 'Automated backup, restore testing and documented recovery plans.' },
      { title: 'Patch & vulnerability management', description: 'Monthly patch cycles with emergency handling for critical CVEs.' },
      { title: 'Cloud operations', description: 'Cost, performance and security operations for AWS and Azure.' },
      { title: 'IT asset management', description: 'Licence, device and lifecycle tracking.' },
    ],
    tech: ['ServiceNow', 'Microsoft Intune', 'Microsoft 365', 'Datadog', 'Veeam', 'Azure Monitor', 'AWS CloudWatch'],
    caseSlug: 'hospital-cloud',
    faqs: [
      { question: 'What are your response times?', answer: 'They are set in your SLA. Typical targets are 15 minutes for critical incidents, 24/7.' },
      { question: 'Can you work alongside our internal IT team?', answer: 'Yes — co-managed models are common. We take the work you want to hand off.' },
      { question: 'How is it priced?', answer: 'Per user, per asset or as a fixed monthly fee, agreed after a short discovery.' },
    ],
  },
  {
    slug: 'it-strategy',
    name: 'IT Strategy & Advisory',
    icon: 'compass',
    scene: 'it-strategy',
    short: 'Roadmaps, architecture and governance that align technology spend with business goals.',
    headlinePrefix: 'Technology decisions',
    headlineHighlight: 'you can defend',
    intro:
      'Our consultants align your IT infrastructure with your business goals: digital-transformation roadmaps, architecture planning, governance, risk management, software selection and IT budget planning — so technology investments deliver the highest return.',
    gets: [
      'Current-state assessment and capability map',
      'Three-year technology roadmap with costed initiatives',
      'Target architecture and standards',
      'Vendor and software selection support',
      'IT governance and portfolio management model',
    ],
    offerings: [
      { title: 'Digital transformation roadmaps', description: 'Prioritized initiatives tied to measurable business outcomes.' },
      { title: 'Enterprise architecture', description: 'Target-state architecture, standards and decision records.' },
      { title: 'IT governance & risk', description: 'Portfolio management, risk registers and steering-committee design.' },
      { title: 'Software selection', description: 'Requirements, RFPs and vendor-neutral evaluation.' },
      { title: 'IT budget planning', description: 'Run-versus-change analysis and benchmarking.' },
      { title: 'Fractional CIO / CTO', description: 'Senior technology leadership on a part-time basis.' },
    ],
    tech: ['TOGAF', 'ITIL 4', 'COBIT', 'NIST CSF', 'LeanIX', 'Jira Align'],
    caseSlug: 'payments-devops',
    faqs: [
      { question: 'Are you vendor-neutral?', answer: 'Yes. Recommendations are based on fit and total cost, not resale margin.' },
      { question: 'How long does a roadmap engagement take?', answer: 'Typically four to eight weeks depending on scope.' },
      { question: 'Can you stay on to deliver the roadmap?', answer: 'Yes — or hand over to your teams with a clear plan.' },
    ],
  },
];

export const SERVICE_BY_SLUG = Object.fromEntries(SERVICES.map((s) => [s.slug, s]));
