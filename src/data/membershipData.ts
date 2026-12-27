export type MembershipGroup = 'talent' | 'employers' | 'partners';

export interface SignupFieldConfig {
  id: string;
  label: string;
  type: 'text' | 'email' | 'tel' | 'url' | 'select' | 'textarea';
  placeholder: string;
  required: boolean;
  options?: string[];
}

export interface MembershipTier {
  id: string;
  index: string;
  name: string;
  group: MembershipGroup;
  groupLabel: string;
  priceAmount: number;
  priceLabel: string;
  billingCycle: string;
  freeSignupAllowed: boolean;
  accessRule: string;
  summary: string;
  requiredDetails: string[];
  fields: SignupFieldConfig[];
}

export type ProjectPlanId = 'starter' | 'pro' | 'elite';

export interface ProjectPostingPlan {
  id: ProjectPlanId;
  name: string;
  monthlyPrice: number;
  priceLabel: string;
  monthlyQuota: number;
  quotaLabel: string;
  description: string;
  highlights: string[];
}

export const PAYMENT_LINKS = {
  paypal: 'https://www.paypal.com/ncp/payment/5YHNGWRKMJY5Y',
  paystack: 'https://paystack.shop/pay/am3tk6wi2y',
};

export interface PaymentPartner {
  id: string;
  name: string;
  region: string;
  supportedMethods: string;
  checkoutUrl?: string;
}

export const PAYMENT_PARTNERS: PaymentPartner[] = [
  {
    id: 'gigwork-wallet',
    name: 'GIGWORK Wallet',
    region: 'Platform Account',
    supportedMethods: 'Prepaid wallet balance for monthly plans, posting quotas, and service charges',
  },
  {
    id: 'mpesa',
    name: 'M-Pesa',
    region: 'East Africa',
    supportedMethods: 'Instant mobile money billing for annual memberships and wallet top-ups',
  },
  {
    id: 'paystack',
    name: 'Paystack',
    region: 'Africa',
    supportedMethods: 'Debit cards, bank transfers, and mobile money collections',
    checkoutUrl: PAYMENT_LINKS.paystack,
  },
  {
    id: 'flutterwave',
    name: 'Flutterwave',
    region: 'Pan-African & Global',
    supportedMethods: 'Multi-currency cards, mobile wallets, and regional bank rails',
  },
  {
    id: 'stripe',
    name: 'Stripe',
    region: 'Global',
    supportedMethods: 'International Visa, Mastercard, and corporate card subscriptions',
  },
  {
    id: 'paypal',
    name: 'PayPal',
    region: 'Global',
    supportedMethods: 'Cross-border digital wallet payments and recurring subscriptions',
    checkoutUrl: PAYMENT_LINKS.paypal,
  },
];

export const PROJECT_POSTING_PLANS: ProjectPostingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 1,
    priceLabel: '$1/month',
    monthlyQuota: 1,
    quotaLabel: '1 post',
    description: 'Essential monthly plan for publishing a focused contract or project listing.',
    highlights: [
      'Deducted monthly from your GIGWORK Wallet balance',
      'Includes 1 active contract or project post per month',
      'Direct applicant and service inquiry routing',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    monthlyPrice: 3,
    priceLabel: '$3/month',
    monthlyQuota: 5,
    quotaLabel: '5 posts',
    description: 'Flexible monthly subscription for growing teams managing multiple projects.',
    highlights: [
      'Deducted monthly from your GIGWORK Wallet balance',
      'Includes 5 contract or project posts per month',
      'Priority visibility across job and contract search',
    ],
  },
  {
    id: 'elite',
    name: 'Elite',
    monthlyPrice: 5,
    priceLabel: '$5/month',
    monthlyQuota: 10,
    quotaLabel: '10 posts',
    description: 'High-volume subscription for active employers, agencies, and partners.',
    highlights: [
      'Deducted monthly from your GIGWORK Wallet balance',
      'Includes 10 contract or project posts per month',
      'Full quota tracking and direct shortlist access',
    ],
  },
];

const BASE_CONTACT_FIELDS: SignupFieldConfig[] = [
  {
    id: 'fullName',
    label: 'Full name',
    type: 'text',
    placeholder: 'Enter your full name',
    required: true,
  },
  {
    id: 'email',
    label: 'Email address',
    type: 'email',
    placeholder: 'name@domain.com',
    required: true,
  },
  {
    id: 'phone',
    label: 'Phone or WhatsApp number',
    type: 'tel',
    placeholder: '+254 700 000 000',
    required: true,
  },
  {
    id: 'country',
    label: 'Country',
    type: 'text',
    placeholder: 'e.g. Kenya, Nigeria, Ghana, UK',
    required: true,
  },
];

export const MEMBERSHIP_TIERS: MembershipTier[] = [
  {
    id: 'starter-freelancer',
    index: '01',
    name: 'Starter Freelancer',
    group: 'talent',
    groupLabel: 'Talent & Freelancers',
    priceAmount: 5.99,
    priceLabel: '$5.99/year',
    billingCycle: 'per year',
    freeSignupAllowed: true,
    accessRule:
      'Free sign up allowed. Restricted from accessing platform services until subscription is paid.',
    summary:
      'Entry annual membership for job seekers and independent talent launching their professional profile.',
    requiredDetails: [
      'Full name, email, phone/WhatsApp, and country',
      'Primary skill category and experience level',
      'Portfolio or profile link (optional)',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'primarySkill',
        label: 'Primary skill category',
        type: 'text',
        placeholder: 'e.g. Graphic Design, Writing, Web Dev',
        required: true,
      },
      {
        id: 'experienceLevel',
        label: 'Experience level',
        type: 'select',
        placeholder: 'Select level',
        required: true,
        options: ['Entry Level (0–1 yr)', 'Intermediate (2–4 yrs)', 'Experienced (5+ yrs)'],
      },
      {
        id: 'portfolioUrl',
        label: 'Portfolio or LinkedIn URL (optional)',
        type: 'url',
        placeholder: 'https://...',
        required: false,
      },
    ],
  },
  {
    id: 'freelancer-pro',
    index: '02',
    name: 'Freelancer Pro',
    group: 'talent',
    groupLabel: 'Talent & Freelancers',
    priceAmount: 8.99,
    priceLabel: '$8.99/year',
    billingCycle: 'per year',
    freeSignupAllowed: true,
    accessRule:
      'Free sign up allowed. Restricted from accessing platform services until subscription is paid.',
    summary:
      'Annual membership for active freelancers offering structured services and applying to higher-value contracts.',
    requiredDetails: [
      'Full name, email, phone/WhatsApp, and country',
      'Core skills, tools, and years of experience',
      'Portfolio URL and target hourly or project rate',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'coreSkills',
        label: 'Core skills and tools',
        type: 'text',
        placeholder: 'e.g. React, Figma, Bookkeeping, SEO',
        required: true,
      },
      {
        id: 'yearsExperience',
        label: 'Years of experience',
        type: 'text',
        placeholder: 'e.g. 4 years',
        required: true,
      },
      {
        id: 'targetRate',
        label: 'Target hourly or project rate (USD)',
        type: 'text',
        placeholder: 'e.g. $25/hr or $400/project',
        required: true,
      },
      {
        id: 'portfolioUrl',
        label: 'Portfolio or work samples URL',
        type: 'url',
        placeholder: 'https://...',
        required: true,
      },
    ],
  },
  {
    id: 'elite-top-rated-club',
    index: '03',
    name: 'Elite Top-Rated Club',
    group: 'talent',
    groupLabel: 'Talent & Freelancers',
    priceAmount: 14.99,
    priceLabel: '$14.99/year',
    billingCycle: 'per year',
    freeSignupAllowed: false,
    accessRule: 'Paid annual subscription required for active access to club services.',
    summary:
      'Top-tier specialist membership for proven professionals seeking priority client matching and executive briefs.',
    requiredDetails: [
      'Full name, email, phone/WhatsApp, and country',
      'Primary specialty and verified experience summary',
      'Case study link and availability / target rate',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'specialty',
        label: 'Primary specialty',
        type: 'text',
        placeholder: 'e.g. Senior Product Design, Cloud Engineering',
        required: true,
      },
      {
        id: 'experienceSummary',
        label: 'Verified experience summary',
        type: 'textarea',
        placeholder: 'Summarize notable client engagements, measurable outcomes, or leadership scope.',
        required: true,
      },
      {
        id: 'portfolioUrl',
        label: 'Portfolio or case studies URL',
        type: 'url',
        placeholder: 'https://...',
        required: true,
      },
      {
        id: 'availability',
        label: 'Current availability and target rate',
        type: 'text',
        placeholder: 'e.g. 20 hrs/week · $50/hr',
        required: true,
      },
    ],
  },
  {
    id: 'basic-employer',
    index: '04',
    name: 'Basic Employer',
    group: 'employers',
    groupLabel: 'Employers & Clients',
    priceAmount: 10.8,
    priceLabel: '$10.80/year',
    billingCycle: 'per year',
    freeSignupAllowed: true,
    accessRule:
      'Free sign up allowed. Restricted from accessing platform services until subscription is paid.',
    summary:
      'Annual employer membership for founders and small businesses hiring skilled talent and booking services.',
    requiredDetails: [
      'Contact name, work email, phone/WhatsApp, and country',
      'Company or business name and industry',
      'Brief hiring or service needs summary',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'companyName',
        label: 'Company or business name',
        type: 'text',
        placeholder: 'e.g. Savanna Logistics Ltd',
        required: true,
      },
      {
        id: 'industry',
        label: 'Industry',
        type: 'text',
        placeholder: 'e.g. Fintech, Retail, Healthcare, Logistics',
        required: true,
      },
      {
        id: 'hiringNeeds',
        label: 'Hiring or service needs summary',
        type: 'textarea',
        placeholder: 'Describe the roles or professional services you plan to source.',
        required: true,
      },
    ],
  },
  {
    id: 'business-client-vip',
    index: '05',
    name: 'Business Client VIP',
    group: 'employers',
    groupLabel: 'Employers & Clients',
    priceAmount: 12.99,
    priceLabel: '$12.99/year',
    billingCycle: 'per year',
    freeSignupAllowed: false,
    accessRule: 'Paid annual subscription required for VIP client services and priority engagement.',
    summary:
      'Dedicated annual client membership for businesses requiring recurring specialist support and faster matching.',
    requiredDetails: [
      'Contact name, work email, phone/WhatsApp, and country',
      'Company name and registration/tax ID (optional)',
      'Typical monthly project scope',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'companyName',
        label: 'Company name',
        type: 'text',
        placeholder: 'Registered business name',
        required: true,
      },
      {
        id: 'taxId',
        label: 'Registration or Tax ID (optional)',
        type: 'text',
        placeholder: 'Business registration reference',
        required: false,
      },
      {
        id: 'projectScope',
        label: 'Typical monthly project scope',
        type: 'textarea',
        placeholder: 'Outline ongoing deliverables, retainers, or recurring teams needed.',
        required: true,
      },
    ],
  },
  {
    id: 'digital-agent-partner',
    index: '06',
    name: 'Digital Agent Partner',
    group: 'partners',
    groupLabel: 'Partners & Institutions',
    priceAmount: 19.19,
    priceLabel: '$19.19/year',
    billingCycle: 'per year',
    freeSignupAllowed: false,
    accessRule: 'Paid annual subscription required for active agent referral and commission access.',
    summary:
      'Partner membership for trainers, affiliates, and community connectors promoting verified opportunities.',
    requiredDetails: [
      'Full name, email, phone/WhatsApp, and country',
      'Primary promotion channel and estimated monthly reach',
      'Preferred payout method',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'promotionChannel',
        label: 'Primary promotion channel',
        type: 'select',
        placeholder: 'Select channel',
        required: true,
        options: [
          'Social Media & Content',
          'Training & Workshops',
          'Professional Network',
          'Campus / Community Group',
        ],
      },
      {
        id: 'monthlyReach',
        label: 'Estimated monthly audience reach',
        type: 'text',
        placeholder: 'e.g. 2,500 professionals',
        required: true,
      },
      {
        id: 'payoutMethod',
        label: 'Preferred payout partner',
        type: 'select',
        placeholder: 'Select payout method',
        required: true,
        options: ['GIGWORK Wallet', 'M-Pesa', 'Paystack', 'Flutterwave', 'PayPal', 'Stripe'],
      },
    ],
  },
  {
    id: 'academic-university-partner',
    index: '07',
    name: 'Academic and University Partner',
    group: 'partners',
    groupLabel: 'Partners & Institutions',
    priceAmount: 29.99,
    priceLabel: '$29.99/year',
    billingCycle: 'per year',
    freeSignupAllowed: false,
    accessRule: 'Paid annual subscription required for institutional cohort and placement access.',
    summary:
      'Tailored for universities, colleges, and training departments linking students to real digital work.',
    requiredDetails: [
      'Representative name, institutional email, phone, and country',
      'University or college name and department/faculty',
      'Approximate student cohort size',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'institutionName',
        label: 'University or college name',
        type: 'text',
        placeholder: 'e.g. Makerere University',
        required: true,
      },
      {
        id: 'department',
        label: 'Department or faculty',
        type: 'text',
        placeholder: 'e.g. Career Services / School of Computing',
        required: true,
      },
      {
        id: 'cohortSize',
        label: 'Approximate student cohort size',
        type: 'text',
        placeholder: 'e.g. 400 students per semester',
        required: true,
      },
    ],
  },
  {
    id: 'academic-enterprise-institutional-program',
    index: '08',
    name: 'Academic and Enterprise Institutional Partnership Program',
    group: 'partners',
    groupLabel: 'Partners & Institutions',
    priceAmount: 59.99,
    priceLabel: '$59.99/year',
    billingCycle: 'per year',
    freeSignupAllowed: false,
    accessRule: 'Paid annual subscription required for joint program onboarding and support.',
    summary:
      'Combined institutional program connecting academic cohorts directly with enterprise hiring and project demand.',
    requiredDetails: [
      'Program lead name, institutional/work email, phone, and country',
      'Institution or enterprise name and beneficiary count',
      'Program objectives and partnership timeline',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'organisationName',
        label: 'Institution or enterprise name',
        type: 'text',
        placeholder: 'Organisation name',
        required: true,
      },
      {
        id: 'beneficiaries',
        label: 'Number of learners or team members',
        type: 'text',
        placeholder: 'e.g. 1,200 beneficiaries',
        required: true,
      },
      {
        id: 'objectives',
        label: 'Program objectives',
        type: 'textarea',
        placeholder: 'Share target digital skills, placement outcomes, or sponsored projects.',
        required: true,
      },
    ],
  },
  {
    id: 'enterprise-global-partner',
    index: '09',
    name: 'Enterprise Global Partner',
    group: 'partners',
    groupLabel: 'Partners & Institutions',
    priceAmount: 79.99,
    priceLabel: '$79.99/year',
    billingCycle: 'per year',
    freeSignupAllowed: false,
    accessRule: 'Paid annual subscription required for global enterprise partner access.',
    summary:
      'Comprehensive annual partnership for multi-region organisations commissioning talent and programs at scale.',
    requiredDetails: [
      'Executive contact name, corporate email, phone, and country',
      'Organisation name, operating regions, and team size',
      'Strategic partnership focus',
    ],
    fields: [
      ...BASE_CONTACT_FIELDS,
      {
        id: 'organisationName',
        label: 'Organisation name',
        type: 'text',
        placeholder: 'Global organisation name',
        required: true,
      },
      {
        id: 'regions',
        label: 'Headquarters and operating regions',
        type: 'text',
        placeholder: 'e.g. Nairobi, London, Lagos, Remote Global',
        required: true,
      },
      {
        id: 'teamSize',
        label: 'Organisation team size',
        type: 'text',
        placeholder: 'e.g. 250+ employees',
        required: true,
      },
      {
        id: 'partnershipFocus',
        label: 'Strategic partnership focus',
        type: 'textarea',
        placeholder: 'Describe cross-border hiring, managed services, or ecosystem goals.',
        required: true,
      },
    ],
  },
];

export const MEMBERSHIP_GROUP_LABELS: Record<'all' | MembershipGroup, string> = {
  all: 'All Tiers (9)',
  talent: 'Talent & Freelancers',
  employers: 'Employers & Clients',
  partners: 'Partners & Institutions',
};
