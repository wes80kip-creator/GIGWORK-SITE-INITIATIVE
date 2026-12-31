import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Briefcase, Globe, Mail, Users } from 'lucide-react';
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
import { DetailModal, type ListingSubmissionPayload } from './components/DetailModal';
import { PrivacyPolicyModal } from './components/PrivacyPolicyModal';
import { AdminControlCentre } from './components/admin/AdminControlCentre';
import { DigitalAcademySection } from './components/academy/DigitalAcademySection';
import { CoursePlayerModal } from './components/academy/CoursePlayerModal';
import { InstructorSubmissionModal } from './components/academy/InstructorSubmissionModal';
import { CurrencySwitcher } from './components/CurrencySwitcher';
import { TestimonialsSection } from './components/TestimonialsSection';
import { UserDashboard } from './components/dashboard/UserDashboard';
import {
  APPLICATION_STATUS_LABELS,
  BOOKING_STATUS_LABELS,
  INITIAL_JOB_APPLICATIONS,
  INITIAL_MESSAGE_THREADS,
  INITIAL_NOTIFICATIONS,
  INITIAL_SECURITY_SETTINGS,
  INITIAL_SERVICE_BOOKINGS,
  INITIAL_USER_PROFILE,
  type AppNotification,
  type ApplicationStatus,
  type BookingStatus,
  type DashboardRole,
  type JobApplication,
  type LegalTab,
  type MessageThread,
  type SecuritySettings,
  type ServiceBooking,
  type UserProfile,
} from './data/platformPortalData';
import {
  BOOKING_URL,
  CUSTOMER_SEGMENTS,
  ECOSYSTEM_COMPARISON,
  MARKETPLACE_LISTINGS,
  MARKETPLACE_PILLARS,
  MEDIA_ASSETS,
  ROLE_OPTIONS,
  type ListingCategory,
  type MarketplaceListing,
} from './data/marketplaceData';
import {
  MEMBERSHIP_TIERS,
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
  userProfile: 'gigwork_user_profile_v1',
  securitySettings: 'gigwork_security_settings_v1',
  jobApplications: 'gigwork_job_applications_v1',
  serviceBookings: 'gigwork_service_bookings_v1',
  messageThreads: 'gigwork_message_threads_v1',
  notifications: 'gigwork_notifications_v1',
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
  const [legalTab, setLegalTab] = useState<LegalTab | null>(null);
  const [adminOpen, setAdminOpen] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash === '#admin' : false
  );
  const [dashboardOpen, setDashboardOpen] = useState(() =>
    typeof window !== 'undefined' ? window.location.hash === '#dashboard' : false
  );
  const [dashboardRole, setDashboardRole] = useState<DashboardRole>('freelancer');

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
  const [websiteConfig, setWebsiteConfig] = useState<WebsiteConfig>(() => {
    const saved = readJson<Partial<WebsiteConfig>>(STORAGE_KEYS.websiteConfig, {});
    return {
      ...DEFAULT_WEBSITE_CONFIG,
      ...saved,
      globalReach:
        !saved.globalReach || saved.globalReach === '100%' ? '72%' : saved.globalReach,
      restrictWalletBalances:
        typeof saved.restrictWalletBalances === 'boolean' ? saved.restrictWalletBalances : true,
    };
  });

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

  // User Portal state (Dashboards, Applications, Bookings, Messaging, Notifications, Security)
  const [userProfile, setUserProfile] = useState<UserProfile>(() =>
    readJson<UserProfile>(STORAGE_KEYS.userProfile, INITIAL_USER_PROFILE)
  );
  const [securitySettings, setSecuritySettings] = useState<SecuritySettings>(() =>
    readJson<SecuritySettings>(STORAGE_KEYS.securitySettings, INITIAL_SECURITY_SETTINGS)
  );
  const [jobApplications, setJobApplications] = useState<JobApplication[]>(() =>
    readJson<JobApplication[]>(STORAGE_KEYS.jobApplications, INITIAL_JOB_APPLICATIONS)
  );
  const [serviceBookings, setServiceBookings] = useState<ServiceBooking[]>(() =>
    readJson<ServiceBooking[]>(STORAGE_KEYS.serviceBookings, INITIAL_SERVICE_BOOKINGS)
  );
  const [messageThreads, setMessageThreads] = useState<MessageThread[]>(() =>
    readJson<MessageThread[]>(STORAGE_KEYS.messageThreads, INITIAL_MESSAGE_THREADS)
  );
  const [notifications, setNotifications] = useState<AppNotification[]>(() =>
    readJson<AppNotification[]>(STORAGE_KEYS.notifications, INITIAL_NOTIFICATIONS)
  );

  useEffect(() => {
    const syncHash = () => {
      setAdminOpen(window.location.hash === '#admin');
      setDashboardOpen(window.location.hash === '#dashboard');
    };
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
      window.localStorage.setItem(STORAGE_KEYS.userProfile, JSON.stringify(userProfile));
      window.localStorage.setItem(STORAGE_KEYS.securitySettings, JSON.stringify(securitySettings));
      window.localStorage.setItem(STORAGE_KEYS.jobApplications, JSON.stringify(jobApplications));
      window.localStorage.setItem(STORAGE_KEYS.serviceBookings, JSON.stringify(serviceBookings));
      window.localStorage.setItem(STORAGE_KEYS.messageThreads, JSON.stringify(messageThreads));
      window.localStorage.setItem(STORAGE_KEYS.notifications, JSON.stringify(notifications));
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
    userProfile,
    securitySettings,
    jobApplications,
    serviceBookings,
    messageThreads,
    notifications,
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

  const pushNotification = (
    category: AppNotification['category'],
    title: string,
    message: string
  ) => {
    setNotifications((prev) => [
      {
        id: `ntf-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        category,
        title,
        message,
        timestamp: nowStamp(),
        read: false,
      },
      ...prev,
    ]);
  };

  const handleSubmitListingAction = (
    listing: MarketplaceListing,
    payload: ListingSubmissionPayload
  ) => {
    setAppliedIds((prev) => (prev.includes(listing.id) ? prev : [...prev, listing.id]));
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    if (listing.category === 'services') {
      const match = listing.rateLabel.replace(/,/g, '').match(/\$(\d+(?:\.\d+)?)/);
      const amount = match ? Number(match[1]) : 0;
      const method =
        websiteConfig.restrictWalletBalances && payload.paymentMethod === 'GIGWORK Wallet'
          ? 'Paystack'
          : (payload.paymentMethod ?? 'Paystack');
      const ref = payload.paymentReference ?? `PST-${Math.floor(10000 + Math.random() * 90000)}`;

      if (!websiteConfig.restrictWalletBalances && method === 'GIGWORK Wallet' && amount > 0) {
        setWalletBalance((prev) => Math.max(0, Number((prev - amount).toFixed(2))));
      }

      setServiceBookings((prev) => [
        {
          id: `bkg-${Date.now()}`,
          listingId: listing.id,
          serviceTitle: listing.title,
          providerName: listing.organization,
          clientName: payload.name,
          clientEmail: payload.email,
          brief: payload.note || 'Standard package booking requested.',
          priceAmount: amount,
          priceLabel: listing.rateLabel,
          paymentMethod: method,
          paymentReference: ref,
          status: 'pending',
          createdAt: today,
        },
        ...prev,
      ]);

      if (amount > 0) {
        setPayments((prev) => [
          {
            id: `pay-srv-${Date.now()}`,
            reference: ref,
            payer: payload.name,
            purpose: `Service Booking: ${listing.title}`,
            partner: method,
            amount,
            status: 'completed',
            date: today,
          },
          ...prev,
        ]);
      }

      pushNotification(
        'booking',
        'Service booking confirmed',
        `Booked "${listing.title}" via ${method} (${ref}). Track milestones inside your Member Portal.`
      );
      setMessageThreads((prev) => [
        {
          id: `thr-${Date.now()}`,
          participant: listing.organization,
          participantRole: 'Service Provider',
          subject: `Booking: ${listing.title}`,
          contextType: 'service',
          unread: false,
          updatedAt: today,
          messages: [
            {
              id: `msg-${Date.now()}`,
              sender: 'me',
              senderName: payload.name,
              body: payload.note || `Hi, I booked ${listing.title} (${ref}). Looking forward to starting!`,
              timestamp: nowStamp(),
            },
          ],
        },
        ...prev,
      ]);
      return;
    }

    setJobApplications((prev) => [
      {
        id: `app-${Date.now()}`,
        listingId: listing.id,
        jobTitle: listing.title,
        organization: listing.organization,
        applicantName: payload.name,
        applicantEmail: payload.email,
        note: payload.note,
        rateLabel: listing.rateLabel,
        status: 'submitted',
        appliedAt: today,
        updatedAt: today,
      },
      ...prev,
    ]);
    pushNotification(
      'application',
      'Application submitted',
      `Your request for "${listing.title}" at ${listing.organization} is now tracked in your Freelancer Dashboard.`
    );
  };

  const handleJoinRole = (roleLabel: string) => {
    setSelectedRole(roleLabel);
    scrollToSection('partner');
  };

  const handleMembershipComplete = (registration: MembershipRegistration) => {
    setRegistrations((prev) => ({ ...prev, [registration.tierId]: registration }));
  };

  const handleTopUpWallet = (amount: number) => {
    if (websiteConfig.restrictWalletBalances) {
      pushNotification(
        'payment',
        'Wallet top-up blocked',
        'Platform account wallet balances are restricted and managed exclusively by Admin.'
      );
      return;
    }
    setWalletBalance((prev) => Number((prev + amount).toFixed(2)));
  };

  const handleAdminUpdateWallet = (nextBalance: number, reason: string) => {
    const safeBalance = Math.max(0, Number(nextBalance.toFixed(2)));
    const delta = Number((safeBalance - walletBalance).toFixed(2));
    setWalletBalance(safeBalance);
    setPayments((prev) => [
      {
        id: `pay-adm-wal-${Date.now()}`,
        reference: `ADM-WAL-${Date.now().toString().slice(-6)}`,
        payer: 'Administrator',
        purpose: reason,
        partner: 'GIGWORK Wallet',
        amount: Math.abs(delta),
        status: 'completed',
        date: new Date().toLocaleDateString('en-US', {
          month: 'short',
          day: 'numeric',
          year: 'numeric',
        }),
      },
      ...prev,
    ]);
    pushNotification(
      'payment',
      'Platform wallet updated by Admin',
      `${reason}. Updated balance: $${safeBalance.toFixed(2)}.`
    );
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

    if (websiteConfig.restrictWalletBalances) {
      return {
        ok: false,
        message:
          'Platform account wallet balances are restricted and managed exclusively by Admin. Please pay via Paystack or PayPal checkout below, or ask Admin to allocate your plan.',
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
    setDashboardOpen(false);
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

  const openDashboard = (role: DashboardRole = 'freelancer') => {
    setDashboardRole(role);
    window.location.hash = 'dashboard';
    setAdminOpen(false);
    setDashboardOpen(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const exitDashboard = () => {
    if (window.location.hash === '#dashboard') {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    setDashboardOpen(false);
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
    const targetApp = institutionalApps.find((a) => a.id === id);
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
    if (targetApp) {
      pushNotification(
        'institution',
        `Partnership update: ${labelMap[status]}`,
        `${targetApp.institutionName}: ${note}`
      );
    }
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

  const handleUpdateApplicationStatus = (appId: string, status: ApplicationStatus) => {
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const target = jobApplications.find((a) => a.id === appId);
    setJobApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status, updatedAt: today } : a))
    );
    if (target) {
      pushNotification(
        'application',
        `Application marked ${APPLICATION_STATUS_LABELS[status]}`,
        `${target.applicantName} for "${target.jobTitle}" was updated to ${APPLICATION_STATUS_LABELS[status]}.`
      );
    }
  };

  const handleUpdateBookingStatus = (bookingId: string, status: BookingStatus) => {
    const target = serviceBookings.find((b) => b.id === bookingId);
    setServiceBookings((prev) => prev.map((b) => (b.id === bookingId ? { ...b, status } : b)));
    if (target) {
      pushNotification(
        'booking',
        `Order ${BOOKING_STATUS_LABELS[status]}`,
        `"${target.serviceTitle}" (${target.clientName}) moved to ${BOOKING_STATUS_LABELS[status]}.`
      );
    }
  };

  const handlePublishServiceFromPortal = (listing: MarketplaceListing) => {
    setCustomListings((prev) => [listing, ...prev]);
    setAdminServices((prev) => [
      {
        id: listing.id,
        type: 'service',
        title: listing.title,
        owner: listing.organization,
        location: listing.location,
        rateLabel: listing.rateLabel,
        status: 'pending',
        submittedAt: 'Just now',
        reviewerNote: 'Submitted from Service Provider Studio.',
      },
      ...prev,
    ]);
    pushNotification(
      'booking',
      'Service package published',
      `"${listing.title}" is live on the marketplace and queued for verification.`
    );
    return {
      ok: true,
      message: `Published "${listing.title}" to the marketplace and notified the Admin review queue.`,
    };
  };

  const handleAffiliateWithdrawalRequest = (amount: number, method: string) => {
    if (websiteConfig.restrictAffiliateBalances) {
      return {
        ok: false,
        message: 'Affiliate balance withdrawals are currently restricted by platform policy.',
      };
    }
    if (!Number.isFinite(amount) || amount < 10) {
      return { ok: false, message: 'Minimum withdrawal request is $10.00.' };
    }
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    const safeMethod = (
      ['M-Pesa', 'Paystack', 'Flutterwave', 'PayPal', 'Stripe', 'GIGWORK Wallet'].includes(method)
        ? method
        : 'Paystack'
    ) as WithdrawalRecord['method'];
    setWithdrawals((prev) => [
      {
        id: `wd-${Date.now()}`,
        userName: userProfile.fullName,
        role: 'Affiliate Partner',
        method: safeMethod,
        destination: userProfile.email,
        amount,
        status: 'pending',
        requestedAt: today,
        note: 'Submitted from Affiliate Dashboard.',
      },
      ...prev,
    ]);
    pushNotification(
      'affiliate',
      'Withdrawal request submitted',
      `Requested $${amount.toFixed(2)} via ${safeMethod}. Pending administrator approval.`
    );
    return {
      ok: true,
      message: `Withdrawal request for $${amount.toFixed(2)} submitted via ${safeMethod}.`,
    };
  };

  const handleSendReply = (threadId: string, body: string) => {
    setMessageThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unread: false,
              updatedAt: 'Just now',
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  sender: 'me',
                  senderName: userProfile.fullName,
                  body,
                  timestamp: nowStamp(),
                },
              ],
            }
          : t
      )
    );
  };

  const handleRenewMembership = (tierId: string, paystackRef: string) => {
    const tier = MEMBERSHIP_TIERS.find((t) => t.id === tierId);
    if (!tier) return;
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    setRegistrations((prev) => ({
      ...prev,
      [tier.id]: {
        tierId: tier.id,
        tierName: tier.name,
        priceLabel: tier.priceLabel,
        status: 'active',
        fullName: userProfile.fullName,
        email: userProfile.email,
        paymentPartner: `Paystack (${paystackRef})`,
        registeredAt: today,
        details: { country: userProfile.country, phone: userProfile.phone },
      },
    }));
    setPayments((prev) => [
      {
        id: `pay-mem-${Date.now()}`,
        reference: paystackRef,
        payer: userProfile.fullName,
        purpose: `Membership Renewal: ${tier.name}`,
        partner: 'Paystack',
        amount: tier.priceAmount,
        status: 'completed',
        date: today,
      },
      ...prev,
    ]);
    pushNotification(
      'membership',
      'Membership renewed',
      `${tier.name} is active for 12 months via Paystack (${paystackRef}).`
    );
  };

  const handleSubmitInstitutionAppFromPortal = (app: InstitutionalApplication) => {
    setInstitutionalApps((prev) => [app, ...prev]);
    pushNotification(
      'institution',
      'Institutional application received',
      `${app.institutionName} submitted for verification. You will be alerted upon decision.`
    );
  };

  const handleExportAccountData = () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      profile: userProfile,
      registrations,
      walletBalance,
      jobApplications,
      serviceBookings,
      enrolledCourseIds: academyEnrolledIds,
      certificatesPassed: academyQuizPassed,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `gigwork-account-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    pushNotification('security', 'Account backup exported', 'Downloaded a JSON copy of your account records.');
  };

  const unreadAlertsCount =
    notifications.filter((n) => !n.read).length + messageThreads.filter((t) => t.unread).length;

  const activeCourse = activeCourseId
    ? academyCourses.find((c) => c.id === activeCourseId) ?? null
    : null;

  if (dashboardOpen) {
    const allListings = [...customListings, ...MARKETPLACE_LISTINGS];
    const savedListingObjects = allListings.filter((l) => savedIds.includes(l.id));
    const enrolledCourseObjects = academyCourses.filter((c) => academyEnrolledIds.includes(c.id));

    return (
      <>
        <UserDashboard
          initialRole={dashboardRole}
          profile={userProfile}
          security={securitySettings}
          applications={jobApplications}
          bookings={serviceBookings}
          savedListings={savedListingObjects}
          customListings={customListings}
          enrolledCourses={enrolledCourseObjects}
          completedLessonsMap={academyCompletedLessons}
          quizPassedMap={academyQuizPassed}
          registrations={registrations}
          payments={payments}
          affiliates={affiliates}
          withdrawals={withdrawals}
          institutionalApps={institutionalApps}
          threads={messageThreads}
          notifications={notifications}
          walletBalance={walletBalance}
          quotaLabel={
            activePlanObj
              ? `${activePlanObj.name} · ${Math.max(0, activePlanObj.monthlyQuota - quotaUsed)} of ${activePlanObj.monthlyQuota} left`
              : 'No active plan'
          }
          restrictAffiliateBalances={websiteConfig.restrictAffiliateBalances}
          restrictWalletBalances={websiteConfig.restrictWalletBalances}
          businessEmail={websiteConfig.businessEmail}
          onExit={exitDashboard}
          onBrowseMarketplace={(cat) => {
            exitDashboard();
            setActiveCategory(cat);
            window.setTimeout(() => scrollToSection('marketplace'), 60);
          }}
          onOpenCourse={(courseId) => setActiveCourseId(courseId)}
          onOpenProjectPlans={() => setPlansModalOpen(true)}
          onUpdateApplicationStatus={handleUpdateApplicationStatus}
          onPostJob={handlePublishProjectWithAdmin}
          onUpdateBookingStatus={handleUpdateBookingStatus}
          onPublishService={handlePublishServiceFromPortal}
          onRequestWithdrawal={handleAffiliateWithdrawalRequest}
          onSendReply={handleSendReply}
          onMarkThreadRead={(threadId) =>
            setMessageThreads((prev) =>
              prev.map((t) => (t.id === threadId ? { ...t, unread: false } : t))
            )
          }
          onMarkNotificationRead={(id) =>
            setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)))
          }
          onMarkAllNotificationsRead={() =>
            setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
          }
          onRenewMembership={handleRenewMembership}
          onSubmitInstitutionApp={handleSubmitInstitutionAppFromPortal}
          onSaveProfile={(next) => {
            setUserProfile(next);
            pushNotification('security', 'Profile updated', 'Your verified account profile details were saved.');
          }}
          onUpdateSecurity={(next) => {
            setSecuritySettings(next);
            pushNotification('security', 'Security settings updated', 'Your safeguard preferences were saved.');
          }}
          onExportData={handleExportAccountData}
        />

        <ProjectPlansModal
          open={plansModalOpen}
          activePlanId={activeProjectPlanId}
          walletBalance={walletBalance}
          quotaUsed={quotaUsed}
          restrictAffiliateBalances={websiteConfig.restrictAffiliateBalances}
          restrictWalletBalances={websiteConfig.restrictWalletBalances}
          onClose={() => setPlansModalOpen(false)}
          onTopUpWallet={handleTopUpWallet}
          onSubscribePlan={handleSubscribeProjectPlan}
          onPublishProject={handlePublishProjectWithAdmin}
        />

        <CoursePlayerModal
          course={activeCourse}
          enrolled={activeCourse ? academyEnrolledIds.includes(activeCourse.id) : false}
          completedLessons={activeCourse ? academyCompletedLessons[activeCourse.id] ?? [] : []}
          quizPassed={activeCourse ? Boolean(academyQuizPassed[activeCourse.id]) : false}
          learnerName={academyLearnerName || userProfile.fullName}
          customReviews={activeCourse ? academyReviews[activeCourse.id] ?? [] : []}
          restrictAffiliateBalances={websiteConfig.restrictAffiliateBalances}
          onClose={() => setActiveCourseId(null)}
          onLearnerNameChange={setAcademyLearnerName}
          onEnroll={handleEnrollAcademyCourse}
          onToggleLessonComplete={handleToggleLessonComplete}
          onPassQuiz={handlePassQuiz}
          onAddReview={handleAddCourseReview}
        />
      </>
    );
  }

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
        walletBalance={walletBalance}
        onAdminUpdateWallet={handleAdminUpdateWallet}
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
      <Navbar
        unreadAlerts={unreadAlertsCount}
        onJoinClick={() => scrollToSection('partner')}
        onOpenDashboard={() => openDashboard('freelancer')}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center py-2">
                <p className="text-sm font-medium text-[#0D5C3E]">
                  Africa-focused · Connecting talent and opportunities worldwide.
                </p>

                <h1 className="mt-3 font-display font-semibold tracking-tight text-[#111916] leading-[1.08] [text-wrap:balance] text-[clamp(2.1rem,3.6vw,3.35rem)]">
                  Your Skills. Your Opportunities. Your Global Marketplace.
                </h1>

                <p className="mt-4 text-base sm:text-[17px] font-medium leading-relaxed text-[#111916] max-w-xl">
                  Discover opportunities, connect with clients, hire skilled professionals, book
                  services and develop the digital skills you need to succeed.
                </p>

                <div className="mt-3 space-y-2.5 text-sm sm:text-[15px] leading-relaxed text-[#48544F] max-w-xl">
                  <p>
                    GIGWORK SITE is a digital marketplace connecting freelancers, job seekers,
                    employers, businesses, service providers, agencies and institutions across Africa
                    and beyond.
                  </p>
                  <p>
                    Whether you&apos;re looking for work, growing your business, offering
                    professional services or building new skills, your next opportunity starts here.
                  </p>
                </div>

                {/* Clear 3-path audience intent buttons */}
                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleExploreCategory('jobs')}
                    className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Briefcase className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Find Opportunities
                    <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleJoinRole(ROLE_OPTIONS[2])}
                    className="inline-flex items-center justify-center gap-2 h-12 px-5 rounded-md bg-[#111916] text-white text-sm font-medium hover:bg-[#263A32] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Users className="w-4 h-4 shrink-0" aria-hidden="true" />
                    Hire Professionals
                  </button>

                  <button
                    type="button"
                    onClick={() => handleExploreCategory('services')}
                    className="inline-flex items-center justify-center gap-1.5 h-12 px-5 rounded-md border border-[#111916] bg-white text-[#111916] text-sm font-medium hover:bg-[#EFF2F0] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Explore Services
                    <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                  </button>
                </div>

                <div className="mt-6 space-y-2 text-xs sm:text-sm text-[#48544F]">
                  <p className="font-medium text-[#111916]">
                    Join a growing community of talent, businesses and opportunity seekers.
                  </p>
                  <p className="text-xs text-[#66736D] leading-relaxed">
                    Affordable annual memberships <span className="mx-1.5 text-[#C1CBC6]">|</span>{' '}
                    Professional connections <span className="mx-1.5 text-[#C1CBC6]">|</span>{' '}
                    Digital skills <span className="mx-1.5 text-[#C1CBC6]">|</span>{' '}
                    Business opportunities
                  </p>
                  <p className="text-xs text-[#48544F] flex items-center gap-2 flex-wrap pt-1">
                    <span className="font-medium text-[#111916]">Member dashboards:</span>
                    {(
                      [
                        ['freelancer', 'Freelancer'],
                        ['employer', 'Employer'],
                        ['provider', 'Service Provider'],
                        ['affiliate', 'Affiliate'],
                      ] as const
                    ).map(([id, label], idx) => (
                      <span key={id} className="inline-flex items-center gap-2">
                        {idx > 0 && <span aria-hidden="true" className="text-[#C1CBC6]">·</span>}
                        <button
                          type="button"
                          onClick={() => openDashboard(id)}
                          className="text-[#0D5C3E] hover:underline underline-offset-2 font-medium cursor-pointer"
                        >
                          {label}
                        </button>
                      </span>
                    ))}
                  </p>
                </div>

                <div className="mt-6 pt-5 border-t border-[#DDE3E0]">
                  <p className="text-xs font-medium text-[#0D5C3E] mb-3">
                    Connecting talent and opportunities worldwide.
                  </p>
                  <div className="grid grid-cols-3 gap-4 sm:gap-8">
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

        {/* Verified Trust, Testimonials & Policy Transparency */}
        <TestimonialsSection
          businessEmail={websiteConfig.businessEmail}
          onOpenLegal={(tab) => setLegalTab(tab)}
        />

        {/* Consultancy & Live Client Bookings */}
        <ConsultancySection />

        {/* Join / Partner Lead Capture Form */}
        <OnboardingSection
          selectedRole={selectedRole}
          onRoleChange={setSelectedRole}
          latestSubmission={latestSubmission}
          onSubmit={(submission) => setLatestSubmission(submission)}
          onOpenPrivacy={() => setLegalTab('privacy')}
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
                      onClick={() => openDashboard('freelancer')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      User Dashboard
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setLegalTab('privacy')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Privacy Policy
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setLegalTab('terms')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Terms &amp; Conditions
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      onClick={() => setLegalTab('refund')}
                      className="hover:text-white transition-colors cursor-pointer"
                    >
                      Refund Policy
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
                onClick={() => setLegalTab('privacy')}
                className="text-[#C9D4CF] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalTab('terms')}
                className="text-[#C9D4CF] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
              >
                Terms
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setLegalTab('refund')}
                className="text-[#C9D4CF] hover:text-white underline underline-offset-2 transition-colors cursor-pointer"
              >
                Refund Policy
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
        walletBalance={walletBalance}
        restrictAffiliateBalances={websiteConfig.restrictAffiliateBalances}
        restrictWalletBalances={websiteConfig.restrictWalletBalances}
        defaultName={userProfile.fullName}
        defaultEmail={userProfile.email}
        onClose={() => setSelectedListing(null)}
        onToggleSave={handleToggleSave}
        onSubmitAction={(listing, payload) => handleSubmitListingAction(listing, payload)}
        onOpenPrivacy={() => setLegalTab('terms')}
        onOpenDashboard={() =>
          openDashboard(selectedListing?.category === 'services' ? 'provider' : 'freelancer')
        }
      />

      <MembershipSignupModal
        tier={activeTierModal?.tier ?? null}
        initialMode={activeTierModal?.mode ?? 'subscribe'}
        restrictAffiliateBalances={websiteConfig.restrictAffiliateBalances}
        restrictWalletBalances={websiteConfig.restrictWalletBalances}
        onClose={() => setActiveTierModal(null)}
        onComplete={handleMembershipCompleteSync}
        onOpenPrivacy={() => setLegalTab('privacy')}
      />

      <ProjectPlansModal
        open={plansModalOpen}
        activePlanId={activeProjectPlanId}
        walletBalance={walletBalance}
        quotaUsed={quotaUsed}
        restrictAffiliateBalances={websiteConfig.restrictAffiliateBalances}
        restrictWalletBalances={websiteConfig.restrictWalletBalances}
        onClose={() => setPlansModalOpen(false)}
        onTopUpWallet={handleTopUpWallet}
        onSubscribePlan={handleSubscribeProjectPlan}
        onPublishProject={handlePublishProjectWithAdmin}
      />

      <PrivacyPolicyModal
        open={legalTab !== null}
        initialTab={legalTab ?? 'privacy'}
        contactEmail={websiteConfig.businessEmail}
        onClose={() => setLegalTab(null)}
      />

      <CoursePlayerModal
        course={activeCourse}
        enrolled={activeCourse ? academyEnrolledIds.includes(activeCourse.id) : false}
        completedLessons={activeCourse ? academyCompletedLessons[activeCourse.id] ?? [] : []}
        quizPassed={activeCourse ? Boolean(academyQuizPassed[activeCourse.id]) : false}
        learnerName={academyLearnerName}
        customReviews={activeCourse ? academyReviews[activeCourse.id] ?? [] : []}
        restrictAffiliateBalances={websiteConfig.restrictAffiliateBalances}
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
