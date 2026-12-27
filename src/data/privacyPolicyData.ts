export interface PolicySection {
  id: string;
  index: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

export const PRIVACY_POLICY_META = {
  organization: 'GIGWORK SITE',
  effectiveDate: 'December 26, 2026',
  lastUpdated: 'December 26, 2026',
  contactEmail: 'privacy@gigworksite.com',
  scope:
    'Applies to all users, members, employers, service providers, learners, trainers, affiliates, and institutional partners using GIGWORK SITE.',
};

export const PRIVACY_POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'overview',
    index: '01',
    title: 'Overview and Commitment',
    summary:
      'GIGWORK SITE respects your privacy and handles personal data transparently across our global marketplace.',
    paragraphs: [
      'GIGWORK SITE ("we", "our", "us") operates an all-in-one digital work, professional services, learning, and referral marketplace focused on Africa’s growing digital economy and global collaboration.',
      'This Privacy Policy explains what information we collect when you browse opportunities, create a membership account, subscribe to project-posting plans, book consultancy sessions, or partner with us, how we use and protect that information, and the rights available to you.',
    ],
  },
  {
    id: 'information-collected',
    index: '02',
    title: 'Information We Collect',
    summary:
      'We collect only the details required to run your selected membership, marketplace activity, billing, or partnership.',
    paragraphs: [
      'Depending on the membership tier or platform service you use, we may collect the following categories of information:',
    ],
    bullets: [
      'Account and Membership Sign-Up Details: Full name, email address, phone or WhatsApp number, country, role category, company or institution name, and profile information required for your chosen tier (Starter Freelancer, Freelancer Pro, Elite Top-Rated Club, Basic Employer, Business Client VIP, Digital Agent Partner, Academic and University Partner, Academic and Enterprise Institutional Partnership Program, or Enterprise Global Partner).',
      'Professional and Portfolio Information: Primary skills, tools, years of experience, hourly or project rates, portfolio or case study URLs, CV summaries, availability, and service descriptions.',
      'Employer, Project, and Marketplace Activity: Posted contract or project titles, budgets, scope descriptions, saved opportunities, applications, service booking inquiries, and course enrollment requests.',
      'Wallet, Billing, and Subscription Records: Selected annual membership tier, monthly contract/project posting plan (Starter, Pro, or Elite), GIGWORK Wallet balances and top-up amounts, monthly post quotas, and preferred payment partner references (GIGWORK Wallet, M-Pesa, Paystack, Flutterwave, Stripe, or PayPal). We do not store full payment card numbers or mobile money PINs on our platform.',
      'Institutional and Partner Data: Representative contact details, university/college department details, cohort or beneficiary counts, promotion channels, estimated audience reach, and preferred payout methods.',
      'Technical and Browser Storage Data: Device type, browser preferences, and local browser storage entries used to preserve saved listings, submitted inquiries, membership registrations, wallet balances, and active posting quotas.',
    ],
  },
  {
    id: 'how-we-use',
    index: '03',
    title: 'How We Use Your Information',
    summary:
      'Your data is used to match skills with opportunities, manage memberships, process billing, and keep the platform reliable.',
    paragraphs: [
      'We process personal information solely for legitimate operational and contractual purposes, including:',
    ],
    bullets: [
      'Creating and managing free (restricted) and paid annual membership accounts across all nine membership categories.',
      'Enforcing access controls so restricted free registrations unlock platform services once the corresponding annual subscription is confirmed.',
      'Administering monthly contract and project posting subscriptions, deducting wallet fees accurately, and tracking post quotas (1, 5, or 10 posts per billing cycle).',
      'Connecting job seekers with employers, freelancers with clients, learners with training providers, and affiliates or institutions with partnership programs.',
      'Coordinating consultancy calls, project scoping engagements, and onboarding support.',
      'Preventing fraud, verifying eligibility for top-rated or institutional tiers, complying with legal obligations, and improving marketplace usability.',
    ],
  },
  {
    id: 'legal-basis',
    index: '04',
    title: 'Legal Basis and Regional Alignment',
    summary:
      'We align our privacy practices with major African and international data protection standards.',
    paragraphs: [
      'Because GIGWORK SITE serves a diverse global community with a particular focus on Africa, we align our data handling principles with applicable frameworks including the Kenya Data Protection Act, Nigeria Data Protection Act (NDPA), South Africa Protection of Personal Information Act (POPIA), and the EU/UK General Data Protection Regulation (GDPR), where applicable.',
      'We rely on your consent (such as submitting a registration form or booking inquiry), performance of a contract (delivering your paid membership or posting plan), legal compliance (accounting, tax, and anti-fraud checks), and legitimate business interests (maintaining platform security and matching services).',
    ],
  },
  {
    id: 'payments-third-parties',
    index: '05',
    title: 'Payment Partners and External Services',
    summary:
      'Payments and live consultancy scheduling are handled directly through trusted third-party providers.',
    paragraphs: [
      'When you fund your GIGWORK Wallet, pay for an annual membership, or receive partner payouts, your transaction is processed by the payment partner you choose from our supported providers: M-Pesa, Paystack, Flutterwave, Stripe, or PayPal. Each provider processes financial credentials under its own security standards and privacy policy.',
      'When you click to schedule a live consultancy or client engagement session, you are directed to our external booking platform hosted by FluideGlobal (lite.fluideglobal.com). Information entered on that scheduling page is governed by FluideGlobal’s privacy and security practices as well as our consultancy confidentiality standards.',
      'We do not sell, rent, or trade your personal information to data brokers or unrelated third-party advertisers.',
    ],
  },
  {
    id: 'sharing-visibility',
    index: '06',
    title: 'Information Sharing and Marketplace Visibility',
    summary:
      'We share only what is necessary to connect talent, clients, learners, and partners effectively.',
    paragraphs: [
      'Information may be shared strictly in the following situations:',
    ],
    bullets: [
      'Marketplace Connections: When you publish a project, apply for a role, book a service, or enroll in a course, relevant details (such as your name, skills, organisation, or inquiry note) are shared with the counterparty to fulfill that interaction.',
      'Institutional & Training Programs: When participating through a university, college, or enterprise program, summary participation or placement updates may be shared with your sponsoring institution.',
      'Service Providers: Trusted hosting, analytics, communication, and payment partners assisting us under confidentiality obligations.',
      'Legal and Safety Requirements: Where disclosure is required by applicable law, court order, or to protect the rights, safety, and integrity of users and GIGWORK SITE.',
    ],
  },
  {
    id: 'cookies-storage',
    index: '07',
    title: 'Cookies and Local Browser Storage',
    summary:
      'Essential storage keeps your saved opportunities, forms, and plan state intact across visits.',
    paragraphs: [
      'We use essential browser storage (such as localStorage) to remember your saved marketplace opportunities, submitted applications or inquiries, selected membership registrations, wallet balance, active project-posting subscription, and published project posts directly on your device.',
      'You can clear or restrict browser storage at any time through your browser settings; however, doing so may reset locally stored bookmarks, drafts, or session preferences.',
    ],
  },
  {
    id: 'retention-security',
    index: '08',
    title: 'Data Retention and Security',
    summary:
      'We retain information only as long as needed for active services, accounting, or legal compliance.',
    paragraphs: [
      'Active account and membership details are retained for as long as your account remains open or is needed to provide marketplace services. Billing, wallet, and subscription records may be retained for the period required by applicable financial and tax laws.',
      'We apply reasonable administrative, technical, and organisational safeguards including encrypted transport (HTTPS), role-restricted access controls, and input validation to protect personal information against unauthorized access, alteration, or loss. No online platform can guarantee absolute security, so we encourage users to use strong credentials and avoid sharing sensitive payment PINs or passwords.',
    ],
  },
  {
    id: 'your-rights',
    index: '09',
    title: 'Your Privacy Rights',
    summary:
      'You can request access, correction, deletion, or withdrawal of consent for your personal data.',
    paragraphs: [
      'Subject to applicable law in your country, you have the right to:',
    ],
    bullets: [
      'Access a copy of the personal information we hold about you.',
      'Correct or update inaccurate profile, membership, or organisational details.',
      'Request deletion of your account and personal information where no legal retention obligation applies.',
      'Withdraw consent for optional communications or object to certain processing activities.',
      'Request restriction of processing or portability of data you have provided to us.',
    ],
  },
  {
    id: 'international-transfers',
    index: '10',
    title: 'Cross-Border Data Transfers',
    summary:
      'Global marketplace operations may involve processing information across multiple regions.',
    paragraphs: [
      'Because GIGWORK SITE connects talent, employers, service providers, and institutions across Africa and worldwide, personal information may be accessed or processed outside your home country. Where cross-border transfers occur, we take appropriate steps to ensure adequate protection consistent with this Privacy Policy and applicable law.',
    ],
  },
  {
    id: 'childrens-privacy',
    index: '11',
    title: 'Age Eligibility and Children’s Privacy',
    summary:
      'GIGWORK SITE is intended for adults and eligible young professionals.',
    paragraphs: [
      'Our services, paid memberships, and payment workflows are not directed at children under 16 years of age (or the minimum legal age required in your jurisdiction to enter into digital service agreements). We do not knowingly collect personal information from children without verified parental or institutional consent.',
    ],
  },
  {
    id: 'updates-contact',
    index: '12',
    title: 'Policy Updates and Contact',
    summary:
      'We update this policy as services evolve and provide direct channels for privacy inquiries.',
    paragraphs: [
      'We may update this Privacy Policy periodically to reflect new membership features, payment integrations, or regulatory requirements. The revised effective date at the top of this policy will always show the latest version.',
      'For privacy questions, data access requests, or deletion requests, contact our privacy desk at privacy@gigworksite.com, submit an inquiry through the Join or Partner section on this website, or schedule a session via our official Consultancy & Client Bookings calendar.',
    ],
  },
];
