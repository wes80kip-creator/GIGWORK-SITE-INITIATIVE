export type ListingCategory = 'jobs' | 'services' | 'courses' | 'affiliates';

export interface MarketplaceListing {
  id: string;
  category: ListingCategory;
  title: string;
  organization: string;
  location: string;
  arrangement: string;
  rateLabel: string;
  summary: string;
  details: string[];
  postedLabel: string;
  audienceTag: string;
  ctaLabel: string;
}

export interface CustomerSegment {
  index: string;
  id: string;
  title: string;
  shortLabel: string;
  description: string;
  outcome: string;
  targetCategory: ListingCategory;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export const MEDIA_ASSETS = {
  hero: '/src/assets/images/hero_digital_marketplace_1798339922925.jpg',
  freelancer: '/src/assets/images/audience_freelancer_work_1798339922926.jpg',
  serviceProvider: '/src/assets/images/audience_service_providers_1798339923332.jpg',
  businessTeam: '/src/assets/images/audience_business_team_1798339924500.jpg',
  ecosystem: '/src/assets/images/problem_connected_ecosystem_1798339924123.jpg',
};

export const BOOKING_URL =
  'https://lite.fluideglobal.com/book/gigwork-site-client-bookings-service-engagement-daff';

export interface ConsultancyEngagement {
  index: string;
  id: string;
  title: string;
  audience: string;
  summary: string;
  prep: string;
}

export const CONSULTANCY_ENGAGEMENTS: ConsultancyEngagement[] = [
  {
    index: '01',
    id: 'client-scoping',
    title: 'Client Project Scoping & Service Engagement',
    audience: 'Startups, Entrepreneurs & SMEs',
    summary:
      'Define project deliverables, timelines, and budget upfront so you are matched with dependable service providers on clear terms.',
    prep: 'Bring a brief goal, rough timeline, and target deliverables.',
  },
  {
    index: '02',
    id: 'talent-sourcing',
    title: 'Hiring & Contract Talent Advisory',
    audience: 'Employers & Organisations',
    summary:
      'Structure full-time roles or flexible contract engagements across design, software, operations, finance, and digital growth.',
    prep: 'Share the role scope, preferred working arrangement, and start window.',
  },
  {
    index: '03',
    id: 'provider-onboarding',
    title: 'Freelancer & Service Positioning Review',
    audience: 'Professionals & Service Providers',
    summary:
      'Refine your service packaging, pricing clarity, and client-facing profile to win repeat bookings and higher-value engagements.',
    prep: 'Have your current portfolio, CV, or draft service list ready.',
  },
  {
    index: '04',
    id: 'partnerships',
    title: 'Institutional, Training & Affiliate Partnerships',
    audience: 'Universities, Hubs & Trainers',
    summary:
      'Explore cohort digital-skills programs, graduate work pathways, sponsored training, and structured referral partnerships.',
    prep: 'Outline your community or cohort size and collaboration goals.',
  },
];

export const MARKETPLACE_PILLARS = [
  {
    index: '01',
    title: 'Jobs & Contracts',
    summary: 'Full-time, remote, and contract roles connecting African and global talent directly with hiring teams.',
    category: 'jobs' as ListingCategory,
  },
  {
    index: '02',
    title: 'Professional Services',
    summary: 'Bookable specialists across design, engineering, finance, marketing, and business operations.',
    category: 'services' as ListingCategory,
  },
  {
    index: '03',
    title: 'Digital Learning',
    summary: 'Practical, cohort-based and self-paced training designed for real employment and freelance readiness.',
    category: 'courses' as ListingCategory,
  },
  {
    index: '04',
    title: 'Referral & Affiliates',
    summary: 'Structured partner programs for trainers, creators, and community builders promoting verified opportunities.',
    category: 'affiliates' as ListingCategory,
  },
];

export const CUSTOMER_SEGMENTS: CustomerSegment[] = [
  {
    index: '01',
    id: 'job-seekers',
    title: 'Job Seekers and Freelancers',
    shortLabel: 'Job Seekers & Freelancers',
    description:
      'Individuals looking for employment, remote work, contract opportunities, and dependable ways to monetise their skills without juggling scattered boards.',
    outcome: 'One profile for roles, contracts, and recurring clients.',
    targetCategory: 'jobs',
    image: MEDIA_ASSETS.freelancer,
    imageAlt: 'Young African freelance UI designer working at a sunlit minimalist desk',
    featured: true,
  },
  {
    index: '02',
    id: 'professionals',
    title: 'Professionals and Service Providers',
    shortLabel: 'Professionals & Providers',
    description:
      'Skilled specialists seeking qualified clients, stronger visibility, direct bookings, and sustainable monthly income.',
    outcome: 'Clear service listings with direct inquiry and booking flows.',
    targetCategory: 'services',
    image: MEDIA_ASSETS.serviceProvider,
    imageAlt: 'Brand strategist presenting design mockups on a tablet to a client',
  },
  {
    index: '03',
    id: 'employers',
    title: 'Employers and Businesses',
    shortLabel: 'Employers & Businesses',
    description:
      'Startups, entrepreneurs, companies, and organisations looking for vetted talent and affordable professional services on flexible terms.',
    outcome: 'Hire for a full-time seat or commission a single deliverable in one workspace.',
    targetCategory: 'services',
    image: MEDIA_ASSETS.businessTeam,
    imageAlt: 'African startup leadership team reviewing plans in a sunlit glass conference room',
    featured: true,
  },
  {
    index: '04',
    id: 'students',
    title: 'Students and Young Professionals',
    shortLabel: 'Students & Young Pros',
    description:
      'Emerging talent seeking practical digital skills, career development, mentorship, and first income-generating opportunities.',
    outcome: 'Bridge directly from training modules into entry-level gigs.',
    targetCategory: 'courses',
  },
  {
    index: '05',
    id: 'trainers',
    title: 'Trainers and Affiliates',
    shortLabel: 'Trainers & Affiliates',
    description:
      'Educators, mentors, and community advocates interested in sharing knowledge, promoting verified opportunities, and earning through referrals.',
    outcome: 'Package practical courses and earn transparent referral commissions.',
    targetCategory: 'affiliates',
  },
  {
    index: '06',
    id: 'institutions',
    title: 'Institutions and Organisations',
    shortLabel: 'Institutions & Organisations',
    description:
      'Universities, colleges, innovation hubs, and development programs seeking partnerships, talent pipelines, and measurable digital empowerment.',
    outcome: 'Connect cohorts and graduates directly to hiring partners and service demand.',
    targetCategory: 'jobs',
  },
];

export const MARKETPLACE_LISTINGS: MarketplaceListing[] = [
  {
    id: 'job-product-designer',
    category: 'jobs',
    title: 'Product Designer — Mobile Payments',
    organization: 'KoraPay Systems',
    location: 'Lagos / Remote Africa',
    arrangement: 'Full-Time Contract',
    rateLabel: '$2,400 – $3,200 / mo',
    summary:
      'Design merchant onboarding, cross-border settlement flows, and responsive web dashboards for small businesses across West and East Africa.',
    details: [
      'Own end-to-end UX flows in Figma with a five-person product engineering team.',
      'Conduct bi-weekly usability checks with retail merchants in Lagos, Accra, and Nairobi.',
      '3+ years shipping consumer or fintech interfaces; strong portfolio required.',
    ],
    postedLabel: 'Posted 2 days ago',
    audienceTag: 'Job Seekers & Freelancers',
    ctaLabel: 'Apply for Role',
  },
  {
    id: 'job-frontend-eng',
    category: 'jobs',
    title: 'Frontend Engineer (React & TypeScript)',
    organization: 'Savanna Logistics',
    location: 'Nairobi / Hybrid',
    arrangement: 'Full-Time',
    rateLabel: '$2,800 – $3,800 / mo',
    summary:
      'Build reliable fleet tracking dashboards, dispatch workflows, and customer booking screens serving regional freight partners.',
    details: [
      'Maintain modular React + TypeScript components with high performance on low-bandwidth connections.',
      'Collaborate directly with operations leads to streamline route assignment tools.',
      'Flexible remote hours across EAT/WAT time zones.',
    ],
    postedLabel: 'Posted 4 days ago',
    audienceTag: 'Job Seekers & Freelancers',
    ctaLabel: 'Apply for Role',
  },
  {
    id: 'job-data-analyst',
    category: 'jobs',
    title: 'Operations & Data Analyst',
    organization: 'Pula Health Network',
    location: 'Kigali / Remote',
    arrangement: '6-Month Contract',
    rateLabel: '$1,600 – $2,100 / mo',
    summary:
      'Clean clinic scheduling datasets, build weekly performance reports, and track digital patient uptake across regional partner sites.',
    details: [
      'Proficiency in SQL, Excel/Sheets automation, and clear executive reporting.',
      'Weekly syncs with regional coordinators to translate findings into scheduling improvements.',
      'Strong pathway to permanent full-time conversion.',
    ],
    postedLabel: 'Posted 5 days ago',
    audienceTag: 'Students & Young Professionals',
    ctaLabel: 'Apply for Role',
  },
  {
    id: 'srv-brand-identity',
    category: 'services',
    title: 'Brand Identity & Pitch Deck Design',
    organization: 'Amina Osei Studio',
    location: 'Accra · Serves Global',
    arrangement: 'Fixed Package · 10 Days',
    rateLabel: 'From $650 / project',
    summary:
      'Complete visual identity, logo system, typography guidelines, and an investor-ready 12-slide presentation tailored for growing startups.',
    details: [
      'Two discovery sessions plus two structured revision rounds.',
      'Delivered as editable Figma, PDF, SVG, and ready-to-print brand assets.',
      'Trusted by 40+ founders across fintech, agri-tech, and retail.',
    ],
    postedLabel: 'Next booking: 3 days',
    audienceTag: 'Employers & Businesses',
    ctaLabel: 'Request Booking',
  },
  {
    id: 'srv-bookkeeping-tax',
    category: 'services',
    title: 'SME Bookkeeping & Monthly Tax Filing',
    organization: 'Mwangi & Co. Advisory',
    location: 'Nairobi · East Africa',
    arrangement: 'Monthly Retainer',
    rateLabel: 'From $280 / month',
    summary:
      'Clean monthly reconciliation, payroll preparation, VAT compliance, and cash-flow summaries built for agencies, clinics, and digital startups.',
    details: [
      'Supports Xero, QuickBooks, and mobile-money ledger exports.',
      'Monthly 30-minute financial review call with practical margin recommendations.',
      'No long-term lock-in; pause or upgrade as headcount grows.',
    ],
    postedLabel: 'Accepting 3 new clients',
    audienceTag: 'Employers & Businesses',
    ctaLabel: 'Request Booking',
  },
  {
    id: 'srv-web-mvp',
    category: 'services',
    title: 'Marketing Website & Booking MVP Build',
    organization: 'Kofi & Partners Digital',
    location: 'Remote Global',
    arrangement: 'Fixed Package · 14 Days',
    rateLabel: 'From $950 / build',
    summary:
      'Mobile-fast company websites, service catalogs, and lead-capture funnels built cleanly so teams can convert inbound inquiries immediately.',
    details: [
      'Includes responsive layouts, SEO setup, form validation, and analytics wiring.',
      'Handover walkthrough recording so non-technical staff can update content.',
      'Ideal for service firms, training providers, and early-stage ventures.',
    ],
    postedLabel: 'Available this week',
    audienceTag: 'Employers & Businesses',
    ctaLabel: 'Request Booking',
  },
  {
    id: 'crs-freelance-ops',
    category: 'courses',
    title: 'Freelance Readiness: Client Scoping to Payouts',
    organization: 'GIGWORK Academy · Cohort 08',
    location: 'Online Live + Recorded',
    arrangement: '4 Weeks · Practical Track',
    rateLabel: '$45 one-time',
    summary:
      'Learn how to write winning proposals, price digital services accurately, manage client scopes, and build recurring international retainers.',
    details: [
      'Includes proposal templates, contract checklists, and pricing worksheets.',
      'Weekly live critique sessions with practicing freelancers and agency leads.',
      'Graduates earn direct profile visibility in the service marketplace.',
    ],
    postedLabel: 'Next cohort: 1st of month',
    audienceTag: 'Students & Young Professionals',
    ctaLabel: 'Reserve Seat',
  },
  {
    id: 'crs-no-code-data',
    category: 'courses',
    title: 'Business Operations & Spreadsheet Automation',
    organization: 'Kampala Digital Skills Lab',
    location: 'Self-Paced Online',
    arrangement: '6 Modules · 18 Hours',
    rateLabel: '$32 one-time',
    summary:
      'Hands-on training covering CRM tracking, automated invoicing, dashboard reporting, and client operations workflows sought by SME employers.',
    details: [
      'Three portfolio-ready operational templates built during the track.',
      'Downloadable low-bandwidth video lessons and written reference guides.',
      'Certificate of completion linked to your GIGWORK SITE profile.',
    ],
    postedLabel: 'Open enrollment',
    audienceTag: 'Students & Young Professionals',
    ctaLabel: 'Reserve Seat',
  },
  {
    id: 'aff-campus-partner',
    category: 'affiliates',
    title: 'University & Training Hub Referral Partner',
    organization: 'GIGWORK Partner Program',
    location: 'Pan-African & Global',
    arrangement: 'Commission · 15% Recurring',
    rateLabel: '15% per paid enrollment',
    summary:
      'Share verified digital skills tracks and job opportunities with student networks, alumni groups, and bootcamp cohorts with transparent tracking.',
    details: [
      'Unique tracking link and monthly itemized payout statements.',
      'Ready-to-share syllabus summaries and workshop slide decks included.',
      'Direct support from the institutional partnerships desk.',
    ],
    postedLabel: 'Active program',
    audienceTag: 'Trainers & Affiliates',
    ctaLabel: 'Join Program',
  },
  {
    id: 'aff-employer-intro',
    category: 'affiliates',
    title: 'Business Talent Referral Network',
    organization: 'GIGWORK Partner Program',
    location: 'Remote Global',
    arrangement: 'Per Successful Hire',
    rateLabel: '$120 – $350 / referral',
    summary:
      'Introduce SMEs, startups, or organisations needing skilled contractors or service packages and earn a transparent placement bonus upon completion.',
    details: [
      'No minimum monthly quota — refer trusted contacts as needs arise.',
      'Live status updates once your introduced business books a service or role.',
      'Designed for consultants, community managers, and industry connectors.',
    ],
    postedLabel: 'Active program',
    audienceTag: 'Trainers & Affiliates',
    ctaLabel: 'Join Program',
  },
];

export const ECOSYSTEM_COMPARISON = [
  {
    area: 'Opportunity Access',
    fragmented: 'Jobs on one site, freelance gigs on another, training courses elsewhere, and referrals lost in chat threads.',
    unified: 'One accessible marketplace uniting employment, contract work, bookable services, learning, and referral earning.',
  },
  {
    area: 'Visibility & Trust',
    fragmented: 'Capable professionals struggle to showcase verified abilities or reach reliable paying clients.',
    unified: 'Structured profiles pairing completed work, practical training, and transparent service packages.',
  },
  {
    area: 'Hiring Affordability',
    fragmented: 'Startups and SMEs spend weeks sorting unvetted applications or paying steep agency markups.',
    unified: 'Direct access to skilled specialists, flexible contract talent, and clear fixed-scope packages.',
  },
  {
    area: 'Skill-to-Income Path',
    fragmented: 'Learners finish courses with certificates but zero clear pathway to real paid projects.',
    unified: 'Practical digital courses feed directly into entry-level contracts and client service listings.',
  },
];

export const CATEGORY_LABELS: Record<'all' | ListingCategory, string> = {
  all: 'All Opportunities',
  jobs: 'Jobs & Remote',
  services: 'Pro Services',
  courses: 'Digital Courses',
  affiliates: 'Affiliates',
};

export const ROLE_OPTIONS = [
  'Job Seeker or Freelancer',
  'Professional or Service Provider',
  'Employer or Business',
  'Student or Young Professional',
  'Trainer or Affiliate',
  'Institution or Organisation',
];
