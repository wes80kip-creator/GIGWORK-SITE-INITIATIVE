import { BOOKING_URL } from './marketplaceData';
import { PAYMENT_LINKS } from './membershipData';

export type AdminModuleId =
  | 'analytics'
  | 'institutions'
  | 'users'
  | 'employers'
  | 'freelancers'
  | 'jobs'
  | 'services'
  | 'academy'
  | 'memberships'
  | 'payments'
  | 'affiliates'
  | 'withdrawals'
  | 'disputes'
  | 'drive'
  | 'config';

export interface AdminUserRecord {
  id: string;
  name: string;
  email: string;
  role: string;
  country: string;
  tier: string;
  status: 'active' | 'restricted' | 'suspended';
  joinedAt: string;
}

export interface EmployerRecord {
  id: string;
  company: string;
  contactName: string;
  email: string;
  country: string;
  tier: string;
  postingPlan: string;
  quotaUsed: number;
  quotaLimit: number;
  walletBalance: number;
  status: 'verified' | 'pending' | 'suspended';
}

export interface FreelancerVerificationRecord {
  id: string;
  name: string;
  email: string;
  country: string;
  specialty: string;
  experience: string;
  portfolioUrl: string;
  identitySubmitted: boolean;
  status: 'pending' | 'verified' | 'needs_info' | 'rejected';
  reviewerNote: string;
  submittedAt: string;
}

export interface ListingModerationRecord {
  id: string;
  type: 'job' | 'service';
  title: string;
  owner: string;
  location: string;
  rateLabel: string;
  status: 'pending' | 'approved' | 'rejected' | 'paused';
  submittedAt: string;
  reviewerNote: string;
}

export interface PaymentRecord {
  id: string;
  reference: string;
  payer: string;
  purpose: string;
  partner: 'GIGWORK Wallet' | 'M-Pesa' | 'Paystack' | 'Flutterwave' | 'Stripe' | 'PayPal';
  amount: number;
  status: 'completed' | 'pending' | 'failed' | 'refunded';
  date: string;
}

export interface AffiliateCommissionRecord {
  id: string;
  partnerName: string;
  referredEntity: string;
  program: string;
  grossAmount: number;
  ratePercent: number;
  commissionAmount: number;
  status: 'pending' | 'approved' | 'paid';
  date: string;
}

export interface WithdrawalRecord {
  id: string;
  userName: string;
  role: string;
  method: 'M-Pesa' | 'Paystack' | 'Flutterwave' | 'PayPal' | 'Stripe' | 'GIGWORK Wallet';
  destination: string;
  amount: number;
  status: 'pending' | 'approved' | 'on_hold' | 'rejected';
  requestedAt: string;
  note: string;
}

export interface AuditEntry {
  id: string;
  action: string;
  actor: string;
  note: string;
  timestamp: string;
}

export interface InstitutionalApplication {
  id: string;
  institutionName: string;
  type: 'University / College' | 'Enterprise Program' | 'Innovation Hub' | 'Joint Partnership';
  representativeName: string;
  email: string;
  country: string;
  tierName: string;
  annualFee: string;
  cohortSize: string;
  objectives: string;
  documents: string[];
  status: 'pending' | 'needs_info' | 'approved' | 'rejected';
  submittedAt: string;
  history: AuditEntry[];
}

export interface DisputeRecord {
  id: string;
  caseNumber: string;
  subject: string;
  reporter: string;
  respondent: string;
  category: 'Payment' | 'Project Scope' | 'Service Quality' | 'Account Access';
  priority: 'high' | 'medium' | 'low';
  status: 'open' | 'investigating' | 'resolved' | 'escalated';
  openedAt: string;
  summary: string;
  notes: AuditEntry[];
}

export interface WebsiteConfig {
  clientsEngaged: string;
  clientsEnrolled: string;
  globalReach: string;
  announcementEnabled: boolean;
  announcementText: string;
  bookingUrl: string;
  paypalUrl: string;
  paystackUrl: string;
  businessEmail: string;
  websiteUrl: string;
  privacyEmail: string;
  requireInstitutionalApproval: boolean;
  restrictAffiliateBalances: boolean;
  restrictWalletBalances: boolean;
}

export const DEFAULT_WEBSITE_CONFIG: WebsiteConfig = {
  clientsEngaged: '200+',
  clientsEnrolled: '50+',
  globalReach: '72%',
  announcementEnabled: false,
  announcementText: 'Institutional partnership applications are now open for Q1 2027 cohorts.',
  bookingUrl: BOOKING_URL,
  paypalUrl: PAYMENT_LINKS.paypal,
  paystackUrl: PAYMENT_LINKS.paystack,
  businessEmail: 'info@gigworksite.com',
  websiteUrl: 'https://www.gigworksite.com',
  privacyEmail: 'privacy@gigworksite.com',
  requireInstitutionalApproval: true,
  restrictAffiliateBalances: true,
  restrictWalletBalances: true,
};

export const INITIAL_ADMIN_USERS: AdminUserRecord[] = [
  {
    id: 'usr-1',
    name: 'Amina Osei',
    email: 'amina@oseistudio.example',
    role: 'Service Provider',
    country: 'Ghana',
    tier: 'Elite Top-Rated Club',
    status: 'active',
    joinedAt: 'Nov 12, 2026',
  },
  {
    id: 'usr-2',
    name: 'Chidi Okonkwo',
    email: 'chidi.dev@example.com',
    role: 'Freelancer',
    country: 'Nigeria',
    tier: 'Freelancer Pro',
    status: 'active',
    joinedAt: 'Nov 24, 2026',
  },
  {
    id: 'usr-3',
    name: 'Grace Wanjiku',
    email: 'grace.w@example.com',
    role: 'Job Seeker',
    country: 'Kenya',
    tier: 'Starter Freelancer',
    status: 'restricted',
    joinedAt: 'Dec 18, 2026',
  },
  {
    id: 'usr-4',
    name: 'Daniel Mensah',
    email: 'dmensah@korapay.example',
    role: 'Employer',
    country: 'Nigeria',
    tier: 'Business Client VIP',
    status: 'active',
    joinedAt: 'Dec 03, 2026',
  },
  {
    id: 'usr-5',
    name: 'Faith Kamau',
    email: 'faith.kamau@example.com',
    role: 'Digital Agent Partner',
    country: 'Kenya',
    tier: 'Digital Agent Partner',
    status: 'active',
    joinedAt: 'Dec 09, 2026',
  },
  {
    id: 'usr-6',
    name: 'Samuel Boateng',
    email: 's.boateng@example.com',
    role: 'Employer',
    country: 'Ghana',
    tier: 'Basic Employer',
    status: 'restricted',
    joinedAt: 'Dec 21, 2026',
  },
];

export const INITIAL_EMPLOYERS: EmployerRecord[] = [
  {
    id: 'emp-1',
    company: 'KoraPay Systems',
    contactName: 'Daniel Mensah',
    email: 'dmensah@korapay.example',
    country: 'Nigeria',
    tier: 'Business Client VIP',
    postingPlan: 'Elite ($5/mo)',
    quotaUsed: 6,
    quotaLimit: 10,
    walletBalance: 45,
    status: 'verified',
  },
  {
    id: 'emp-2',
    company: 'Savanna Logistics',
    contactName: 'Peter Mwangi',
    email: 'pmwangi@savanna.example',
    country: 'Kenya',
    tier: 'Enterprise Global Partner',
    postingPlan: 'Pro ($3/mo)',
    quotaUsed: 3,
    quotaLimit: 5,
    walletBalance: 22,
    status: 'verified',
  },
  {
    id: 'emp-3',
    company: 'Pula Health Network',
    contactName: 'Claudine Uwimana',
    email: 'claudine@pula.example',
    country: 'Rwanda',
    tier: 'Basic Employer',
    postingPlan: 'Starter ($1/mo)',
    quotaUsed: 1,
    quotaLimit: 1,
    walletBalance: 4,
    status: 'pending',
  },
  {
    id: 'emp-4',
    company: 'Accra Commerce Group',
    contactName: 'Samuel Boateng',
    email: 's.boateng@example.com',
    country: 'Ghana',
    tier: 'Basic Employer',
    postingPlan: 'None',
    quotaUsed: 0,
    quotaLimit: 0,
    walletBalance: 0,
    status: 'pending',
  },
];

export const INITIAL_FREELANCERS: FreelancerVerificationRecord[] = [
  {
    id: 'fr-1',
    name: 'Amina Osei',
    email: 'amina@oseistudio.example',
    country: 'Ghana',
    specialty: 'Brand Identity & Pitch Deck Design',
    experience: '6 years',
    portfolioUrl: 'https://oseistudio.example/work',
    identitySubmitted: true,
    status: 'verified',
    reviewerNote: 'Portfolio and business registration confirmed.',
    submittedAt: 'Nov 14, 2026',
  },
  {
    id: 'fr-2',
    name: 'Chidi Okonkwo',
    email: 'chidi.dev@example.com',
    country: 'Nigeria',
    specialty: 'Frontend Engineering (React & TS)',
    experience: '4 years',
    portfolioUrl: 'https://github.com/chidi-example',
    identitySubmitted: true,
    status: 'pending',
    reviewerNote: '',
    submittedAt: 'Dec 22, 2026',
  },
  {
    id: 'fr-3',
    name: 'Esther Njoroge',
    email: 'esther.nj@example.com',
    country: 'Kenya',
    specialty: 'SME Bookkeeping & Tax Filing',
    experience: '5 years',
    portfolioUrl: 'https://njoroge-advisory.example',
    identitySubmitted: true,
    status: 'pending',
    reviewerNote: '',
    submittedAt: 'Dec 24, 2026',
  },
  {
    id: 'fr-4',
    name: 'Tunde Adeyemi',
    email: 'tunde.a@example.com',
    country: 'Nigeria',
    specialty: 'Performance Marketing & SEO',
    experience: '2 years',
    portfolioUrl: 'https://tunde-media.example',
    identitySubmitted: false,
    status: 'needs_info',
    reviewerNote: 'Requested valid government ID or student verification document.',
    submittedAt: 'Dec 19, 2026',
  },
];

export const INITIAL_JOB_MODERATION: ListingModerationRecord[] = [
  {
    id: 'job-product-designer',
    type: 'job',
    title: 'Product Designer — Mobile Payments',
    owner: 'KoraPay Systems',
    location: 'Lagos / Remote Africa',
    rateLabel: '$2,400 – $3,200 / mo',
    status: 'approved',
    submittedAt: 'Dec 24, 2026',
    reviewerNote: 'Verified employer budget and scope.',
  },
  {
    id: 'job-frontend-eng',
    type: 'job',
    title: 'Frontend Engineer (React & TypeScript)',
    owner: 'Savanna Logistics',
    location: 'Nairobi / Hybrid',
    rateLabel: '$2,800 – $3,800 / mo',
    status: 'approved',
    submittedAt: 'Dec 22, 2026',
    reviewerNote: 'Approved for marketplace feed.',
  },
  {
    id: 'job-customer-ops',
    type: 'job',
    title: 'Remote Customer Success Associate',
    owner: 'Kigali SaaS Labs',
    location: 'Kigali / Remote',
    rateLabel: '$900 – $1,200 / mo',
    status: 'pending',
    submittedAt: 'Dec 26, 2026',
    reviewerNote: '',
  },
  {
    id: 'job-data-analyst',
    type: 'job',
    title: 'Operations & Data Analyst',
    owner: 'Pula Health Network',
    location: 'Kigali / Remote',
    rateLabel: '$1,600 – $2,100 / mo',
    status: 'pending',
    submittedAt: 'Dec 25, 2026',
    reviewerNote: '',
  },
];

export const INITIAL_SERVICE_MODERATION: ListingModerationRecord[] = [
  {
    id: 'srv-brand-identity',
    type: 'service',
    title: 'Brand Identity & Pitch Deck Design',
    owner: 'Amina Osei Studio',
    location: 'Accra · Serves Global',
    rateLabel: 'From $650 / project',
    status: 'approved',
    submittedAt: 'Dec 10, 2026',
    reviewerNote: 'Approved after portfolio review.',
  },
  {
    id: 'srv-bookkeeping-tax',
    type: 'service',
    title: 'SME Bookkeeping & Monthly Tax Filing',
    owner: 'Mwangi & Co. Advisory',
    location: 'Nairobi · East Africa',
    rateLabel: 'From $280 / month',
    status: 'approved',
    submittedAt: 'Dec 15, 2026',
    reviewerNote: 'CPA credentials checked.',
  },
  {
    id: 'srv-web-mvp',
    type: 'service',
    title: 'Marketing Website & Booking MVP Build',
    owner: 'Kofi & Partners Digital',
    location: 'Remote Global',
    rateLabel: 'From $950 / build',
    status: 'pending',
    submittedAt: 'Dec 25, 2026',
    reviewerNote: '',
  },
  {
    id: 'srv-grant-writing',
    type: 'service',
    title: 'Grant Proposal & Business Plan Writing',
    owner: 'Zuri Advisory',
    location: 'Dar es Salaam · Remote',
    rateLabel: 'From $420 / engagement',
    status: 'pending',
    submittedAt: 'Dec 26, 2026',
    reviewerNote: '',
  },
];

export const INITIAL_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-1',
    reference: 'GW-PST-90412',
    payer: 'KoraPay Systems',
    purpose: 'Business Client VIP (Annual)',
    partner: 'Paystack',
    amount: 12.99,
    status: 'completed',
    date: 'Dec 24, 2026',
  },
  {
    id: 'pay-2',
    reference: 'GW-PPL-88301',
    payer: 'Savanna Logistics',
    purpose: 'Enterprise Global Partner (Annual)',
    partner: 'PayPal',
    amount: 79.99,
    status: 'completed',
    date: 'Dec 22, 2026',
  },
  {
    id: 'pay-3',
    reference: 'GW-MPS-44108',
    payer: 'Faith Kamau',
    purpose: 'Digital Agent Partner (Annual)',
    partner: 'M-Pesa',
    amount: 19.19,
    status: 'completed',
    date: 'Dec 21, 2026',
  },
  {
    id: 'pay-4',
    reference: 'GW-WLT-31094',
    payer: 'KoraPay Systems',
    purpose: 'Elite Posting Plan (10 posts)',
    partner: 'GIGWORK Wallet',
    amount: 5.0,
    status: 'completed',
    date: 'Dec 20, 2026',
  },
  {
    id: 'pay-5',
    reference: 'GW-FLW-72015',
    payer: 'Makerere Digital Hub',
    purpose: 'Academic & University Partner',
    partner: 'Flutterwave',
    amount: 29.99,
    status: 'pending',
    date: 'Dec 26, 2026',
  },
  {
    id: 'pay-6',
    reference: 'GW-STR-55190',
    payer: 'London Tech Bridge',
    purpose: 'Institutional Partnership Program',
    partner: 'Stripe',
    amount: 59.99,
    status: 'pending',
    date: 'Dec 26, 2026',
  },
];

export const INITIAL_AFFILIATES: AffiliateCommissionRecord[] = [
  {
    id: 'aff-c1',
    partnerName: 'Faith Kamau',
    referredEntity: 'Nairobi Design Guild (12 seats)',
    program: 'Digital Agent Partner · 15%',
    grossAmount: 107.88,
    ratePercent: 15,
    commissionAmount: 16.18,
    status: 'approved',
    date: 'Dec 18, 2026',
  },
  {
    id: 'aff-c2',
    partnerName: 'Josephine Asante',
    referredEntity: 'KoraPay Systems',
    program: 'Business Talent Referral',
    grossAmount: 1200.0,
    ratePercent: 10,
    commissionAmount: 120.0,
    status: 'pending',
    date: 'Dec 23, 2026',
  },
  {
    id: 'aff-c3',
    partnerName: 'Kampala Campus Ambassadors',
    referredEntity: 'Freelance Readiness Cohort 08',
    program: 'Course Referral · 15%',
    grossAmount: 360.0,
    ratePercent: 15,
    commissionAmount: 54.0,
    status: 'paid',
    date: 'Dec 12, 2026',
  },
  {
    id: 'aff-c4',
    partnerName: 'Brian Otieno',
    referredEntity: 'Rift Valley SME Network',
    program: 'Employer Onboarding Bonus',
    grossAmount: 650.0,
    ratePercent: 12,
    commissionAmount: 78.0,
    status: 'pending',
    date: 'Dec 25, 2026',
  },
];

export const INITIAL_WITHDRAWALS: WithdrawalRecord[] = [
  {
    id: 'wd-1',
    userName: 'Faith Kamau',
    role: 'Digital Agent Partner',
    method: 'M-Pesa',
    destination: '+254 712 ••• 418',
    amount: 42.5,
    status: 'pending',
    requestedAt: 'Dec 25, 2026',
    note: '',
  },
  {
    id: 'wd-2',
    userName: 'Amina Osei',
    role: 'Service Provider',
    method: 'Paystack',
    destination: 'GCB Bank •••• 8821',
    amount: 320.0,
    status: 'pending',
    requestedAt: 'Dec 26, 2026',
    note: '',
  },
  {
    id: 'wd-3',
    userName: 'Kampala Campus Ambassadors',
    role: 'Affiliate Partner',
    method: 'Flutterwave',
    destination: 'MTN MoMo •••• 304',
    amount: 54.0,
    status: 'approved',
    requestedAt: 'Dec 19, 2026',
    note: 'Verified cohort enrollment receipt.',
  },
  {
    id: 'wd-4',
    userName: 'David Mutua',
    role: 'Freelancer',
    method: 'PayPal',
    destination: 'd.mutua@•••.com',
    amount: 145.0,
    status: 'on_hold',
    requestedAt: 'Dec 22, 2026',
    note: 'Awaiting client milestone confirmation.',
  },
];

export const INITIAL_INSTITUTIONAL_APPS: InstitutionalApplication[] = [
  {
    id: 'inst-1',
    institutionName: 'Strathmore Digital Career Centre',
    type: 'University / College',
    representativeName: 'Dr. Miriam Njeri',
    email: 'm.njeri@strathmore-example.edu',
    country: 'Kenya',
    tierName: 'Academic and University Partner',
    annualFee: '$29.99/year',
    cohortSize: '650 final-year students',
    objectives:
      'Connect graduating software, design, and business students to vetted remote internships, practical freelance readiness cohorts, and employer placements.',
    documents: [
      'Institutional Authorization Letter.pdf',
      'Cohort Placement Proposal 2027.pdf',
      'Point of Contact ID Verification.pdf',
    ],
    status: 'pending',
    submittedAt: 'Dec 24, 2026',
    history: [
      {
        id: 'h-101',
        action: 'Application Submitted',
        actor: 'Dr. Miriam Njeri',
        note: 'Submitted with 3 supporting documents for Q1 2027 student cohort.',
        timestamp: 'Dec 24, 2026 · 10:15 EAT',
      },
    ],
  },
  {
    id: 'inst-2',
    institutionName: 'Lagos Innovation & Enterprise Alliance',
    type: 'Joint Partnership',
    representativeName: 'Oluwaseun Balogun',
    email: 'o.balogun@liea-example.org',
    country: 'Nigeria',
    tierName: 'Academic and Enterprise Institutional Partnership Program',
    annualFee: '$59.99/year',
    cohortSize: '1,400 learners & 35 SMEs',
    objectives:
      'Run a joint digital-skills-to-work accelerator pairing local vocational trainees with participating SMEs on scoped contract assignments.',
    documents: ['Alliance MoU Draft.pdf', 'SME Partner Roster.xlsx'],
    status: 'needs_info',
    submittedAt: 'Dec 18, 2026',
    history: [
      {
        id: 'h-201',
        action: 'Application Submitted',
        actor: 'Oluwaseun Balogun',
        note: 'Requested joint academic and enterprise partnership tier.',
        timestamp: 'Dec 18, 2026 · 14:40 WAT',
      },
      {
        id: 'h-202',
        action: 'Returned for Additional Information',
        actor: 'Admin Review Desk',
        note: 'Please attach signed corporate registration certificate and confirm designated program coordinator contact.',
        timestamp: 'Dec 20, 2026 · 09:20 EAT',
      },
    ],
  },
  {
    id: 'inst-3',
    institutionName: 'Kigali Polytechnic Skills Hub',
    type: 'Innovation Hub',
    representativeName: 'Jean-Paul Habimana',
    email: 'jp.habimana@kpsh-example.rw',
    country: 'Rwanda',
    tierName: 'Academic and University Partner',
    annualFee: '$29.99/year',
    cohortSize: '320 trainees',
    objectives:
      'Provide students with verified freelance service profiles, mentoring sessions, and regional affiliate partnerships.',
    documents: ['Hub Accreditation.pdf', 'Training Curriculum Overview.pdf'],
    status: 'approved',
    submittedAt: 'Dec 06, 2026',
    history: [
      {
        id: 'h-301',
        action: 'Application Submitted',
        actor: 'Jean-Paul Habimana',
        note: 'Initial partnership packet uploaded.',
        timestamp: 'Dec 06, 2026 · 11:00 CAT',
      },
      {
        id: 'h-302',
        action: 'Approved',
        actor: 'Admin Review Desk',
        note: 'Accreditation verified. Approved for Academic and University Partner onboarding.',
        timestamp: 'Dec 09, 2026 · 16:05 EAT',
      },
    ],
  },
  {
    id: 'inst-4',
    institutionName: 'Pan-African Cloud Talent Consortium',
    type: 'Enterprise Program',
    representativeName: 'Nadia Benali',
    email: 'n.benali@pactc-example.com',
    country: 'Global / Multi-Region',
    tierName: 'Enterprise Global Partner',
    annualFee: '$79.99/year',
    cohortSize: '2,200 cloud & ops specialists',
    objectives:
      'Commission cross-border technical teams and sponsor practical digital learning tracks across five African markets.',
    documents: [
      'Corporate Profile 2026.pdf',
      'Compliance & Data Governance Brief.pdf',
    ],
    status: 'pending',
    submittedAt: 'Dec 26, 2026',
    history: [
      {
        id: 'h-401',
        action: 'Application Submitted',
        actor: 'Nadia Benali',
        note: 'Enterprise global onboarding request awaiting compliance review.',
        timestamp: 'Dec 26, 2026 · 08:50 UTC',
      },
    ],
  },
];

export const INITIAL_DISPUTES: DisputeRecord[] = [
  {
    id: 'dsp-1',
    caseNumber: 'DSP-2026-041',
    subject: 'Milestone scope revision on branding package',
    reporter: 'Savanna Retail Ltd',
    respondent: 'Studio Kofi Digital',
    category: 'Project Scope',
    priority: 'high',
    status: 'investigating',
    openedAt: 'Dec 23, 2026',
    summary:
      'Client requested two additional packaging mockups outside the fixed 10-day identity scope.',
    notes: [
      {
        id: 'dn-1',
        action: 'Case Opened',
        actor: 'Support Desk',
        note: 'Collected original statement of work and delivery timestamps from both parties.',
        timestamp: 'Dec 23, 2026 · 13:10 EAT',
      },
    ],
  },
  {
    id: 'dsp-2',
    caseNumber: 'DSP-2026-042',
    subject: 'Pending M-Pesa confirmation on annual tier',
    reporter: 'Grace Wanjiku',
    respondent: 'Billing Support',
    category: 'Payment',
    priority: 'medium',
    status: 'open',
    openedAt: 'Dec 25, 2026',
    summary:
      'User reports completing a $5.99 Starter Freelancer payment while account still shows restricted.',
    notes: [
      {
        id: 'dn-2',
        action: 'Case Opened',
        actor: 'Automated Intake',
        note: 'Awaiting transaction receipt verification in Payment Monitoring.',
        timestamp: 'Dec 25, 2026 · 17:42 EAT',
      },
    ],
  },
  {
    id: 'dsp-3',
    caseNumber: 'DSP-2026-039',
    subject: 'Delayed delivery on website handover recording',
    reporter: 'Pula Health Network',
    respondent: 'Brightline Web Team',
    category: 'Service Quality',
    priority: 'low',
    status: 'resolved',
    openedAt: 'Dec 15, 2026',
    summary:
      'Provider delivered walkthrough documentation 48 hours late; both parties confirmed acceptance.',
    notes: [
      {
        id: 'dn-3',
        action: 'Resolved',
        actor: 'Admin Review Desk',
        note: 'Handover confirmed received by client. Case closed with no refund required.',
        timestamp: 'Dec 17, 2026 · 11:30 EAT',
      },
    ],
  },
];

export const ANALYTICS_MONTHLY_DATA = [
  { month: 'Jul', memberships: 14, projects: 9, revenue: 310 },
  { month: 'Aug', memberships: 21, projects: 14, revenue: 485 },
  { month: 'Sep', memberships: 28, projects: 19, revenue: 640 },
  { month: 'Oct', memberships: 35, projects: 24, revenue: 890 },
  { month: 'Nov', memberships: 44, projects: 31, revenue: 1180 },
  { month: 'Dec', memberships: 56, projects: 42, revenue: 1525 },
];
