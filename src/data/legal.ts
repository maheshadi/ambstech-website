import { SITE } from './site';

export const LEGAL_META = {
  updated: '2026-12-18',
  updatedLabel: 'December 18, 2026',
  governingLaw: 'the State of Texas, United States',
  courts: 'the state or federal courts located in Harris County, Texas',
};

const addr = SITE.addressLines.join('<br>');
const contactBlock = `<p>${SITE.name}<br>${addr}<br>Email: <a href="mailto:${SITE.email}">${SITE.email}</a><br>Phone: <a href="tel:${SITE.phoneTel}">${SITE.phone}</a></p>`;
const siteLink = `<a href="${SITE.url}">ambstech.com</a>`;

export interface LegalSection {
  title: string;
  body: string;
}

export const TERMS_SECTIONS: LegalSection[] = [
  {
    title: 'Agreement to these terms',
    body: `<p>These Terms of Use apply to your use of ${siteLink} and any page that links to them (the “website”). The website is operated by ${SITE.name} (“${SITE.name}”, “we”, “us” or “our”). By using the website you agree to these terms. If you do not agree, please do not use the website.</p>`,
  },
  {
    title: 'About this website',
    body: `<p>The website describes our IT consulting, cloud, data and AI, cybersecurity, DevOps, Salesforce and managed IT services and lets you contact us. Nothing on the website is an offer to provide services. Any services we provide are governed only by a separate written agreement signed by you and us; if that agreement conflicts with these terms, the agreement wins.</p>`,
  },
  {
    title: 'Using the website',
    body: `<p>You may view, download and print pages from the website for your own information or for evaluating our services within your organization, provided you keep any copyright and other notices intact. This permission does not transfer any ownership rights to you and ends automatically if you break these terms.</p>`,
  },
  {
    title: 'Things you must not do',
    body: `<p>When using the website you agree not to:</p><ul><li>break any applicable law or regulation, or help anyone else do so;</li><li>try to gain unauthorized access to the website, its servers or any connected system, or test its vulnerability without our written permission;</li><li>introduce malware or interfere with the website’s operation, for example through denial-of-service attacks;</li><li>scrape, copy or republish substantial parts of the website, or use it to train machine-learning models, without our written permission;</li><li>send us unsolicited advertising, or submit false, misleading or someone else’s information through our forms;</li><li>pretend to be ${SITE.name} or suggest that we endorse you or your products.</li></ul>`,
  },
  {
    title: 'Our content and trademarks',
    body: `<p>The text, graphics, artwork, layout and code of the website, and the ${SITE.name} name and logo, belong to ${SITE.name} or its licensors and are protected by copyright, trademark and other laws. Except as allowed above, you may not use them without our prior written permission.</p><p>Other product and company names on the website, such as cloud and software platforms we work with, are the trademarks of their respective owners. We use them only to describe our experience. Their appearance does not mean that those companies sponsor, endorse or are affiliated with ${SITE.name}, unless we say so explicitly.</p>`,
  },
  {
    title: 'Information you send us',
    body: `<p>Please do not send confidential or sensitive information (for example passwords, health or payment data) through the website’s forms or by unsolicited email. Unless we have signed a confidentiality agreement with you, we are not obliged to keep information you volunteer confidential, although we will always handle personal information as described in our <a href="/privacy">Privacy Policy</a>.</p>`,
  },
  {
    title: 'Case studies and examples',
    body: `<p>Case studies, figures and examples on the website describe past or typical work and are provided for illustration. Client names may be withheld and details simplified. Results depend on each organization’s circumstances, and we do not promise that you will achieve the same results.</p>`,
  },
  {
    title: 'No warranties',
    body: `<p>We work to keep the website accurate and available, but it is provided for general information only. <strong>To the fullest extent permitted by law, the website and its content are provided “as is” and “as available”, without warranties of any kind, whether express or implied.</strong> Content on the website is not professional advice for your specific situation.</p>`,
  },
  {
    title: 'Limitation of liability',
    body: `<p><strong>To the fullest extent permitted by law, ${SITE.name} will not be liable for any indirect, incidental, special, consequential or punitive damages arising from your use of the website. Our total liability for any claim relating to the website is limited to one hundred US dollars (US$100).</strong></p>`,
  },
  {
    title: 'Governing law and disputes',
    body: `<p>These terms and any dispute about the website are governed by the laws of ${LEGAL_META.governingLaw}, without regard to its conflict-of-law rules. You agree that ${LEGAL_META.courts} have exclusive jurisdiction, unless the law of the country where you live gives you the right to bring proceedings elsewhere.</p>`,
  },
  {
    title: 'Contact us',
    body: `<p>Questions about these terms can be sent to:</p>${contactBlock}`,
  },
];

export const PRIVACY_SECTIONS: LegalSection[] = [
  {
    title: 'About this policy',
    body: `<p>This Privacy Policy explains how ${SITE.name} (“${SITE.name}”, “we”, “us” or “our”) collects, uses, shares and protects personal information when you visit ${siteLink}, contact us, or apply for a job with us. It does not cover personal information we process on behalf of clients while delivering services.</p>`,
  },
  {
    title: 'Information we collect',
    body: `<p><b>Information you give us.</b> When you use our contact form we collect your first and last name, work email, company, the service you are interested in, your country and your message, plus your phone number and job title if you choose to provide them. When you email or call us, we receive the details you share. When you apply for a role or send us your CV, we collect the information in your application.</p><p><b>Information collected automatically.</b> Our hosting provider records technical request logs (IP address, browser type, requested pages, referrer and timestamp) to operate and secure the website. The website does not use analytics or advertising cookies. It loads fonts from Google Fonts.</p>`,
  },
  {
    title: 'How we use your information',
    body: `<p>We use personal information to respond to enquiries and arrange consultations, prepare proposals and deliver services, assess job applications, protect the website against spam and abuse, and comply with legal obligations. We do not sell your personal information or share it for cross-context behavioral advertising.</p>`,
  },
  {
    title: 'Who we share information with',
    body: `<p>We share personal information only where needed with service providers (hosting, email, form-handling and IT providers) bound by confidentiality, professional advisers, authorities when required by law, or a successor in the event of a business transfer.</p>`,
  },
  {
    title: 'How long we keep information',
    body: `<p>Enquiries that do not lead to a business relationship are kept for up to 24 months after our last contact; client records are kept for the length of the relationship plus statutory retention periods; candidate applications are kept for up to 24 months unless you request earlier deletion; server logs are kept for up to 90 days.</p>`,
  },
  {
    title: 'Your rights and choices',
    body: `<p>Depending on where you live, you may have the right to access, correct, delete, or restrict processing of your personal information, or withdraw consent. To make a request, email <a href="mailto:${SITE.email}">${SITE.email}</a>. We will verify your identity and respond within the timeframe required by law.</p>`,
  },
  {
    title: 'Security & cookies',
    body: `<p>We use HTTPS encryption, access controls, and least-privilege access to protect personal information. This website does not set analytics, advertising, or tracking cookies. If we add tools that use them in the future, we will update this policy first.</p>`,
  },
  {
    title: 'Contact us',
    body: `<p>For questions or requests about your privacy, contact:</p>${contactBlock}`,
  },
];
