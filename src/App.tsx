import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Globe, Mail } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { ResilientImage } from './components/ResilientImage';
import { MarketplaceExplorer } from './components/MarketplaceExplorer';
import { PathwayEstimator } from './components/PathwayEstimator';
import { ConsultancySection } from './components/ConsultancySection';
import { MembershipSection } from './components/MembershipSection';
import {
  MembershipSignupModal,
  type MembershipRegistration,
} from './components/MembershipSignupModal';
import { ProjectPlansModal } from './components/ProjectPlansModal';
import { OnboardingSection, type PartnerSubmission } from './components/OnboardingSection';
import { DetailModal } from './components/DetailModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { AdminControlCentre } from './components/admin/AdminControlCentre';
import { DigitalAcademySection } from './components/academy/DigitalAcademySection';
import { CoursePlayerModal } from './components/academy/CoursePlayerModal';
import { InstructorSubmissionModal } from './components/academy/InstructorSubmissionModal';
import { CurrencySwitcher } from './components/CurrencySwitcher';
import { GoogleDriveVaultSection } from './components/GoogleDriveVaultSection';
import {
  BOOKING_URL,
  CUSTOMER_SEGMENTS,
  ECOSYSTEM_COMPARISON,
  MARKETPLACE_PILLARS,
  MEDIA_ASSETS,
  ROLE_OPTIONS,
  type ListingCategory,
  type MarketplaceListing,
} from './data/marketplaceData';
import {
  PROJECT_POSTING_PLANS,
  type MembershipTier,
  type ProjectPlanId,
} from './data/membershipData';
import {
  DEFAULT_WEBSITE_CONFIG,
  INITIAL_ADMIN_USERS,
  INITIAL_AFFILIATES,
  INITIAL_DISPUTES,
  INITIAL_EMPLOYERS,
  INITIAL_FREELANCERS,
  INITIAL_INSTITUTIONAL_APPS,
  INITIAL_JOB_MODERATION,
  INITIAL_PAYMENTS,
  INITIAL_SERVICE_MODERATION,
  INITIAL_WITHDRAWALS,
  type AdminUserRecord,
  type AffiliateCommissionRecord,
  type DisputeRecord,
  type EmployerRecord,
  type FreelancerVerificationRecord,
  type InstitutionalApplication,
  type ListingModerationRecord,
  type PaymentRecord,
  type WebsiteConfig,
  type WithdrawalRecord,
} from './data/adminData';
import {
  INITIAL_ACADEMY_COURSES,
  INITIAL_INSTRUCTOR_SUBMISSIONS,
  type AcademyCourse,
  type CourseReview,
  type InstructorSubmission,
} from './data/academyData';

const STORAGE_KEYS = {
  saved: 'gigwork_saved_listings_v1',
  applied: 'gigwork_applied_listings_v1',
  submission: 'gigwork_latest_submission_v1',
  registrations: 'gigwork_membership_regs_v1',
  wallet: 'gigwork_wallet_balance_v1',
  activePlan: 'gigwork_active_project_plan_v1',
  quotaUsed: 'gigwork_project_quota_used_v1',
  customListings: 'gigwork_custom_listings_v1',
  adminUsers: 'gigwork_admin_users_v1',
  adminEmployers: 'gigwork_admin_employers_v1',
  adminFreelancers: 'gigwork_admin_freelancers_v1',
  adminJobs: 'gigwork_admin_jobs_v1',
  adminServices: 'gigwork_admin_services_v1',
  adminPayments: 'gigwork_admin_payments_v1',
  adminAffiliates: 'gigwork_admin_affiliates_v1',
  adminWithdrawals: 'gigwork_admin_withdrawals_v1',
  adminInstitutions: 'gigwork_admin_institutions_v1',
  adminDisputes: 'gigwork_admin_disputes_v1',
  websiteConfig: 'gigwork_website_config_v1',
  academyCourses: 'gigwork_academy_courses_v1',
  academyEnrolled: 'gigwork_academy_enrolled_v1',
  academyCompletedLessons: 'gigwork_academy_completed_lessons_v1',
  academyQuizPassed: 'gigwork_academy_quiz_passed_v1',
  academyReviews: 'gigwork_academy_reviews_v1',
  academyLearnerName: 'gigwork_academy_learner_name_v1',
  instructorSubmissions: 'gigwork_academy_instructor_subs_v1',
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState<'all' | ListingCategory>('all');
  const [savedIds, setSavedIds] = useState<string[]>(() => readJson<string[]>(STORAGE_KEYS.saved, []));
  const [appliedIds, setAppliedIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.applied, [])
  );
  const [selectedListing, setSelectedListing] = useState<MarketplaceListing | null>(null);
  const [selectedRole, setSelectedRole] = useState<string>(ROLE_OPTIONS[0]);
  const [latestSubmission, setLatestSubmission] = useState<PartnerSubmission | null>(() =>
    readJson<PartnerSubmission | null>(STORAGE_KEYS.submission, null)
  );
  const [registrations, setRegistrations] = useState<Record<string, MembershipRegistration>>(() =>
    readJson<Record<string, MembershipRegistration>>(STORAGE_KEYS.registrations, {})
  );
  const [activeTierModal, setActiveTierModal] = useState<{
    tier: MembershipTier;
    mode: 'subscribe' | 'free';
  } | null>(null);
  const [walletBalance, setWalletBalance] = useState<number>(() =>
    readJson<number>(STORAGE_KEYS.wallet, 10)
  );
  const [activeProjectPlanId, setActiveProjectPlanId] = useState<ProjectPlanId | null>(() =>
    readJson<ProjectPlanId | null>(STORAGE_KEYS.activePlan, null)
  );
  const [quotaUsed, setQuotaUsed] = useState<number>(() =>
    readJson<number>(STORAGE_KEYS.quotaUsed, 0)
  );
  const [customListings, setCustomListings] = useState<MarketplaceListing[]>(() =>
    readJson<MarketplaceListing[]>(STORAGE_KEYS.customListings, [])
  );
  const [plansModalOpen, setPlansModalOpen] = useState(false);
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash === '#admin' : false
  );

  // Administrator Control Centre persisted state
  const [adminUsers, setAdminUsers] = useState<AdminUserRecord[]>(() =>
    readJson<AdminUserRecord[]>(STORAGE_KEYS.adminUsers, INITIAL_ADMIN_USERS)
  );
  const [employers, setEmployers] = useState<EmployerRecord[]>(() =>
    readJson<EmployerRecord[]>(STORAGE_KEYS.adminEmployers, INITIAL_EMPLOYERS)
  );
  const [freelancers, setFreelancers] = useState<FreelancerVerificationRecord[]>(() =>
    readJson<FreelancerVerificationRecord[]>(STORAGE_KEYS.adminFreelancers, INITIAL_FREELANCERS)
  );
  const [adminJobs, setAdminJobs] = useState<ListingModerationRecord[]>(() =>
    readJson<ListingModerationRecord[]>(STORAGE_KEYS.adminJobs, INITIAL_JOB_MODERATION)
  );
  const [adminServices, setAdminServices] = useState<ListingModerationRecord[]>(() =>
    readJson<ListingModerationRecord[]>(STORAGE_KEYS.adminServices, INITIAL_SERVICE_MODERATION)
  );
  const [payments, setPayments] = useState<PaymentRecord[]>(() =>
    readJson<PaymentRecord[]>(STORAGE_KEYS.adminPayments, INITIAL_PAYMENTS)
  );
  const [affiliates, setAffiliates] = useState<AffiliateCommissionRecord[]>(() =>
    readJson<AffiliateCommissionRecord[]>(STORAGE_KEYS.adminAffiliates, INITIAL_AFFILIATES)
  );
  const [withdrawals, setWithdrawals] = useState<WithdrawalRecord[]>(() =>
    readJson<WithdrawalRecord[]>(STORAGE_KEYS.adminWithdrawals, INITIAL_WITHDRAWALS)
  );
  const [institutionalApps, setInstitutionalApps] = useState<InstitutionalApplication[]>(() =>
    readJson<InstitutionalApplication[]>(
      STORAGE_KEYS.adminInstitutions,
      INITIAL_INSTITUTIONAL_APPS
    )
  );
  const [disputes, setDisputes] = useState<DisputeRecord[]>(() =>
    readJson<DisputeRecord[]>(STORAGE_KEYS.adminDisputes, INITIAL_DISPUTES)
  );
  const [websiteConfig, setWebsiteConfig] = useState<WebsiteConfig>(() => ({
    ...DEFAULT_WEBSITE_CONFIG,
    ...readJson<Partial<WebsiteConfig>>(STORAGE_KEYS.websiteConfig, {}),
  }));

  // Digital Academy persisted state
  const [academyCourses, setAcademyCourses] = useState<AcademyCourse[]>(() =>
    readJson<AcademyCourse[]>(STORAGE_KEYS.academyCourses, INITIAL_ACADEMY_COURSES)
  );
  const [academyEnrolledIds, setAcademyEnrolledIds] = useState<string[]>(() =>
    readJson<string[]>(STORAGE_KEYS.academyEnrolled, [])
  );
  const [academyCompletedLessons, setAcademyCompletedLessons] = useState<Record<string, string[]>>(
    () => readJson<Record<string, string[]>>(STORAGE_KEYS.academyCompletedLessons, {})
  );
  const [academyQuizPassed, setAcademyQuizPassed] = useState<Record<string, boolean>>(() =>
    readJson<Record<string, boolean>>(STORAGE_KEYS.academyQuizPassed, {})
  );
  const [academyReviews, setAcademyReviews] = useState<Record<string, CourseReview[]>>(() =>
    readJson<Record<string, CourseReview[]>>(STORAGE_KEYS.academyReviews, {})
  );
  const [academyLearnerName, setAcademyLearnerName] = useState<string>(() =>
    readJson<string>(STORAGE_KEYS.academyLearnerName, '')
  );
  const [instructorSubmissions, setInstructorSubmissions] = useState<InstructorSubmission[]>(() =>
    readJson<InstructorSubmission[]>(
      STORAGE_KEYS.instructorSubmissions,
      INITIAL_INSTRUCTOR_SUBMISSIONS
    )
  );
  const [activeCourseId, setActiveCourseId] = useState<string | null>(null);
  const [instructorModalOpen, setInstructorModalOpen] = useState(false);

  useEffect(() => {
    const syncHash = () => setAdminOpen(window.location.hash === '#admin');
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.saved, JSON.stringify(savedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [savedIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.applied, JSON.stringify(appliedIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [appliedIds]);

  useEffect(() => {
    if (!latestSubmission) return;
    try {
      window.localStorage.setItem(STORAGE_KEYS.submission, JSON.stringify(latestSubmission));
    } catch {
      // Ignore storage quota errors
    }
  }, [latestSubmission]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(registrations));
    } catch {
      // Ignore storage quota errors
    }
  }, [registrations]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wallet, JSON.stringify(walletBalance));
    } catch {
      // Ignore storage quota errors
    }
  }, [walletBalance]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.activePlan, JSON.stringify(activeProjectPlanId));
    } catch {
      // Ignore storage quota errors
    }
  }, [activeProjectPlanId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.quotaUsed, JSON.stringify(quotaUsed));
    } catch {
      // Ignore storage quota errors
    }
  }, [quotaUsed]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.customListings, JSON.stringify(customListings));
    } catch {
      // Ignore storage quota errors
    }
  }, [customListings]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.adminUsers, JSON.stringify(adminUsers));
      window.localStorage.setItem(STORAGE_KEYS.adminEmployers, JSON.stringify(employers));
      window.localStorage.setItem(STORAGE_KEYS.adminFreelancers, JSON.stringify(freelancers));
      window.localStorage.setItem(STORAGE_KEYS.adminJobs, JSON.stringify(adminJobs));
      window.localStorage.setItem(STORAGE_KEYS.adminServices, JSON.stringify(adminServices));
      window.localStorage.setItem(STORAGE_KEYS.adminPayments, JSON.stringify(payments));
      window.localStorage.setItem(STORAGE_KEYS.adminAffiliates, JSON.stringify(affiliates));
      window.localStorage.setItem(STORAGE_KEYS.adminWithdrawals, JSON.stringify(withdrawals));
      window.localStorage.setItem(
        STORAGE_KEYS.adminInstitutions,
        JSON.stringify(institutionalApps)
      );
      window.localStorage.setItem(STORAGE_KEYS.adminDisputes, JSON.stringify(disputes));
      window.localStorage.setItem(STORAGE_KEYS.websiteConfig, JSON.stringify(websiteConfig));
      window.localStorage.setItem(STORAGE_KEYS.academyCourses, JSON.stringify(academyCourses));
      window.localStorage.setItem(STORAGE_KEYS.academyEnrolled, JSON.stringify(academyEnrolledIds));
      window.localStorage.setItem(
        STORAGE_KEYS.academyCompletedLessons,
        JSON.stringify(academyCompletedLessons)
      );
      window.localStorage.setItem(STORAGE_KEYS.academyQuizPassed, JSON.stringify(academyQuizPassed));
      window.localStorage.setItem(STORAGE_KEYS.academyReviews, JSON.stringify(academyReviews));
      window.localStorage.setItem(
        STORAGE_KEYS.academyLearnerName,
        JSON.stringify(academyLearnerName)
      );
      window.localStorage.setItem(
        STORAGE_KEYS.instructorSubmissions,
        JSON.stringify(instructorSubmissions)
      );
    } catch {
      // Ignore storage quota errors
    }
  }, [
    adminUsers,
    employers,
    freelancers,
    adminJobs,
    adminServices,
    payments,
    affiliates,
    withdrawals,
    institutionalApps,
    disputes,
    websiteConfig,
    academyCourses,
    academyEnrolledIds,
    academyCompletedLessons,
    academyQuizPassed,
    academyReviews,
    academyLearnerName,
    instructorSubmissions,
  ]);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleExploreCategory = (category: ListingCategory) => {
    setActiveCategory(category);
    scrollToSection('marketplace');
  };

  const handleToggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleSubmitListingAction = (listing: MarketplaceListing) => {
    setAppliedIds((prev) => (prev.includes(listing.id) ? prev : [...prev, listing.id]));
  };

  const handleJoinRole = (roleLabel: string) => {
    setSelectedRole(roleLabel);
    scrollToSection('partner');
  };

  const handleMembershipComplete = (registration: MembershipRegistration) => {
    setRegistrations((prev) => ({ ...prev, [registration.tierId]: registration }));
  };

  const handleTopUpWallet = (amount: number) => {
    setWalletBalance((prev) => Number((prev + amount).toFixed(2)));
  };

  const handleSubscribeProjectPlan = (planId: ProjectPlanId) => {
    const plan = PROJECT_POSTING_PLANS.find((p) => p.id === planId);
    if (!plan) return { ok: false, message: 'Selected plan was not found.' };

    if (activeProjectPlanId === planId) {
      return {
        ok: true,
        message: `${plan.name} is already active (${Math.max(0, plan.monthlyQuota - quotaUsed)} of ${plan.monthlyQuota} posts remaining).`,
      };
    }

    if (walletBalance < plan.monthlyPrice) {
      return {
        ok: false,
        message: `Insufficient GIGWORK Wallet balance ($${walletBalance.toFixed(2)}). Add funds below to activate ${plan.name} (${plan.priceLabel}).`,
      };
    }

    setWalletBalance((prev) => Number((prev - plan.monthlyPrice).toFixed(2)));
    setActiveProjectPlanId(planId);
    setQuotaUsed(0);
    return {
      ok: true,
      message: `Charged $${plan.monthlyPrice.toFixed(2)} from your GIGWORK Wallet. ${plan.name} is now active with ${plan.monthlyQuota} monthly post${plan.monthlyQuota === 1 ? '' : 's'}.`,
    };
  };

  const handlePublishProject = (listing: MarketplaceListing) => {
    const plan = PROJECT_POSTING_PLANS.find((p) => p.id === activeProjectPlanId);
    if (!plan) {
      return {
        ok: false,
        message: 'Activate Starter ($1/month), Pro ($3/month), or Elite ($5/month) first.',
      };
    }
    if (quotaUsed >= plan.monthlyQuota) {
      return {
        ok: false,
        message: `Your ${plan.name} quota (${plan.monthlyQuota} posts) is fully used. Upgrade your plan to post more.`,
      };
    }

    setCustomListings((prev) => [listing, ...prev]);
    setQuotaUsed((prev) => prev + 1);
    return {
      ok: true,
      message: `Published "${listing.title}" to the marketplace. ${plan.monthlyQuota - (quotaUsed + 1)} of ${plan.monthlyQuota} posts remaining.`,
    };
  };

  const activePlanObj = PROJECT_POSTING_PLANS.find((p) => p.id === activeProjectPlanId) ?? null;
  const activePlanSummary = activePlanObj
    ? `${activePlanObj.name} · ${Math.max(0, activePlanObj.monthlyQuota - quotaUsed)} of ${activePlanObj.monthlyQuota} posts left · Wallet $${walletBalance.toFixed(2)}`
    : `Starter $1/mo · Pro $3/mo · Elite $5/mo · Wallet $${walletBalance.toFixed(2)}`;

  const segmentToRoleMap: Record<string, string> = {
    'job-seekers': ROLE_OPTIONS[0],
    professionals: ROLE_OPTIONS[1],
    employers: ROLE_OPTIONS[2],
    students: ROLE_OPTIONS[3],
    trainers: ROLE_OPTIONS[4],
    institutions: ROLE_OPTIONS[5],
  };

  const openAdmin = () => {
    window.location.hash = 'admin';
    setAdminOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const exitAdmin = () => {
    if (window.location.hash === '#admin') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setAdminOpen(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const nowStamp = () =>
    new Date().toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

  const handleMembershipCompleteSync = (registration: MembershipRegistration) => {
    handleMembershipComplete(registration);
    setAdminUsers((prev) => [
      {
        id: `usr-reg-${Date.now()}`,
        name: registration.fullName,
        email: registration.email,
        role: registration.tierName,
        country: registration.details.country || 'Global',
        tier: registration.tierName,
        status: registration.status === 'active' ? 'active' : 'restricted',
        joinedAt: registration.registeredAt,
      },
      ...prev,
    ]);
  };

  const handleActivateRegistration = (tierId: string) => {
    setRegistrations((prev) => {
      const target = prev[tierId];
      if (!target) return prev;
      return {
        ...prev,
        [tierId]: {
          ...target,
          status: 'active',
          paymentPartner: 'Activated by Administrator',
        },
      };
    });
  };

  const handlePublishProjectWithAdmin = (listing: MarketplaceListing) => {
    const res = handlePublishProject(listing);
    if (res.ok) {
      const record: ListingModerationRecord = {
        id: listing.id,
        type: listing.category === 'services' ? 'service' : 'job',
        title: listing.title,
        owner: listing.organization,
        location: listing.location,
        rateLabel: listing.rateLabel,
        status: 'pending',
        submittedAt: 'Just now',
        reviewerNote: 'Published from Plans dialog — awaiting review.',
      };
      if (listing.category === 'services') {
        setAdminServices((prev) => [record, ...prev]);
      } else {
        setAdminJobs((prev) => [record, ...prev]);
      }
    }
    return res;
  };

  const handleInstitutionalDecision = (
    id: string,
    status: InstitutionalApplication['status'],
    note: string
  ) => {
    const labelMap: Record<InstitutionalApplication['status'], string> = {
      pending: 'Marked Pending Review',
      needs_info: 'Returned for Additional Information',
      approved: 'Approved',
      rejected: 'Rejected',
    };
    setInstitutionalApps((prev) =>
      prev.map((app) =>
        app.id === id
          ? {
              ...app,
              status,
              history: [
                {
                  id: `h-${Date.now()}`,
                  action: labelMap[status],
                  actor: 'Admin Review Desk',
                  note,
                  timestamp: nowStamp(),
                },
                ...app.history,
              ],
            }
          : app
      )
    );
  };

  const handleEnrollAcademyCourse = (
    course: AcademyCourse,
    paymentReference?: string,
    paidAmount?: number
  ) => {
    setAcademyEnrolledIds((prev) => (prev.includes(course.id) ? prev : [...prev, course.id]));
    if (course.accessType === 'paid') {
      const amount = typeof paidAmount === 'number' ? paidAmount : course.price;
      setPayments((prev) => [
        {
          id: `pay-acad-${Date.now()}`,
          reference: paymentReference?.trim() || `GW-ACAD-${Math.floor(10000 + Math.random() * 90000)}`,
          payer: academyLearnerName.trim() || 'Digital Academy Learner',
          purpose: `Academy Course: ${course.title}`,
          partner: 'Paystack',
          amount: Number(amount.toFixed(2)),
          status: 'completed',
          date: new Date().toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric',
          }),
        },
        ...prev,
      ]);
    }
  };

  const handleToggleLessonComplete = (courseId: string, lessonId: string) => {
    setAcademyCompletedLessons((prev) => {
      const current = prev[courseId] ?? [];
      const next = current.includes(lessonId)
        ? current.filter((id) => id !== lessonId)
        : [...current, lessonId];
      return { ...prev, [courseId]: next };
    });
  };

  const handlePassQuiz = (courseId: string) => {
    setAcademyQuizPassed((prev) => ({ ...prev, [courseId]: true }));
  };

  const handleAddCourseReview = (courseId: string, review: CourseReview) => {
    setAcademyReviews((prev) => ({
      ...prev,
      [courseId]: [review, ...(prev[courseId] ?? [])],
    }));
  };

  const handleSubmitInstructorCourse = (submission: InstructorSubmission) => {
    setInstructorSubmissions((prev) => [submission, ...prev]);
  };

  const handleModerateAcademySubmission = (
    id: string,
    status: InstructorSubmission['status'],
    note: string
  ) => {
    const target = instructorSubmissions.find((s) => s.id === id);
    setInstructorSubmissions((prev) =>
      prev.map((sub) => (sub.id === id ? { ...sub, status, reviewerNote: note } : sub))
    );

    if (status === 'approved' && target) {
      const publishedId = `acad-sub-${target.id}`;
      setAcademyCourses((prev) => {
        if (prev.some((c) => c.id === publishedId)) return prev;
        const objectives = target.objectivesText
          .split(/[.,;\n]/)
          .map((s) => s.trim())
          .filter((s) => s.length > 4)
          .slice(0, 4);
        const syllabusModules = target.syllabusOutline
          .split(/[·|\n]/)
          .map((s) => s.trim())
          .filter(Boolean);

        const newCourse: AcademyCourse = {
          id: publishedId,
          title: target.courseTitle,
          category: target.category,
          accessType: target.accessType,
          price: target.accessType === 'free' ? 0 : target.price,
          level: target.level,
          durationLabel: '3h 00m',
          summary: target.summary,
          objectives:
            objectives.length > 0
              ? objectives
              : ['Apply practical skills from this course in real projects.'],
          instructor: {
            name: target.instructorName,
            title: target.instructorTitle,
            bio: target.instructorBio,
            location: 'Global Online',
          },
          lessons:
            syllabusModules.length > 0
              ? syllabusModules.map((mod, idx) => ({
                  id: `${publishedId}-l-${idx + 1}`,
                  title: mod,
                  type: idx === syllabusModules.length - 1 ? 'resource' : idx === 0 ? 'video' : 'reading',
                  duration: '25 min',
                  summary: `Core module covering ${mod}.`,
                  content: target.summary,
                  ...(idx === syllabusModules.length - 1
                    ? {
                        resourceFileName: `${publishedId}-study-guide.txt`,
                        resourceBody: `GIGWORK SITE DIGITAL ACADEMY — ${target.courseTitle}\n\nInstructor: ${target.instructorName}\n\nSyllabus:\n${target.syllabusOutline}\n\nObjectives:\n${target.objectivesText}`,
                      }
                    : {}),
                }))
              : [
                  {
                    id: `${publishedId}-l-1`,
                    title: 'Core Foundations & Practice',
                    type: 'video',
                    duration: '30 min',
                    summary: target.summary,
                    content: target.objectivesText,
                  },
                ],
          quiz: [
            {
              id: `${publishedId}-q-1`,
              question: `What is the main focus of "${target.courseTitle}"?`,
              options: [
                target.summary.slice(0, 72),
                'Unrelated general trivia',
                'Skipping practical preparation',
              ],
              correctIndex: 0,
            },
          ],
          reviews: [],
          status: 'approved',
          promoEligible: target.accessType === 'paid',
        };
        return [newCourse, ...prev];
      });
    }
  };

  const activeCourse = activeCourseId
    ? academyCourses.find((c) => c.id === activeCourseId) ?? null
    : null;

  if (adminOpen) {
    return (
      <AdminControlCentre
        onExit={exitAdmin}
        users={adminUsers}
        employers={employers}
        freelancers={freelancers}
        jobs={adminJobs}
        services={adminServices}
        payments={payments}
        affiliates={affiliates}
        withdrawals={withdrawals}
        institutionalApps={institutionalApps}
        disputes={disputes}
        registrations={registrations}
        websiteConfig={websiteConfig}
        instructorSubmissions={instructorSubmissions}
        liveAcademyCourseCount={academyCourses.filter((c) => !c.status || c.status === 'approved').length}
        onUpdateUserStatus={(id, status) =>
          setAdminUsers((prev) => prev.map((u) => (u.id === id ? { ...u, status } : u)))
        }
        onUpdateEmployer={(id, patch) =>
          setEmployers((prev) => prev.map((e) => (e.id === id ? { ...e, ...patch } : e)))
        }
        onUpdateFreelancer={(id, status, note) =>
          setFreelancers((prev) =>
            prev.map((f) => (f.id === id ? { ...f, status, reviewerNote: note } : f))
          )
        }
        onModerateJob={(id, status, note) =>
          setAdminJobs((prev) =>
            prev.map((j) => (j.id === id ? { ...j, status, reviewerNote: note } : j))
          )
        }
        onModerateService={(id, status, note) =>
          setAdminServices((prev) =>
            prev.map((s) => (s.id === id ? { ...s, status, reviewerNote: note } : s))
          )
        }
        onModerateAcademySubmission={handleModerateAcademySubmission}
        onActivateRegistration={handleActivateRegistration}
        onUpdatePayment={(id, status) =>
          setPayments((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)))
        }
        onUpdateAffiliate={(id, status) =>
          setAffiliates((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)))
        }
        onUpdateWithdrawal={(id, status, note) =>
          setWithdrawals((prev) => prev.map((w) => (w.id === id ? { ...w, status, note } : w)))
        }
        onInstitutionalDecision={handleInstitutionalDecision}
        onUpdateDispute={(id, status, note) =>
          setDisputes((prev) =>
            prev.map((d) =>
              d.id === id
                ? {
                    ...d,
                    status,
                    notes: [
                      {
                        id: `dn-${Date.now()}`,
                        action: `Status: ${status}`,
                        actor: 'Admin Review Desk',
                        note,
                        timestamp: nowStamp(),
                      },
                      ...d.notes,
                    ],
                  }
                : d
            )
          )
        }
        onSaveConfig={(next) => setWebsiteConfig(next)}
      />
    );
  }

  return (
    <div id="top" className="min-h-screen bg-[#F7F8F7] text-[#111916] flex flex-col">
      {websiteConfig.announcementEnabled && websiteConfig.announcementText && (
        <div className="bg-[#0D5C3E] text-white text-xs font-medium text-center px-4 py-2">
          {websiteConfig.announcementText}
        </div>
      )}
      <Navbar onJoinClick={() => scrollToSection('partner')} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-sm font-medium text-[#0D5C3E]">
                  Global digital work &amp; services marketplace · Africa-focused
                </p>

                <h1 className="mt-4 font-display font-semibold tracking-tight text-[#111916] leading-[1.08] [text-wrap:balance] text-[clamp(2.25rem,4.1vw,3.75rem)]">
                  One marketplace connecting skilled people to work, clients, and growth
                </h1>

                <p className="mt-5 text-base sm:text-[17px] leading-relaxed text-[#48544F] max-w-xl">
                  GIGWORK SITE brings remote employment, freelance contracts, bookable professional
                  services, practical digital training, and referral earning together in a single
                  accessible destination.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={() => scrollToSection('marketplace')}
                    className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explore Marketplace
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="#consultancy"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#111916] hover:text-[#0D5C3E] underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
                  >
                    Book consultation
                  </a>
                </div>

                <div className="mt-8 pt-6 border-t border-[#DDE3E0] grid grid-cols-3 gap-4 sm:gap-8">
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-medium text-[#0D5C3E] tabular-nums">
                      {websiteConfig.clientsEngaged}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#48544F]">
                      Clients engaged
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-medium text-[#0D5C3E] tabular-nums">
                      {websiteConfig.clientsEnrolled}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#48544F]">
                      Clients enrolled
                    </p>
                  </div>
                  <div>
                    <p className="font-mono text-2xl sm:text-3xl font-medium text-[#0D5C3E] tabular-nums">
                      {websiteConfig.globalReach}
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-medium text-[#48544F]">
                      Global reach
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="h-[320px] sm:h-[420px] lg:h-full lg:min-h-[460px] rounded-lg overflow-hidden bg-[#DDE3E0]">
                  <ResilientImage
                    src={MEDIA_ASSETS.hero}
                    alt="African designers, developers, and entrepreneurs collaborating at a sunlit oak table inside a modern innovation hub"
                    fallbackLabel="African digital professionals collaborating in a sunlit workspace"
                  />
                </div>
              </div>
            </div>

            {/* Full-width 4-column marketplace pillars row below hero split */}
            <div className="mt-12 sm:mt-16 pt-8 border-t border-[#DDE3E0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {MARKETPLACE_PILLARS.map((pillar) => (
                <button
                  key={pillar.index}
                  type="button"
                  onClick={() => handleExploreCategory(pillar.category)}
                  className="text-left group cursor-pointer focus-visible:outline-offset-4"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs text-[#66736D] tabular-nums">
                      {pillar.index}.
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-[#66736D] group-hover:text-[#0D5C3E] transition-colors" />
                  </div>
                  <h2 className="mt-2 font-display text-lg font-semibold text-[#111916] group-hover:text-[#0D5C3E] transition-colors">
                    {pillar.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#48544F]">
                    {pillar.summary}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Interactive Marketplace Explorer */}
        <MarketplaceExplorer
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          customListings={customListings}
          savedIds={savedIds}
          appliedIds={appliedIds}
          activePlanSummary={activePlanSummary}
          onToggleSave={handleToggleSave}
          onSelectListing={(listing) => setSelectedListing(listing)}
          onOpenPlans={() => setPlansModalOpen(true)}
        />

        {/* Digital Academy — Free & Paid Learning Ecosystem */}
        <DigitalAcademySection
          courses={academyCourses}
          enrolledIds={academyEnrolledIds}
          completedLessonsMap={academyCompletedLessons}
          quizPassedMap={academyQuizPassed}
          customReviewsMap={academyReviews}
          onOpenCourse={(course) => setActiveCourseId(course.id)}
          onOpenInstructorModal={() => setInstructorModalOpen(true)}
        />

        {/* Google Drive Cloud Vault & Asset Sync */}
        <GoogleDriveVaultSection />

        {/* Membership Tiers, Project Posting Plans & Payment Partners */}
        <MembershipSection
          registrations={registrations}
          activeProjectPlanId={activeProjectPlanId}
          walletBalance={walletBalance}
          quotaUsed={quotaUsed}
          onSelectTier={(tier, mode) => setActiveTierModal({ tier, mode })}
          onOpenProjectPlans={() => setPlansModalOpen(true)}
        />

        {/* Problem & Solution — Dark Contrast Band */}
        <section id="problem" className="py-20 sm:py-24 bg-[#0F1A16] text-white scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end pb-12 border-b border-[#263A32]">
              <div className="lg:col-span-7">
                <p className="text-sm font-medium text-[#7FC3A8] tracking-wide">
                  The problem we are solving
                </p>
                <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                  Talent and opportunity should not be scattered across disconnected platforms
                </h2>
              </div>
              <div className="lg:col-span-5">
                <p className="text-base leading-relaxed text-[#C9D4CF]">
                  Millions of talented people struggle to access employment, reach reliable clients,
                  showcase their abilities, and earn sustainable income — while businesses waste
                  time searching for dependable, affordable professionals.
                </p>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
              <div className="lg:col-span-6">
                <div className="h-[280px] sm:h-[360px] lg:h-full rounded-lg overflow-hidden bg-[#172620]">
                  <ResilientImage
                    src={MEDIA_ASSETS.ecosystem}
                    alt="Students and young professionals learning, mentoring, and working together in a contemporary African digital commons"
                    fallbackLabel="African digital commons bringing learners and professionals together"
                  />
                </div>
              </div>

              <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#263A32] border-t border-b border-[#263A32]">
                {ECOSYSTEM_COMPARISON.map((row) => (
                  <div key={row.area} className="py-5">
                    <h3 className="font-display text-base font-semibold text-white tracking-wide">
                      {row.area}
                    </h3>
                    <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm leading-relaxed">
                      <div>
                        <span className="block text-xs text-[#91A59D] mb-1">Before</span>
                        <p className="text-[#C9D4CF]">{row.fragmented}</p>
                      </div>
                      <div>
                        <span className="block text-xs text-[#7FC3A8] mb-1">On GIGWORK SITE</span>
                        <p className="text-white">{row.unified}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Who We Serve — All 6 Core Audiences (Asymmetric Bento Grid) */}
        <section
          id="audiences"
          className="py-20 sm:py-24 bg-[#F7F8F7] border-b border-[#DDE3E0] scroll-mt-16"
        >
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="max-w-2xl pb-10">
              <p className="text-sm font-medium text-[#0D5C3E]">Who is our ideal customer?</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] [text-wrap:balance]">
                Six communities powering Africa&apos;s digital work ecosystem
              </h2>
              <p className="mt-3 text-base text-[#48544F] leading-relaxed">
                GIGWORK SITE serves individuals and organisations seeking employment, professional
                services, skilled talent, practical learning, and affordable digital opportunities.
              </p>
            </div>

            {/* Asymmetric Bento Row 1: 01 (span 7) + 02 (span 5) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {CUSTOMER_SEGMENTS.slice(0, 2).map((seg, i) => (
                <article
                  key={seg.id}
                  className={`${
                    i === 0 ? 'lg:col-span-7' : 'lg:col-span-5'
                  } rounded-lg border border-[#DDE3E0] bg-white overflow-hidden flex flex-col justify-between`}
                >
                  <div>
                    <div className="h-56 sm:h-64 overflow-hidden bg-[#EFF2F0]">
                      <ResilientImage
                        src={seg.image!}
                        alt={seg.imageAlt!}
                        fallbackLabel={seg.title}
                      />
                    </div>
                    <div className="p-6 sm:p-7">
                      <span className="font-mono text-xs text-[#66736D] tabular-nums">
                        {seg.index}.
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-[#111916]">
                        {seg.title}
                      </h3>
                      <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#48544F]">
                        {seg.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 sm:px-7 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-[#EFF2F0]">
                    <span className="text-xs text-[#66736D]">{seg.outcome}</span>
                    <button
                      type="button"
                      onClick={() => handleExploreCategory(seg.targetCategory)}
                      className="text-sm font-medium text-[#0D5C3E] hover:text-[#09452E] whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
                    >
                      View listings
                      <ArrowUpRight className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              ))}
            </div>

            {/* Asymmetric Bento Row 2: 03 (span 7 with image) + 04, 05, 06 stacked/clean typographic cards */}
            <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {(() => {
                const seg = CUSTOMER_SEGMENTS[2];
                return (
                  <article className="lg:col-span-6 rounded-lg border border-[#DDE3E0] bg-white overflow-hidden flex flex-col justify-between">
                    <div>
                      <div className="h-56 sm:h-72 overflow-hidden bg-[#EFF2F0]">
                        <ResilientImage
                          src={seg.image!}
                          alt={seg.imageAlt!}
                          fallbackLabel={seg.title}
                        />
                      </div>
                      <div className="p-6 sm:p-7">
                        <span className="font-mono text-xs text-[#66736D] tabular-nums">
                          {seg.index}.
                        </span>
                        <h3 className="mt-2 font-display text-2xl font-semibold text-[#111916]">
                          {seg.title}
                        </h3>
                        <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#48544F]">
                          {seg.description}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 sm:px-7 pb-6 pt-3 flex items-center justify-between gap-4 border-t border-[#EFF2F0]">
                      <span className="text-xs text-[#66736D]">{seg.outcome}</span>
                      <button
                        type="button"
                        onClick={() => handleJoinRole(segmentToRoleMap[seg.id])}
                        className="text-sm font-medium text-[#0D5C3E] hover:text-[#09452E] whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
                      >
                        Post a need
                        <ArrowUpRight className="w-4 h-4" />
                      </button>
                    </div>
                  </article>
                );
              })()}

              <div className="lg:col-span-6 flex flex-col justify-between divide-y divide-[#DDE3E0] border border-[#DDE3E0] rounded-lg bg-white overflow-hidden">
                {CUSTOMER_SEGMENTS.slice(3).map((seg) => (
                  <article key={seg.id} className="p-6 sm:p-7 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between gap-3">
                        <span className="font-mono text-xs text-[#66736D] tabular-nums">
                          {seg.index}.
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            seg.id === 'institutions'
                              ? handleJoinRole(segmentToRoleMap[seg.id])
                              : handleExploreCategory(seg.targetCategory)
                          }
                          className="text-xs font-medium text-[#0D5C3E] hover:text-[#09452E] whitespace-nowrap shrink-0 inline-flex items-center gap-1 cursor-pointer"
                        >
                          {seg.id === 'institutions' ? 'Partner inquiry' : 'Explore'}
                          <ArrowUpRight className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <h3 className="mt-2 font-display text-xl font-semibold text-[#111916]">
                        {seg.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#48544F]">
                        {seg.description}
                      </p>
                    </div>
                    <p className="mt-3 text-xs text-[#66736D]">{seg.outcome}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Value Proposition + Interactive Pathway Planner */}
        <section id="value" className="py-20 sm:py-24 bg-white scroll-mt-16">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-center space-y-6">
                <p className="text-sm font-medium text-[#0D5C3E]">Our value proposition</p>
                <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] [text-wrap:balance]">
                  More than a job board — an inclusive digital ecosystem
                </h2>
                <p className="text-base leading-relaxed text-[#48544F]">
                  We are building a single marketplace where skills meet opportunities,
                  professionals connect with clients, businesses access dependable talent, and
                  individuals discover new pathways to economic empowerment.
                </p>

                <dl className="pt-4 border-t border-[#DDE3E0] space-y-5">
                  <div>
                    <dt className="font-display text-base font-semibold text-[#111916]">
                      For talent &amp; providers
                    </dt>
                    <dd className="mt-1 text-sm text-[#48544F] leading-relaxed">
                      Showcase work once, qualify for employment contracts, accept direct service
                      bookings, and grow skills without changing platforms.
                    </dd>
                  </div>
                  <div>
                    <dt className="font-display text-base font-semibold text-[#111916]">
                      For businesses &amp; institutions
                    </dt>
                    <dd className="mt-1 text-sm text-[#48544F] leading-relaxed">
                      Source skilled professionals at fair rates, commission clear deliverables, and
                      give students or cohorts measurable access to paid work.
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="lg:col-span-7 flex">
                <div className="w-full">
                  <PathwayEstimator />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Consultancy & Live Client Bookings */}
        <ConsultancySection />

        {/* Join / Partner Lead Capture Form */}
        <OnboardingSection
          selectedRole={selectedRole}
          onRoleChange={setSelectedRole}
          latestSubmission={latestSubmission}
          onSubmit={(submission) => setLatestSubmission(submission)}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="bg-[#0F1A16] text-white border-t border-[#263A32]">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 py-14">
          <div className="flex flex-col md:flex-row md:items-start justify-between gap-10 pb-10 border-b border-[#263A32]">
            <div className="max-w-sm">
              <a
                href="#top"
                aria-label="GIGWORK SITE home"
                className="inline-block rounded-md focus-visible:outline-offset-4"
              >
                <img
                  src="/assets/aistudio/FullLogo_3b04a688.jpg"
                  alt="GIGWORK SITE Logo 2026"
                  className="h-24 w-auto rounded-md object-contain"
                />
              </a>

              <div className="mt-4 space-y-1.5 text-sm">
                <a
                  href={`mailto:${websiteConfig.businessEmail}`}
                  className="flex items-center gap-2 text-[#E5ECE9] hover:text-white transition-colors w-fit"
                >
                  <Mail className="w-4 h-4 text-[#7FC3A8] shrink-0" aria-hidden="true" />
                  <span>{websiteConfig.businessEmail}</span>
                </a>
                <a
                  href={websiteConfig.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-[#E5ECE9] hover:text-white transition-colors w-fit"
                >
                  <Globe className="w-4 h-4 text-[#7FC3A8] shrink-0" aria-hidden="true" />
                  <span>{websiteConfig.websiteUrl}</span>
                </a>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-[#C9D4CF]">
                Your Skills. Your Opportunities. Your Global Marketplace.
              </p>
              <p className="mt-2 text-xs text-[#91A59D]">
                All-in-one digital work and services marketplace focused on Africa&apos;s growing
                digital economy and global collaboration.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
              <div>
                <h3 className="font-medium text-white mb-3">Platform</h3>
                <ul className="space-y-2 text-[#C9D4CF]">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleExploreCategory('jobs')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Jobs &amp; Remote
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleExploreCategory('services')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Pro Services
                    </button>
                  </li>
                  <li>
                    <a href="#academy" className="hover:text-white transition-colors">
                      Digital Academy
                    </a>
                  </li>
                  <li>
                    <a href="#drive-vault" className="hover:text-white transition-colors">
                      Cloud Drive Vault
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleExploreCategory('affiliates')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Affiliates
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-white mb-3">Overview</h3>
                <ul className="space-y-2 text-[#C9D4CF]">
                  <li>
                    <a href="#memberships" className="hover:text-white transition-colors">
                      Membership Tiers
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setPlansModalOpen(true)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Project Posting Plans
                    </button>
                  </li>
                  <li>
                    <a href="#audiences" className="hover:text-white transition-colors">
                      Who We Serve
                    </a>
                  </li>
                  <li>
                    <a href="#value" className="hover:text-white transition-colors">
                      Value Proposition
                    </a>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setPrivacyOpen(true)}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={openAdmin}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Admin Centre
                    </button>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="font-medium text-white mb-3">Get Involved</h3>
                <ul className="space-y-2 text-[#C9D4CF]">
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJoinRole(ROLE_OPTIONS[0])}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Join as Talent
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJoinRole(ROLE_OPTIONS[2])}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Hire on GIGWORK
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => handleJoinRole(ROLE_OPTIONS[5])}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Partner With Us
                    </button>
                  </li>
                  <li>
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors inline-flex items-center gap-1"
                    >
                      Book Consultation
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#91A59D]">
            <div className="flex items-center gap-3 flex-wrap">
              <p>&copy; {new Date().getFullYear()} GIGWORK SITE. All rights reserved.</p>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setPrivacyOpen(true)}
                className="text-[#C9D4CF] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={openAdmin}
                className="text-[#C9D4CF] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
              >
                Admin Centre
              </button>
            </div>
            <div className="flex items-center gap-4 flex-wrap">
              <CurrencySwitcher variant="dark" />
              <p>
                Payments supported via GIGWORK Wallet, M-Pesa, Paystack, Flutterwave, Stripe, and PayPal.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <DetailModal
        listing={selectedListing}
        isSaved={selectedListing ? savedIds.includes(selectedListing.id) : false}
        hasApplied={selectedListing ? appliedIds.includes(selectedListing.id) : false}
        onClose={() => setSelectedListing(null)}
        onToggleSave={handleToggleSave}
        onSubmitAction={(listing) => handleSubmitListingAction(listing)}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <MembershipSignupModal
        tier={activeTierModal?.tier ?? null}
        initialMode={activeTierModal?.mode ?? 'subscribe'}
        onClose={() => setActiveTierModal(null)}
        onComplete={handleMembershipCompleteSync}
        onOpenPrivacy={() => setPrivacyOpen(true)}
      />

      <ProjectPlansModal
        open={plansModalOpen}
        activePlanId={activeProjectPlanId}
        walletBalance={walletBalance}
        quotaUsed={quotaUsed}
        onClose={() => setPlansModalOpen(false)}
        onTopUpWallet={handleTopUpWallet}
        onSubscribePlan={handleSubscribeProjectPlan}
        onPublishProject={handlePublishProjectWithAdmin}
      />

      <PrivacyPolicyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />

      <CoursePlayerModal
        course={activeCourse}
        enrolled={activeCourse ? academyEnrolledIds.includes(activeCourse.id) : false}
        completedLessons={activeCourse ? academyCompletedLessons[activeCourse.id] ?? [] : []}
        quizPassed={activeCourse ? Boolean(academyQuizPassed[activeCourse.id]) : false}
        learnerName={academyLearnerName}
        customReviews={activeCourse ? academyReviews[activeCourse.id] ?? [] : []}
        onClose={() => setActiveCourseId(null)}
        onLearnerNameChange={setAcademyLearnerName}
        onEnroll={handleEnrollAcademyCourse}
        onToggleLessonComplete={handleToggleLessonComplete}
        onPassQuiz={handlePassQuiz}
        onAddReview={handleAddCourseReview}
      />

      <InstructorSubmissionModal
        open={instructorModalOpen}
        onClose={() => setInstructorModalOpen(false)}
        onSubmitCourse={handleSubmitInstructorCourse}
      />
    </div>
  );
}
