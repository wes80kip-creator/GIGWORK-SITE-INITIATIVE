export type AcademyCategory =
  | 'Professional Development'
  | 'Leadership and Management'
  | 'Entrepreneurship and Business Development'
  | 'Digital Skills and Technology'
  | 'Career Development and Employability'
  | 'Communication and Soft Skills'
  | 'Financial Literacy'
  | 'Mental Health and Personal Wellbeing'
  | 'Mentorship and Personal Growth'
  | 'Freelancing and Remote Work'
  | 'Human Rights and Social Development'
  | 'Environmental Sustainability';

export const ACADEMY_CATEGORIES: AcademyCategory[] = [
  'Professional Development',
  'Leadership and Management',
  'Entrepreneurship and Business Development',
  'Digital Skills and Technology',
  'Career Development and Employability',
  'Communication and Soft Skills',
  'Financial Literacy',
  'Mental Health and Personal Wellbeing',
  'Mentorship and Personal Growth',
  'Freelancing and Remote Work',
  'Human Rights and Social Development',
  'Environmental Sustainability',
];

export interface AcademyLesson {
  id: string;
  title: string;
  type: 'video' | 'reading' | 'resource';
  duration: string;
  summary: string;
  content: string;
  resourceFileName?: string;
  resourceBody?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
}

export interface CourseReview {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
}

export interface AcademyInstructor {
  name: string;
  title: string;
  bio: string;
  location: string;
}

export interface AcademyCourse {
  id: string;
  title: string;
  category: AcademyCategory;
  accessType: 'free' | 'paid';
  price: number;
  originalPrice?: number;
  level: 'Beginner' | 'Intermediate' | 'All Levels';
  durationLabel: string;
  summary: string;
  objectives: string[];
  instructor: AcademyInstructor;
  lessons: AcademyLesson[];
  quiz: QuizQuestion[];
  reviews: CourseReview[];
  status?: 'approved' | 'pending' | 'needs_edits' | 'rejected';
  promoEligible?: boolean;
}

export interface CourseBundle {
  id: string;
  title: string;
  subtitle: string;
  courseIds: string[];
  bundlePrice: number;
  regularPrice: number;
  savingsLabel: string;
}

export interface InstructorSubmission {
  id: string;
  instructorName: string;
  instructorEmail: string;
  instructorTitle: string;
  instructorBio: string;
  portfolioUrl: string;
  courseTitle: string;
  category: AcademyCategory;
  accessType: 'free' | 'paid';
  price: number;
  level: 'Beginner' | 'Intermediate' | 'All Levels';
  summary: string;
  objectivesText: string;
  syllabusOutline: string;
  status: 'pending' | 'approved' | 'needs_edits' | 'rejected';
  submittedAt: string;
  reviewerNote: string;
}

export const PROMO_CODES: Record<string, { discountPercent: number; label: string }> = {
  GROW20: { discountPercent: 20, label: '20% off paid courses' },
  AFRICA15: { discountPercent: 15, label: '15% community discount' },
  ACADEMY10: { discountPercent: 10, label: '10% welcome discount' },
};

export const INITIAL_ACADEMY_COURSES: AcademyCourse[] = [
  {
    id: 'acad-workplace-ethics',
    title: 'Workplace Readiness & Professional Ethics',
    category: 'Professional Development',
    accessType: 'free',
    price: 0,
    level: 'Beginner',
    durationLabel: '2h 15m',
    summary:
      'Build dependable professional habits, workplace integrity, customer service excellence, and accountability valued by African and global employers.',
    objectives: [
      'Apply core workplace ethics and confidentiality principles daily.',
      'Deliver calm, solution-focused customer service across email and calls.',
      'Manage deadlines, handovers, and team expectations reliably.',
    ],
    instructor: {
      name: 'Grace Njeri',
      title: 'HR & Workplace Culture Advisor',
      bio: '10+ years coaching graduate cohorts and SME service teams across East Africa.',
      location: 'Nairobi, Kenya',
    },
    lessons: [
      {
        id: 'l-eth-1',
        title: 'Foundations of Professional Integrity',
        type: 'video',
        duration: '28 min',
        summary: 'Honesty, punctuality, accountability, and protecting client trust.',
        content:
          'Professional trust compounds quickly. Show up prepared, acknowledge mistakes early with a corrective plan, and keep client or employer data strictly confidential.',
      },
      {
        id: 'l-eth-2',
        title: 'Customer Service & Clear Escalation',
        type: 'reading',
        duration: '20 min',
        summary: 'Structured scripts for handling complaints professionally.',
        content:
          'Listen fully before replying, confirm the exact issue in plain language, propose a concrete next step with a realistic timeline, and follow up once resolved.',
      },
      {
        id: 'l-eth-3',
        title: 'Workplace Readiness Checklist (Download)',
        type: 'resource',
        duration: '15 min',
        summary: 'Printable checklist for your first 90 days in any role.',
        content:
          'Download this practical guide to review meeting etiquette, status updates, and professional boundaries.',
        resourceFileName: 'workplace-readiness-checklist.txt',
        resourceBody:
          'GIGWORK SITE DIGITAL ACADEMY — WORKPLACE READINESS CHECKLIST\n\n1. Arrive or join calls 3 minutes early.\n2. Confirm task scope, owner, and deadline in writing.\n3. Communicate blockers before deadlines slip.\n4. Protect client documents and passwords.\n5. Ask clarifying questions respectfully and early.',
      },
    ],
    quiz: [
      {
        id: 'q-eth-1',
        question: 'What is the best first step when a customer submits an urgent complaint?',
        options: [
          'Acknowledge the issue calmly and confirm the facts',
          'Wait a week before replying',
          'Defend your team without reading the complaint',
        ],
        correctIndex: 0,
      },
      {
        id: 'q-eth-2',
        question: 'When a deadline is at risk, when should you notify your manager or client?',
        options: [
          'After the deadline passes',
          'As soon as you identify the blocker, with a proposed plan',
          'Never mention it unless asked',
        ],
        correctIndex: 1,
      },
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Brian Kiprop',
        rating: 5,
        comment: 'Clear, practical, and directly helped me during my first remote onboarding.',
        date: 'Dec 12, 2026',
      },
    ],
    status: 'approved',
  },
  {
    id: 'acad-cv-interviews',
    title: 'CV Writing, Interviews & Career Planning',
    category: 'Career Development and Employability',
    accessType: 'free',
    price: 0,
    level: 'Beginner',
    durationLabel: '2h 40m',
    summary:
      'Create an ATS-friendly CV, prepare compelling interview stories, and map realistic 12-month career milestones.',
    objectives: [
      'Write concise achievement-driven bullet points for CVs and profiles.',
      'Structure confident interview responses using the STAR method.',
      'Build a focused 12-month job search and skill-building plan.',
    ],
    instructor: {
      name: 'David Mensah',
      title: 'Talent Acquisition Lead',
      bio: 'Has screened over 8,000 candidates for regional startups and NGOs.',
      location: 'Accra, Ghana',
    },
    lessons: [
      {
        id: 'l-cv-1',
        title: 'Formatting an Outcome-Focused CV',
        type: 'video',
        duration: '32 min',
        summary: 'Replace duty lists with measurable results recruiters scan quickly.',
        content:
          'Keep your CV clean, scannable, and under two pages. Lead each bullet with an action verb, describe what you delivered, and quantify results whenever possible.',
      },
      {
        id: 'l-cv-2',
        title: 'Answering Behavioral Questions (STAR)',
        type: 'reading',
        duration: '25 min',
        summary: 'Situation, Task, Action, Result framework with sample answers.',
        content:
          'Prepare five real stories covering problem-solving, teamwork, handling pressure, leading initiative, and learning from feedback.',
      },
      {
        id: 'l-cv-3',
        title: 'CV Template & Interview Prep Sheet',
        type: 'resource',
        duration: '15 min',
        summary: 'Downloadable outline for tailoring applications fast.',
        content: 'Use this outline to adapt your CV summary and top skills for each role.',
        resourceFileName: 'cv-and-interview-prep.txt',
        resourceBody:
          'GIGWORK SITE DIGITAL ACADEMY — CV & INTERVIEW GUIDE\n\nCV SECTIONS:\n- Contact Header & Portfolio URL\n- 2-Line Professional Summary\n- Core Skills\n- Experience (Action + Scope + Result)\n- Education & Certificates\n\nSTAR INTERVIEW METHOD:\nSituation -> Task -> Action -> Result',
      },
    ],
    quiz: [
      {
        id: 'q-cv-1',
        question: 'In the STAR interview framework, what does the "R" stand for?',
        options: ['Resume', 'Result', 'Reference'],
        correctIndex: 1,
      },
    ],
    reviews: [
      {
        id: 'rev-2',
        author: 'Mercy Wambui',
        rating: 5,
        comment: 'Rewrote my CV using the template and landed two interviews within a week.',
        date: 'Dec 18, 2026',
      },
    ],
    status: 'approved',
  },
  {
    id: 'acad-financial-literacy',
    title: 'Personal Budgeting, Saving & Money Habits',
    category: 'Financial Literacy',
    accessType: 'free',
    price: 0,
    level: 'All Levels',
    durationLabel: '1h 50m',
    summary:
      'Take control of irregular freelance or salaried income with simple budgeting, emergency savings, and foundational investment principles.',
    objectives: [
      'Separate personal living costs from business or freelance expenses.',
      'Build a realistic monthly budget and emergency buffer.',
      'Evaluate basic savings and long-term investment options safely.',
    ],
    instructor: {
      name: 'Esther Njoroge',
      title: 'Certified Accountant & SME Advisor',
      bio: 'Advises young professionals and small business owners on cash-flow discipline.',
      location: 'Nairobi, Kenya',
    },
    lessons: [
      {
        id: 'l-fin-1',
        title: 'Cash-Flow Basics for Freelancers & Staff',
        type: 'video',
        duration: '26 min',
        summary: 'Allocate income across essentials, taxes, savings, and growth.',
        content:
          'Treat every payment systematically: reserve obligations first, automate a steady savings percentage, and track recurring subscriptions monthly.',
      },
      {
        id: 'l-fin-2',
        title: 'Emergency Reserves & Avoiding Debt Traps',
        type: 'reading',
        duration: '20 min',
        summary: 'How to pace high-interest borrowing and build a 3-month cushion.',
        content:
          'Start small with weekly deposits. Even one month of core expenses reduces stress and improves career negotiating power.',
      },
    ],
    quiz: [
      {
        id: 'q-fin-1',
        question: 'Why should freelancers separate business income from personal spending?',
        options: [
          'To track profit, taxes, and true personal budget accurately',
          'To spend more on impulse purchases',
          'It is only required for billion-dollar companies',
        ],
        correctIndex: 0,
      },
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'Samuel Okafor',
        rating: 4,
        comment: 'Practical advice that actually works when income varies month to month.',
        date: 'Dec 15, 2026',
      },
    ],
    status: 'approved',
  },
  {
    id: 'acad-comm-soft-skills',
    title: 'Clear Communication, Teamwork & Negotiation',
    category: 'Communication and Soft Skills',
    accessType: 'free',
    price: 0,
    level: 'All Levels',
    durationLabel: '2h 10m',
    summary:
      'Write crisp professional messages, collaborate calmly across cultures, negotiate fair rates, and resolve workplace disagreements.',
    objectives: [
      'Write concise async updates that keep distributed teams aligned.',
      'Practice principled negotiation for scope, rates, and timelines.',
      'Use active listening to defuse conflict constructively.',
    ],
    instructor: {
      name: 'Chipo Moyo',
      title: 'Executive Communication Coach',
      bio: 'Trains cross-border digital teams across Africa, Europe, and North America.',
      location: 'Harare, Zimbabwe',
    },
    lessons: [
      {
        id: 'l-com-1',
        title: 'Async Writing for Remote Teams',
        type: 'video',
        duration: '24 min',
        summary: 'Structure emails and chat updates so decisions happen quickly.',
        content:
          'Lead with the decision or question, provide essential context in two sentences, and state the deadline clearly.',
      },
      {
        id: 'l-com-2',
        title: 'Negotiating Scope & Fair Compensation',
        type: 'reading',
        duration: '20 min',
        summary: 'Anchor discussions on value and deliverables, not urgency.',
        content:
          'When asked for extra work, offer clear trade-offs covering timeline, budget, or priority rather than absorbing hidden scope.',
      },
    ],
    quiz: [
      {
        id: 'q-com-1',
        question: 'When a client requests extra deliverables outside scope, what is best?',
        options: [
          'Say nothing and work weekends unpaid',
          'Acknowledge the request and propose a revised timeline or fee',
          'Close the project immediately',
        ],
        correctIndex: 1,
      },
    ],
    reviews: [],
    status: 'approved',
  },
  {
    id: 'acad-mental-wellbeing',
    title: 'Stress Management & Emotional Intelligence',
    category: 'Mental Health and Personal Wellbeing',
    accessType: 'free',
    price: 0,
    level: 'All Levels',
    durationLabel: '1h 45m',
    summary:
      'Prevent burnout, strengthen self-awareness, and build sustainable work routines for demanding digital careers.',
    objectives: [
      'Recognize early signs of burnout and cognitive fatigue.',
      'Apply daily boundaries for focus, rest, and digital disconnection.',
      'Respond empathetically under pressure using emotional intelligence.',
    ],
    instructor: {
      name: 'Dr. Amina Bello',
      title: 'Workplace Wellbeing Psychologist',
      bio: 'Supports founders, students, and healthcare professionals on resilience.',
      location: 'Abuja, Nigeria',
    },
    lessons: [
      {
        id: 'l-mh-1',
        title: 'Sustainable Pace & Burnout Prevention',
        type: 'video',
        duration: '22 min',
        summary: 'Build realistic energy cycles around deep work and rest.',
        content:
          'Consistent pacing outperforms emergency sprints. Schedule real shutdown times, short physical breaks, and protected sleep windows.',
      },
      {
        id: 'l-mh-2',
        title: 'Emotional Intelligence at Work',
        type: 'reading',
        duration: '18 min',
        summary: 'Pause, name the emotion, and choose a constructive response.',
        content:
          'High emotional intelligence combines self-regulation with genuine curiosity about colleagues’ perspectives.',
      },
    ],
    quiz: [
      {
        id: 'q-mh-1',
        question: 'Which habit best protects against long-term digital burnout?',
        options: [
          'Skipping sleep to answer every late-night message',
          'Setting clear work hours, breaks, and recovery routines',
          'Taking on twice the workload without planning',
        ],
        correctIndex: 1,
      },
    ],
    reviews: [],
    status: 'approved',
  },
  {
    id: 'acad-human-rights',
    title: 'Human Rights, Safeguarding & Social Impact',
    category: 'Human Rights and Social Development',
    accessType: 'free',
    price: 0,
    level: 'Beginner',
    durationLabel: '2h 00m',
    summary:
      'Understand core human rights principles, ethical safeguarding, inclusion, and responsible community development practice.',
    objectives: [
      'Explain key safeguarding obligations in workplaces and communities.',
      'Recognize bias and promote safe, inclusive participation.',
      'Apply ethical reporting channels when concerns arise.',
    ],
    instructor: {
      name: 'Miriam Nabirye',
      title: 'Social Development Specialist',
      bio: 'Advises youth programs, universities, and NGOs on safeguarding compliance.',
      location: 'Kampala, Uganda',
    },
    lessons: [
      {
        id: 'l-hr-1',
        title: 'Safeguarding Principles in Practice',
        type: 'video',
        duration: '25 min',
        summary: 'Prevention, safe reporting, and dignity-centered response.',
        content:
          'Safeguarding is everyone’s responsibility. Maintain clear conduct codes, never bypass reporting policies, and prioritize the safety and confidentiality of affected individuals.',
      },
      {
        id: 'l-hr-2',
        title: 'Inclusive Community Programs',
        type: 'reading',
        duration: '18 min',
        summary: 'Design projects that respect local voice, access, and equity.',
        content:
          'Involve community members early in planning, ensure accessible communication, and measure real outcomes beyond attendance numbers.',
      },
    ],
    quiz: [
      {
        id: 'q-hr-1',
        question: 'What should you do when you witness a safeguarding concern?',
        options: [
          'Ignore it to avoid awkwardness',
          'Report it promptly through the designated confidential channel',
          'Post details on social media',
        ],
        correctIndex: 1,
      },
    ],
    reviews: [],
    status: 'approved',
  },
  {
    id: 'acad-digital-ai-marketing',
    title: 'Digital Marketing, AI Tools & Online Work',
    category: 'Digital Skills and Technology',
    accessType: 'paid',
    price: 12,
    originalPrice: 18,
    level: 'Intermediate',
    durationLabel: '5h 30m',
    summary:
      'Master practical digital marketing, modern AI productivity workflows, analytics, and online tools businesses hire for immediately.',
    objectives: [
      'Plan content calendars and performance campaigns for SMEs.',
      'Use practical AI tools responsibly to speed up research, drafts, and ops.',
      'Measure campaign ROI with clear weekly reporting.',
    ],
    instructor: {
      name: 'Kofi Boateng',
      title: 'Digital Growth Strategist',
      bio: 'Scaled inbound growth for 30+ African fintech and e-commerce ventures.',
      location: 'Accra, Ghana',
    },
    lessons: [
      {
        id: 'l-dig-1',
        title: 'Building a Repeatable Marketing Funnel',
        type: 'video',
        duration: '40 min',
        summary: 'Awareness, lead capture, follow-up, and conversion metrics.',
        content:
          'Focus on a single clear audience problem, create helpful proof-driven content, and direct visitors to one measurable conversion action.',
      },
      {
        id: 'l-dig-2',
        title: 'AI Productivity Workflows for Client Delivery',
        type: 'video',
        duration: '35 min',
        summary: 'Prompting, verification, client privacy, and human quality control.',
        content:
          'Always verify outputs, remove confidential client data from public tools, and treat AI as an accelerator rather than a replacement for judgment.',
      },
      {
        id: 'l-dig-3',
        title: 'Campaign Reporting Pack (Download)',
        type: 'resource',
        duration: '20 min',
        summary: 'Ready-to-use monthly client reporting outline.',
        content: 'Share concise outcomes, traffic trends, cost per lead, and next-month actions.',
        resourceFileName: 'digital-marketing-reporting-pack.txt',
        resourceBody:
          'GIGWORK SITE DIGITAL ACADEMY — CLIENT REPORTING OUTLINE\n\n- Executive Summary (3 bullets)\n- Reach & Traffic Growth\n- Qualified Leads & Conversion Rate\n- Budget vs. Return\n- Next Month Experiments',
      },
    ],
    quiz: [
      {
        id: 'q-dig-1',
        question: 'What is mandatory before sending AI-assisted work to a paying client?',
        options: [
          'Human review for accuracy, tone, and privacy compliance',
          'Publishing it untouched immediately',
          'Deleting the source brief',
        ],
        correctIndex: 0,
      },
    ],
    reviews: [
      {
        id: 'rev-4',
        author: 'Zainab Musa',
        rating: 5,
        comment: 'The reporting template alone helped me win my first monthly retainer client.',
        date: 'Dec 21, 2026',
      },
    ],
    status: 'approved',
    promoEligible: true,
  },
  {
    id: 'acad-freelancing-pro',
    title: 'Freelancing Mastery: Client Acquisition to Retainers',
    category: 'Freelancing and Remote Work',
    accessType: 'paid',
    price: 15,
    originalPrice: 22,
    level: 'Intermediate',
    durationLabel: '4h 45m',
    summary:
      'Turn your digital skills into predictable income: portfolio positioning, proposal writing, pricing packages, and international client management.',
    objectives: [
      'Design clear fixed-scope packages and monthly retainers.',
      'Write concise proposals that win trust without underpricing.',
      'Deliver smooth client onboarding, revisions, and timely payouts.',
    ],
    instructor: {
      name: 'Amina Osei',
      title: 'Independent Brand Director',
      bio: 'Has served 60+ startups globally and mentored 300+ African freelancers.',
      location: 'Accra, Ghana',
    },
    lessons: [
      {
        id: 'l-frl-1',
        title: 'Packaging Your Skills Into Clear Offers',
        type: 'video',
        duration: '36 min',
        summary: 'Move away from vague hourly quotes to clear client outcomes.',
        content:
          'Clients buy clarity. Define exact deliverables, revision limits, timeline, and investment upfront.',
      },
      {
        id: 'l-frl-2',
        title: 'Proposal & Retainer Playbook (Download)',
        type: 'resource',
        duration: '25 min',
        summary: 'Editable proposal structure and discovery call questions.',
        content: 'Copy and tailor this structure for every new GIGWORK SITE client inquiry.',
        resourceFileName: 'freelance-proposal-playbook.txt',
        resourceBody:
          'GIGWORK SITE DIGITAL ACADEMY — PROPOSAL STRUCTURE\n\n1. Client Goal & Problem Summary\n2. Recommended Scope & Deliverables\n3. Timeline & Milestones\n4. Investment & Payment Terms\n5. Next Step / Start Date',
      },
    ],
    quiz: [
      {
        id: 'q-frl-1',
        question: 'Why do fixed-scope service packages convert clients faster?',
        options: [
          'They hide what the client receives',
          'They give clear deliverables, timeline, and price certainty upfront',
          'They remove all deadlines',
        ],
        correctIndex: 1,
      },
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'Chidi Okonkwo',
        rating: 5,
        comment: 'Practical, grounded, and worth every dollar for serious freelancers.',
        date: 'Dec 23, 2026',
      },
    ],
    status: 'approved',
    promoEligible: true,
  },
  {
    id: 'acad-leadership-pm',
    title: 'Leadership, Team Management & Project Delivery',
    category: 'Leadership and Management',
    accessType: 'paid',
    price: 18,
    originalPrice: 25,
    level: 'Intermediate',
    durationLabel: '6h 00m',
    summary:
      'Lead distributed teams with confidence, run structured sprints, manage risks, and deliver complex projects on time and budget.',
    objectives: [
      'Delegate ownership clearly without micromanaging.',
      'Build practical project timelines, milestones, and risk logs.',
      'Run productive weekly team check-ins and retrospectives.',
    ],
    instructor: {
      name: 'Peter Mwangi',
      title: 'Operations & Program Director',
      bio: 'Led cross-functional engineering and logistics teams across 6 countries.',
      location: 'Nairobi, Kenya',
    },
    lessons: [
      {
        id: 'l-ld-1',
        title: 'Goal Setting & Delegating Ownership',
        type: 'video',
        duration: '38 min',
        summary: 'Clarity on outcomes, constraints, and decision authority.',
        content:
          'Strong leaders define what success looks like, remove operational blockers, and give teammates space to solve problems.',
      },
      {
        id: 'l-ld-2',
        title: 'Project Risk Log & Weekly Status Rhythm',
        type: 'reading',
        duration: '22 min',
        summary: 'Catch slippage early with concise RAG tracking.',
        content:
          'Track owner, target date, dependencies, and mitigation steps on one shared page reviewed every Monday.',
      },
    ],
    quiz: [
      {
        id: 'q-ld-1',
        question: 'What distinguishes effective delegation from simply offloading tasks?',
        options: [
          'Defining expected outcomes, context, and support clearly',
          'Giving zero information until completion',
          'Checking in every ten minutes',
        ],
        correctIndex: 0,
      },
    ],
    reviews: [],
    status: 'approved',
    promoEligible: true,
  },
  {
    id: 'acad-entrepreneurship-biz',
    title: 'Entrepreneurship, Business Planning & Financial Ops',
    category: 'Entrepreneurship and Business Development',
    accessType: 'paid',
    price: 20,
    originalPrice: 28,
    level: 'All Levels',
    durationLabel: '6h 15m',
    summary:
      'Validate ideas quickly, draft lean investor-ready business plans, price sustainably, and manage early-stage cash flow.',
    objectives: [
      'Validate customer demand before heavy upfront spending.',
      'Build a concise 1-page business plan and unit-economics model.',
      'Prepare clean financial summaries for partners and funders.',
    ],
    instructor: {
      name: 'Wanjiru Kamau',
      title: 'Venture Builder & Startup Mentor',
      bio: 'Coached 90+ founders across agri-tech, fintech, and service enterprises.',
      location: 'Kigali, Rwanda',
    },
    lessons: [
      {
        id: 'l-ent-1',
        title: 'Customer Discovery & Offer Validation',
        type: 'video',
        duration: '40 min',
        summary: 'Interview prospects to confirm willingness to pay.',
        content:
          'Replace assumptions with structured conversations focused on past behavior, real costs, and urgent bottlenecks.',
      },
      {
        id: 'l-ent-2',
        title: 'Pricing, Margins & Cash-Flow Discipline',
        type: 'reading',
        duration: '28 min',
        summary: 'Protect contribution margin as customer volume scales.',
        content:
          'Price to cover direct delivery cost, overhead, taxes, and sustainable reinvestment—not solely competitor guesswork.',
      },
    ],
    quiz: [
      {
        id: 'q-ent-1',
        question: 'What is the strongest early signal of real business demand?',
        options: [
          'Compliments from friends',
          'Customers paying or committing deposits for the solution',
          'Spending six months designing a logo first',
        ],
        correctIndex: 1,
      },
    ],
    reviews: [],
    status: 'approved',
    promoEligible: true,
  },
  {
    id: 'acad-mentorship-growth',
    title: 'Mentorship, Goal Setting & Personal Growth Strategy',
    category: 'Mentorship and Personal Growth',
    accessType: 'paid',
    price: 9,
    originalPrice: 14,
    level: 'All Levels',
    durationLabel: '3h 10m',
    summary:
      'Design intentional annual goals, build lasting accountability habits, and approach mentors effectively to accelerate growth.',
    objectives: [
      'Turn broad ambitions into quarterly measurable milestones.',
      'Reach out to mentors with clear, respectful requests.',
      'Maintain momentum through weekly reflection reviews.',
    ],
    instructor: {
      name: 'Dr. Tunde Balogun',
      title: 'Leadership & Career Mentor',
      bio: 'Director of mentorship initiatives supporting 1,200+ young leaders annually.',
      location: 'Lagos, Nigeria',
    },
    lessons: [
      {
        id: 'l-mnt-1',
        title: 'How to Build Meaningful Mentorship Ties',
        type: 'video',
        duration: '30 min',
        summary: 'Prepare thoughtfully, respect time, and follow through.',
        content:
          'Great mentees come with specific questions, act on feedback promptly, and share progress updates.',
      },
      {
        id: 'l-mnt-2',
        title: 'Quarterly Personal Growth Planner',
        type: 'resource',
        duration: '20 min',
        summary: 'Downloadable goal-tracking worksheet.',
        content: 'Review two core priorities every 90 days to stay focused.',
        resourceFileName: 'personal-growth-planner.txt',
        resourceBody:
          'GIGWORK SITE DIGITAL ACADEMY — 90-DAY GROWTH PLAN\n\n- Priority Skill to Build\n- Weekly Action Block\n- Accountability Partner / Mentor\n- Measurable Milestone',
      },
    ],
    quiz: [
      {
        id: 'q-mnt-1',
        question: 'How do you make the best use of a mentor’s time?',
        options: [
          'Arrive with specific questions and report back on previous advice',
          'Ask broad vague questions without preparation',
          'Cancel repeatedly without notice',
        ],
        correctIndex: 0,
      },
    ],
    reviews: [],
    status: 'approved',
    promoEligible: true,
  },
  {
    id: 'acad-env-sustainability',
    title: 'Climate Action, Biodiversity & Sustainable Practice',
    category: 'Environmental Sustainability',
    accessType: 'paid',
    price: 10,
    originalPrice: 15,
    level: 'All Levels',
    durationLabel: '3h 30m',
    summary:
      'Equip yourself for green economy roles with practical climate literacy, biodiversity stewardship, and sustainable business operations.',
    objectives: [
      'Explain key climate risks and adaptation priorities across Africa.',
      'Identify practical waste, energy, and resource reductions for SMEs.',
      'Communicate environmental impact accurately without greenwashing.',
    ],
    instructor: {
      name: 'Nadia Benali',
      title: 'Environmental Sustainability Consultant',
      bio: 'Advises businesses and campuses on circular operations and green skills.',
      location: 'Casablanca, Morocco',
    },
    lessons: [
      {
        id: 'l-env-1',
        title: 'Green Skills & Practical Climate Awareness',
        type: 'video',
        duration: '34 min',
        summary: 'Why sustainability literacy creates new global job pathways.',
        content:
          'Every sector—agriculture, logistics, tech, and construction—now values professionals who measure and reduce environmental impact.',
      },
      {
        id: 'l-env-2',
        title: 'Biodiversity & Circular Operations',
        type: 'reading',
        duration: '22 min',
        summary: 'Practical conservation steps businesses can adopt immediately.',
        content:
          'Prioritize repair, responsible sourcing, energy efficiency, and local habitat stewardship over symbolic gestures.',
      },
    ],
    quiz: [
      {
        id: 'q-env-1',
        question: 'What is the most credible approach to reporting sustainability efforts?',
        options: [
          'Transparent, measurable actions backed by real data',
          'Vague slogans with no evidence',
          'Ignoring energy and waste metrics',
        ],
        correctIndex: 0,
      },
    ],
    reviews: [],
    status: 'approved',
    promoEligible: true,
  },
];

export const COURSE_BUNDLES: CourseBundle[] = [
  {
    id: 'bundle-career-freelance',
    title: 'Digital Work & Freelance Launch Bundle',
    subtitle: 'Combine AI digital marketing with end-to-end freelancing mastery.',
    courseIds: ['acad-digital-ai-marketing', 'acad-freelancing-pro'],
    bundlePrice: 21,
    regularPrice: 27,
    savingsLabel: 'Save $6 (22% off)',
  },
  {
    id: 'bundle-founder-leader',
    title: 'Founder & Leadership Accelerator',
    subtitle: 'Lead teams effectively and build resilient, financially sound ventures.',
    courseIds: ['acad-leadership-pm', 'acad-entrepreneurship-biz'],
    bundlePrice: 30,
    regularPrice: 38,
    savingsLabel: 'Save $8 (21% off)',
  },
  {
    id: 'bundle-growth-impact',
    title: 'Purpose, Growth & Green Skills Pack',
    subtitle: 'Pair personal mentorship strategy with climate and sustainability literacy.',
    courseIds: ['acad-mentorship-growth', 'acad-env-sustainability'],
    bundlePrice: 15,
    regularPrice: 19,
    savingsLabel: 'Save $4 (21% off)',
  },
];

export const INITIAL_INSTRUCTOR_SUBMISSIONS: InstructorSubmission[] = [
  {
    id: 'sub-acad-1',
    instructorName: 'Lydia Ochieng',
    instructorEmail: 'lydia.o@example.org',
    instructorTitle: 'Agribusiness & SME Trainer',
    instructorBio: 'Has trained 400+ youth entrepreneurs in supply-chain digitization.',
    portfolioUrl: 'https://lydia-training.example',
    courseTitle: 'Digital Supply Chains for Small Agribusinesses',
    category: 'Entrepreneurship and Business Development',
    accessType: 'paid',
    price: 14,
    level: 'Intermediate',
    summary:
      'Step-by-step guide to using mobile inventory, digital invoicing, and buyer networks for agricultural SMEs.',
    objectivesText: 'Digitize stock logs, reduce post-harvest losses, and access wider buyer markets.',
    syllabusOutline: 'Module 1: Inventory Basics · Module 2: Digital Sales · Module 3: Buyer Finance',
    status: 'pending',
    submittedAt: 'Dec 25, 2026',
    reviewerNote: '',
  },
];
