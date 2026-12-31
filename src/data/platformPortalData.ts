export type DashboardRole = 'freelancer' | 'employer' | 'provider' | 'affiliate';

export type LegalTab = 'privacy' | 'terms' | 'refund';

export type ApplicationStatus = 'submitted' | 'shortlisted' | 'interview' | 'hired' | 'declined';

export interface JobApplication {
  id: string;
  listingId: string;
  jobTitle: string;
  organization: string;
  applicantName: string;
  applicantEmail: string;
  note: string;
  rateLabel: string;
  status: ApplicationStatus;
  appliedAt: string;
  updatedAt: string;
}

export type BookingStatus = 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled';

export interface ServiceBooking {
  id: string;
  listingId: string;
  serviceTitle: string;
  providerName: string;
  clientName: string;
  clientEmail: string;
  brief: string;
  priceAmount: number;
  priceLabel: string;
  paymentMethod: 'Paystack' | 'GIGWORK Wallet' | 'PayPal';
  paymentReference: string;
  status: BookingStatus;
  createdAt: string;
}

export interface ChatMessage {
  id: string;
  sender: 'me' | 'other';
  senderName: string;
  body: string;
  timestamp: string;
}

export interface MessageThread {
  id: string;
  participant: string;
  participantRole: string;
  subject: string;
  contextType: 'job' | 'service' | 'institution' | 'support';
  unread: boolean;
  updatedAt: string;
  messages: ChatMessage[];
}

export type NotificationCategory =
  | 'application'
  | 'booking'
  | 'payment'
  | 'membership'
  | 'institution'
  | 'security'
  | 'affiliate';

export interface AppNotification {
  id: string;
  category: NotificationCategory;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  country: string;
  headline: string;
  bio: string;
  portfolioUrl: string;
  verifiedIdentity: boolean;
  referralCode: string;
  referralClicks: number;
}

export interface ActiveSession {
  id: string;
  device: string;
  location: string;
  lastActive: string;
  current: boolean;
}

export interface SecuritySettings {
  twoFactorEnabled: boolean;
  loginAlerts: boolean;
  lastPasswordChanged: string;
  sessions: ActiveSession[];
}

export interface VerifiedTestimonial {
  id: string;
  quote: string;
  name: string;
  role: string;
  organization: string;
  location: string;
  outcome: string;
}

export const INITIAL_USER_PROFILE: UserProfile = {
  fullName: 'Daniel Ochieng',
  email: 'daniel.ochieng@example.com',
  phone: '+254 712 480 219',
  country: 'Kenya',
  headline: 'Product Designer & Digital Operations Consultant',
  bio: 'Helping startups, SMEs, and regional institutions design reliable digital services and launch customer-facing web products.',
  portfolioUrl: 'https://www.gigworksite.com',
  verifiedIdentity: true,
  referralCode: 'GWS-DOCH-2026',
  referralClicks: 148,
};

export const INITIAL_SECURITY_SETTINGS: SecuritySettings = {
  twoFactorEnabled: true,
  loginAlerts: true,
  lastPasswordChanged: 'Nov 12, 2026',
  sessions: [
    {
      id: 'sess-current',
      device: 'Chrome on Desktop',
      location: 'Nairobi, Kenya',
      lastActive: 'Active now',
      current: true,
    },
    {
      id: 'sess-mobile',
      device: 'Safari on iPhone',
      location: 'Nairobi, Kenya',
      lastActive: '2 days ago',
      current: false,
    },
  ],
};

export const INITIAL_JOB_APPLICATIONS: JobApplication[] = [
  {
    id: 'app-seed-1',
    listingId: 'job-product-designer',
    jobTitle: 'Product Designer — Mobile Payments',
    organization: 'KoraPay Systems',
    applicantName: 'Daniel Ochieng',
    applicantEmail: 'daniel.ochieng@example.com',
    note: '4 years shipping mobile-money onboarding flows across Kenya and Nigeria.',
    rateLabel: '$2,400 – $3,200 / mo',
    status: 'interview',
    appliedAt: 'Dec 22, 2026',
    updatedAt: 'Dec 28, 2026',
  },
  {
    id: 'app-seed-2',
    listingId: 'job-data-analyst',
    jobTitle: 'Operations & Data Analyst',
    organization: 'Pula Health Network',
    applicantName: 'Daniel Ochieng',
    applicantEmail: 'daniel.ochieng@example.com',
    note: 'Experienced in SQL reporting and clinic workflow optimization.',
    rateLabel: '$1,600 – $2,100 / mo',
    status: 'shortlisted',
    appliedAt: 'Dec 19, 2026',
    updatedAt: 'Dec 24, 2026',
  },
];

export const INITIAL_SERVICE_BOOKINGS: ServiceBooking[] = [
  {
    id: 'bkg-seed-1',
    listingId: 'srv-brand-identity',
    serviceTitle: 'Brand Identity & Pitch Deck Design',
    providerName: 'Amina Osei Studio',
    clientName: 'Rift Valley Ventures',
    clientEmail: 'ops@riftvalley.example',
    brief: 'Investor-ready 12-slide deck and visual guidelines ahead of Q1 fundraising.',
    priceAmount: 650,
    priceLabel: 'From $650 / project',
    paymentMethod: 'Paystack',
    paymentReference: 'PST-88412-RVV',
    status: 'in_progress',
    createdAt: 'Dec 20, 2026',
  },
  {
    id: 'bkg-seed-2',
    listingId: 'srv-web-mvp',
    serviceTitle: 'Marketing Website & Booking MVP Build',
    providerName: 'Kofi & Partners Digital',
    clientName: 'GreenLeaf Agri Exports',
    clientEmail: 'hello@greenleaf.example',
    brief: 'Responsive product catalogue and inquiry booking form for export buyers.',
    priceAmount: 950,
    priceLabel: 'From $950 / build',
    paymentMethod: 'Paystack',
    paymentReference: 'PST-77219-GLA',
    status: 'pending',
    createdAt: 'Dec 27, 2026',
  },
];

export const INITIAL_MESSAGE_THREADS: MessageThread[] = [
  {
    id: 'thr-1',
    participant: 'KoraPay Hiring Desk',
    participantRole: 'Employer',
    subject: 'Interview slot — Product Designer (Mobile Payments)',
    contextType: 'job',
    unread: true,
    updatedAt: 'Dec 28, 2026',
    messages: [
      {
        id: 'msg-1a',
        sender: 'other',
        senderName: 'KoraPay Hiring Desk',
        body: 'Hi Daniel, thanks for applying. Your portfolio stood out for our merchant onboarding flow redesign. Are you available Thursday at 10:00 AM EAT for a 30-minute review?',
        timestamp: 'Dec 28, 09:40 AM',
      },
      {
        id: 'msg-1b',
        sender: 'me',
        senderName: 'Daniel Ochieng',
        body: 'Thank you for reaching out. Thursday at 10:00 AM EAT works well — I look forward to speaking with the team.',
        timestamp: 'Dec 28, 10:15 AM',
      },
    ],
  },
  {
    id: 'thr-2',
    participant: 'Rift Valley Ventures',
    participantRole: 'Service Client',
    subject: 'Pitch deck brand guidelines & assets',
    contextType: 'service',
    unread: false,
    updatedAt: 'Dec 26, 2026',
    messages: [
      {
        id: 'msg-2a',
        sender: 'other',
        senderName: 'Rift Valley Ventures',
        body: 'We uploaded our Q4 traction metrics and logo files. Please prioritize slides 4–7 for our partner meeting on Monday.',
        timestamp: 'Dec 26, 02:20 PM',
      },
    ],
  },
  {
    id: 'thr-3',
    participant: 'GIGWORK Verification Desk',
    participantRole: 'Platform Support',
    subject: 'Profile verification confirmed',
    contextType: 'support',
    unread: false,
    updatedAt: 'Dec 18, 2026',
    messages: [
      {
        id: 'msg-3a',
        sender: 'other',
        senderName: 'GIGWORK Verification Desk',
        body: 'Your identity and portfolio verification check passed. Clients and employers now see your verified profile badge across the marketplace.',
        timestamp: 'Dec 18, 11:05 AM',
      },
    ],
  },
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'ntf-1',
    category: 'application',
    title: 'Application moved to Interview',
    message: 'KoraPay Systems updated your Product Designer application status to Interview.',
    timestamp: 'Dec 28, 2026',
    read: false,
  },
  {
    id: 'ntf-2',
    category: 'booking',
    title: 'New service booking received',
    message: 'GreenLeaf Agri Exports booked Marketing Website & Booking MVP Build via Paystack.',
    timestamp: 'Dec 27, 2026',
    read: false,
  },
  {
    id: 'ntf-3',
    category: 'payment',
    title: 'Paystack payment confirmed',
    message: 'Reference PST-88412-RVV ($650.00) was verified and recorded in your billing history.',
    timestamp: 'Dec 20, 2026',
    read: true,
  },
  {
    id: 'ntf-4',
    category: 'security',
    title: 'Two-factor verification active',
    message: 'Your account email verification safeguard is enabled for sign-ins and billing updates.',
    timestamp: 'Dec 15, 2026',
    read: true,
  },
];

export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [
  {
    id: 'test-1',
    quote:
      'We used to spend three weeks sorting unvetted applications across multiple job boards. On GIGWORK SITE we hired a senior frontend engineer and a bookkeeping partner in under ten days with transparent terms.',
    name: 'Grace Kamau',
    role: 'Head of Operations',
    organization: 'Savanna Logistics Ltd',
    location: 'Nairobi, Kenya',
    outcome: '2 roles filled in 10 days',
  },
  {
    id: 'test-2',
    quote:
      'Packaging my brand identity deliverables as a fixed-scope service turned occasional inquiries into steady monthly bookings from startups in Accra, Lagos, and London.',
    name: 'Amina Osei',
    role: 'Principal Brand Designer',
    organization: 'Amina Osei Studio',
    location: 'Accra, Ghana',
    outcome: '14 client bookings completed',
  },
  {
    id: 'test-3',
    quote:
      'Connecting our final-year computing students directly to digital skills courses and entry-level contracts gave our career office measurable employment outcomes across the cohort.',
    name: 'Dr. Samuel Mugisha',
    role: 'Director of Career Services',
    organization: 'East Africa Tech Institute',
    location: 'Kampala, Uganda',
    outcome: '180+ students placed in tracks',
  },
];

export interface PolicySection {
  id: string;
  index: string;
  title: string;
  summary: string;
  paragraphs: string[];
  bullets?: string[];
}

export const TERMS_SECTIONS: PolicySection[] = [
  {
    id: 'acceptance',
    index: '01',
    title: 'Acceptance of Terms',
    summary: 'Using GIGWORK SITE means you agree to follow marketplace, billing, and conduct rules.',
    paragraphs: [
      'By creating an account, browsing opportunities, booking services, purchasing a membership, or enrolling in Digital Academy courses on GIGWORK SITE, you agree to these Terms & Conditions.',
    ],
  },
  {
    id: 'accounts',
    index: '02',
    title: 'Accounts, Memberships & Verification',
    summary: 'Accurate identity details and active annual subscriptions govern access to paid tools.',
    paragraphs: [
      'Members must provide truthful profile, business, or institutional details. Free registration is supported on eligible entry tiers, while posting, booking, and full service features remain restricted until the applicable annual or monthly subscription is active.',
    ],
    bullets: [
      'Keep your contact email, phone number, and login credentials confidential.',
      'Verified badges are issued only after administrative review of submitted credentials.',
      'GIGWORK SITE may suspend accounts displaying fraudulent listings or deceptive payment claims.',
    ],
  },
  {
    id: 'payments',
    index: '03',
    title: 'Payments, Posting Plans & Affiliate Balances',
    summary: 'Payments are processed through approved partners including Paystack, PayPal, and GIGWORK Wallet.',
    paragraphs: [
      'Monthly project-posting subscriptions (Starter, Pro, Elite) deduct from your GIGWORK Wallet and renew your listed monthly quota. All external course, booking, and membership transactions settle via approved payment rails such as Paystack.',
    ],
    bullets: [
      'Affiliate commission balances are subject to platform restriction policies and may not be spent on memberships, plans, courses, or marketplace services while restrictions are active.',
      'Disputes relating to deliverables must be logged through Complaints & Disputes with supporting references.',
    ],
  },
  {
    id: 'conduct',
    index: '04',
    title: 'Marketplace Conduct & Intellectual Property',
    summary: 'Respect fair work agreements, clear scopes, and ownership of delivered assets.',
    paragraphs: [
      'Employers and service providers must clearly state deliverables, rates, timelines, and revision limits before starting paid work. Upon full settlement of a service order, agreed client deliverables transfer according to the written engagement scope.',
    ],
  },
  {
    id: 'contact',
    index: '05',
    title: 'Contact & Dispute Resolution',
    summary: 'Reach our support and compliance team directly for account or contract assistance.',
    paragraphs: [
      'For questions regarding these Terms & Conditions, contact info@gigworksite.com or log a formal case inside your User Portal.',
    ],
  },
];

export const REFUND_POLICY_SECTIONS: PolicySection[] = [
  {
    id: 'overview',
    index: '01',
    title: 'Refund Eligibility Overview',
    summary: 'We aim to handle billing errors and undelivered services fairly and transparently.',
    paragraphs: [
      'Refund requests are reviewed by our Finance & Disputes desk based on the product purchased, payment reference, and delivery status. All approved refunds are returned to the original payment rail (such as Paystack or PayPal) or credited to your GIGWORK Wallet where agreed.',
    ],
  },
  {
    id: 'memberships',
    index: '02',
    title: 'Annual Memberships & Posting Plans',
    summary: 'Duplicate charges and unused subscriptions qualify for review within 7 days.',
    paragraphs: [
      'Duplicate or erroneous membership charges confirmed via Paystack or PayPal are refunded in full. Annual memberships may be reviewed for a refund within 7 calendar days of payment if zero paid marketplace benefits, job applications, or posting quotas have been used.',
    ],
    bullets: [
      'Partially used monthly posting quotas (Starter, Pro, Elite) are non-refundable after listings are published.',
      'Renewal reminders are provided before expiration so you can upgrade or cancel ahead of billing.',
    ],
  },
  {
    id: 'services',
    index: '03',
    title: 'Professional Service Bookings',
    summary: 'Protection applies if a booked provider fails to commence or deliver agreed scope.',
    paragraphs: [
      'If a service provider does not accept a paid booking within 72 hours or fails to deliver the agreed scope without resolution, clients may open a dispute for a partial or full refund review.',
    ],
  },
  {
    id: 'courses',
    index: '04',
    title: 'Digital Academy Courses',
    summary: 'Refund requests apply prior to substantial course completion.',
    paragraphs: [
      'Paid course enrollments may be refunded within 7 days of Paystack confirmation provided less than 20% of course lessons have been completed and no completion certificate has been issued.',
    ],
  },
  {
    id: 'process',
    index: '05',
    title: 'How to Request a Refund',
    summary: 'Submit your payment reference and reason within the eligible window.',
    paragraphs: [
      'Send your full name, registered email, Paystack/PayPal transaction reference, and reason to info@gigworksite.com. Our team responds within 3 business days.',
    ],
  },
];

export const APPLICATION_STATUS_LABELS: Record<ApplicationStatus, string> = {
  submitted: 'Submitted',
  shortlisted: 'Shortlisted',
  interview: 'Interview',
  hired: 'Hired',
  declined: 'Declined',
};

export const BOOKING_STATUS_LABELS: Record<BookingStatus, string> = {
  pending: 'Pending Review',
  accepted: 'Accepted',
  in_progress: 'In Progress',
  completed: 'Completed',
  cancelled: 'Cancelled',
};
