import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Award,
  Bookmark,
  Briefcase,
  Check,
  CheckCircle2,
  Copy,
  Lock,
  Plus,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import type { MarketplaceListing } from '../../data/marketplaceData';
import type { AcademyCourse } from '../../data/academyData';
import type { AffiliateCommissionRecord, WithdrawalRecord } from '../../data/adminData';
import {
  APPLICATION_STATUS_LABELS,
  BOOKING_STATUS_LABELS,
  type ApplicationStatus,
  type BookingStatus,
  type JobApplication,
  type ServiceBooking,
  type UserProfile,
} from '../../data/platformPortalData';
import { useCurrency } from '../../context/CurrencyContext';

/* ================================================================
   1. FREELANCER & JOB SEEKER DASHBOARD
   ================================================================ */
interface FreelancerWorkspaceProps {
  profile: UserProfile;
  applications: JobApplication[];
  savedListings: MarketplaceListing[];
  enrolledCourses: AcademyCourse[];
  completedLessonsMap: Record<string, string[]>;
  quizPassedMap: Record<string, boolean>;
  onOpenCourse: (courseId: string) => void;
  onBrowseMarketplace: (category: 'jobs' | 'services') => void;
  onOpenMessages: () => void;
  onOpenSecurity: () => void;
}

export function FreelancerWorkspace({
  profile,
  applications,
  savedListings,
  enrolledCourses,
  completedLessonsMap,
  quizPassedMap,
  onOpenCourse,
  onBrowseMarketplace,
  onOpenMessages,
  onOpenSecurity,
}: FreelancerWorkspaceProps) {
  const interviewCount = applications.filter(
    (a) => a.status === 'interview' || a.status === 'hired'
  ).length;
  const certificatesCount = enrolledCourses.filter((c) => Boolean(quizPassedMap[c.id])).length;

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DDE3E0]">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
            Freelancer &amp; Job Seeker Overview
          </h2>
          <p className="mt-1 text-sm text-[#48544F] flex items-center gap-2 flex-wrap">
            <span>{profile.headline}</span>
            {profile.verifiedIdentity && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#0D5C3E] font-medium">
                  <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                  Verified Profile
                </span>
              </>
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onBrowseMarketplace('jobs')}
          className="h-10 px-4 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
        >
          Find Jobs
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Applications tracked</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            {applications.length}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Interviews &amp; offers</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
            {interviewCount}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Saved opportunities</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            {savedListings.length}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Certificates earned</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
            {certificatesCount}
          </p>
        </div>
      </div>

      {/* Job Applications Tracker */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DDE3E0] flex items-center justify-between gap-4">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Submitted Job Applications
          </h3>
          <button
            type="button"
            onClick={onOpenMessages}
            className="text-xs font-medium text-[#0D5C3E] hover:underline cursor-pointer"
          >
            Open Inbox
          </button>
        </div>

        {applications.length === 0 ? (
          <div className="p-8 text-center space-y-2">
            <Briefcase className="w-7 h-7 text-[#66736D] mx-auto" aria-hidden="true" />
            <p className="text-sm font-medium text-[#111916]">No job applications yet</p>
            <p className="text-xs text-[#66736D]">
              Browse active roles on the marketplace to submit your first application.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-[#F7F8F7] text-xs text-[#66736D] border-b border-[#DDE3E0]">
                <tr>
                  <th className="px-6 py-3 font-medium">Role</th>
                  <th className="px-6 py-3 font-medium">Employer</th>
                  <th className="px-6 py-3 font-medium">Rate</th>
                  <th className="px-6 py-3 font-medium">Status</th>
                  <th className="px-6 py-3 font-medium text-right">Updated</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFF2F0]">
                {applications.map((app) => (
                  <tr key={app.id} className="hover:bg-[#F7F8F7]/60">
                    <td className="px-6 py-3.5 font-medium text-[#111916]">{app.jobTitle}</td>
                    <td className="px-6 py-3.5 text-[#48544F]">{app.organization}</td>
                    <td className="px-6 py-3.5 font-mono text-xs text-[#48544F] tabular-nums whitespace-nowrap">
                      {app.rateLabel}
                    </td>
                    <td className="px-6 py-3.5 font-medium text-xs text-[#0D5C3E] whitespace-nowrap">
                      {APPLICATION_STATUS_LABELS[app.status]}
                    </td>
                    <td className="px-6 py-3.5 font-mono text-xs text-[#66736D] text-right tabular-nums whitespace-nowrap">
                      {app.updatedAt}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Digital Academy Progress + Saved Listings */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-[#111916]">
              Digital Academy Progress
            </h3>
            <Award className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
          </div>
          {enrolledCourses.length === 0 ? (
            <p className="text-sm text-[#66736D] leading-relaxed">
              Enroll in any free or paid Digital Academy course to track lessons, quizzes, and
              downloadable completion certificates here.
            </p>
          ) : (
            <div className="divide-y divide-[#EFF2F0]">
              {enrolledCourses.map((course) => {
                const done = (completedLessonsMap[course.id] ?? []).length;
                const passed = Boolean(quizPassedMap[course.id]);
                const pct = Math.min(
                  100,
                  Math.round(((done + (passed ? 1 : 0)) / Math.max(1, course.lessons.length + 1)) * 100)
                );
                return (
                  <div key={course.id} className="py-3.5 first:pt-0 last:pb-0 space-y-2">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-[#111916] truncate">{course.title}</p>
                        <p className="text-xs text-[#66736D]">
                          {done} of {course.lessons.length} lessons ·{' '}
                          {passed ? 'Certificate unlocked' : 'In progress'}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenCourse(course.id)}
                        className="text-xs font-medium text-[#0D5C3E] hover:underline shrink-0 cursor-pointer"
                      >
                        Resume
                      </button>
                    </div>
                    <div className="h-1.5 rounded-full bg-[#EFF2F0] overflow-hidden">
                      <div
                        className="h-full bg-[#0D5C3E] transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <h3 className="font-display text-lg font-semibold text-[#111916]">
              Saved Listings &amp; Profile Trust
            </h3>
            <Bookmark className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
          </div>
          {savedListings.length === 0 ? (
            <p className="text-sm text-[#66736D]">
              Bookmark jobs, services, or courses in the marketplace to review them here.
            </p>
          ) : (
            <ul className="divide-y divide-[#EFF2F0] text-sm">
              {savedListings.slice(0, 4).map((item) => (
                <li key={item.id} className="py-2.5 first:pt-0 flex items-center justify-between gap-3">
                  <span className="font-medium text-[#111916] truncate">{item.title}</span>
                  <span className="font-mono text-xs text-[#66736D] shrink-0 tabular-nums">
                    {item.rateLabel}
                  </span>
                </li>
              ))}
            </ul>
          )}
          <div className="pt-3 border-t border-[#EFF2F0] flex items-center justify-between gap-3 text-xs">
            <span className="text-[#48544F]">
              Identity &amp; portfolio:{' '}
              <span className="font-semibold text-[#0D5C3E]">
                {profile.verifiedIdentity ? 'Verified' : 'Pending'}
              </span>
            </span>
            <button
              type="button"
              onClick={onOpenSecurity}
              className="font-medium text-[#0D5C3E] hover:underline cursor-pointer"
            >
              Manage profile
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   2. EMPLOYER & HIRING DASHBOARD
   ================================================================ */
interface EmployerWorkspaceProps {
  applications: JobApplication[];
  walletBalance: number;
  quotaLabel: string;
  postedJobs: MarketplaceListing[];
  restrictWalletBalances?: boolean;
  onUpdateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  onPostJob: (listing: MarketplaceListing) => { ok: boolean; message: string };
  onOpenProjectPlans: () => void;
}

export function EmployerWorkspace({
  applications,
  walletBalance,
  quotaLabel,
  postedJobs,
  restrictWalletBalances = true,
  onUpdateApplicationStatus,
  onPostJob,
  onOpenProjectPlans,
}: EmployerWorkspaceProps) {
  const { formatPrice } = useCurrency();
  const [title, setTitle] = useState('');
  const [company, setCompany] = useState('');
  const [location, setLocation] = useState('Remote Africa');
  const [rate, setRate] = useState('');
  const [summary, setSummary] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleCreateJob = (e: FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 4 || company.trim().length < 2 || summary.trim().length < 15) {
      setFeedback({
        ok: false,
        text: 'Enter a role title, company name, and scope summary (15+ characters).',
      });
      return;
    }
    const res = onPostJob({
      id: `emp-job-${Date.now()}`,
      category: 'jobs',
      title: title.trim(),
      organization: company.trim(),
      location: location.trim() || 'Remote Global',
      arrangement: 'Full-Time / Contract',
      rateLabel: rate.trim() || 'Competitive budget',
      summary: summary.trim(),
      details: [
        'Published directly from the Employer Dashboard.',
        'Applicants route straight into your Applicant Manager inbox.',
        'Reviewed by the platform moderation desk for quality assurance.',
      ],
      postedLabel: 'Posted just now',
      audienceTag: 'Job Seekers & Freelancers',
      ctaLabel: 'Apply for Role',
    });
    setFeedback({ ok: res.ok, text: res.message });
    if (res.ok) {
      setTitle('');
      setCompany('');
      setRate('');
      setSummary('');
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DDE3E0]">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
            Employer &amp; Hiring Desk
          </h2>
          <p className="mt-1 text-sm text-[#48544F]">
            Publish roles, track monthly posting quotas, and review incoming candidates.
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenProjectPlans}
          className="h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer inline-flex items-center gap-1.5"
        >
          <Wallet className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
          Manage Plans &amp; Wallet
        </button>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">GIGWORK Wallet</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
            {formatPrice(walletBalance)}
          </p>
          {restrictWalletBalances && (
            <p className="mt-1 text-[11px] text-[#92400E] flex items-center gap-1">
              <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
              Admin-managed only
            </p>
          )}
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Monthly posting quota</p>
          <p className="mt-2 font-display text-lg font-semibold text-[#111916]">{quotaLabel}</p>
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Active applicants</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            {applications.length}
          </p>
        </div>
      </div>

      {/* Quick Post Job Form */}
      <form
        onSubmit={handleCreateJob}
        className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4"
        noValidate
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Post a New Job or Contract
          </h3>
          <Plus className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Role title (e.g. Growth Marketer)"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="text"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="Location"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="text"
            value={rate}
            onChange={(e) => setRate(e.target.value)}
            placeholder="Budget (e.g. $1,800 / mo)"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
        </div>

        <textarea
          rows={2}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Brief description of deliverables, required skills, and timeline..."
          className="w-full p-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
        />

        {feedback && (
          <p
            className={`text-xs font-medium ${feedback.ok ? 'text-[#0D5C3E]' : 'text-[#B45309]'}`}
            role="status"
          >
            {feedback.text}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-[#66736D]">
            Requires an active Starter, Pro, or Elite posting quota. Published roles appear in the
            marketplace immediately.
          </p>
          <button
            type="submit"
            className="h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer whitespace-nowrap"
          >
            Publish Job Listing
          </button>
        </div>
      </form>

      {/* Applicant Management */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DDE3E0] flex items-center justify-between">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Applicant Review Queue ({applications.length})
          </h3>
          <span className="text-xs text-[#66736D]">{postedJobs.length} custom job posts live</span>
        </div>

        {applications.length === 0 ? (
          <p className="p-8 text-sm text-center text-[#66736D]">
            No applications received yet. Share your active roles to begin shortlisting candidates.
          </p>
        ) : (
          <div className="divide-y divide-[#EFF2F0]">
            {applications.map((app) => (
              <div
                key={app.id}
                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <p className="font-display text-base font-semibold text-[#111916]">
                    {app.applicantName}{' '}
                    <span className="text-xs font-sans font-normal text-[#66736D]">
                      · {app.applicantEmail}
                    </span>
                  </p>
                  <p className="text-xs text-[#48544F]">
                    Applied for <span className="font-medium text-[#111916]">{app.jobTitle}</span> ·{' '}
                    <span className="font-semibold text-[#0D5C3E]">
                      {APPLICATION_STATUS_LABELS[app.status]}
                    </span>
                  </p>
                  {app.note && (
                    <p className="text-xs text-[#66736D] max-w-2xl leading-relaxed">{app.note}</p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {(['shortlisted', 'interview', 'hired', 'declined'] as ApplicationStatus[]).map(
                    (status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => onUpdateApplicationStatus(app.id, status)}
                        className={`h-8 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                          app.status === status
                            ? 'bg-[#0D5C3E] border-[#0D5C3E] text-white'
                            : 'bg-white border-[#DDE3E0] text-[#48544F] hover:text-[#111916] hover:bg-[#F7F8F7]'
                        }`}
                      >
                        {APPLICATION_STATUS_LABELS[status]}
                      </button>
                    )
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================
   3. SERVICE PROVIDER DASHBOARD
   ================================================================ */
interface ProviderWorkspaceProps {
  bookings: ServiceBooking[];
  customServices: MarketplaceListing[];
  onUpdateBookingStatus: (id: string, status: BookingStatus) => void;
  onPublishService: (listing: MarketplaceListing) => { ok: boolean; message: string };
}

export function ProviderWorkspace({
  bookings,
  customServices,
  onUpdateBookingStatus,
  onPublishService,
}: ProviderWorkspaceProps) {
  const { formatPrice } = useCurrency();
  const [title, setTitle] = useState('');
  const [providerName, setProviderName] = useState('');
  const [price, setPrice] = useState('250');
  const [turnaround, setTurnaround] = useState('7 Days');
  const [summary, setSummary] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const totalOrderValue = bookings
    .filter((b) => b.status !== 'cancelled')
    .reduce((sum, b) => sum + b.priceAmount, 0);

  const handlePublish = (e: FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(price);
    if (title.trim().length < 4 || providerName.trim().length < 2 || summary.trim().length < 15) {
      setFeedback({
        ok: false,
        text: 'Enter a service name, studio/provider name, and description (15+ characters).',
      });
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFeedback({ ok: false, text: 'Enter a valid positive USD starting price.' });
      return;
    }

    const res = onPublishService({
      id: `srv-pro-${Date.now()}`,
      category: 'services',
      title: title.trim(),
      organization: providerName.trim(),
      location: 'Remote Global',
      arrangement: `Fixed Package · ${turnaround.trim() || '7 Days'}`,
      rateLabel: `From $${numericPrice} / project`,
      summary: summary.trim(),
      details: [
        `Fixed-scope package delivered within ${turnaround.trim() || '7 Days'}.`,
        'Supports secure Paystack, PayPal, and GIGWORK Wallet bookings.',
        'Order milestones tracked directly in your Service Provider Dashboard.',
      ],
      postedLabel: 'Accepting bookings',
      audienceTag: 'Employers & Businesses',
      ctaLabel: 'Request Booking',
    });

    setFeedback({ ok: res.ok, text: res.message });
    if (res.ok) {
      setTitle('');
      setProviderName('');
      setPrice('250');
      setSummary('');
    }
  };

  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-[#DDE3E0]">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
          Service Provider Studio
        </h2>
        <p className="mt-1 text-sm text-[#48544F]">
          Advertise bookable service packages, set transparent prices, and manage client orders.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Booked order volume</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
            {formatPrice(totalOrderValue)}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Active client orders</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            {bookings.filter((b) => b.status !== 'completed' && b.status !== 'cancelled').length}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Published packages</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            {customServices.length}
          </p>
        </div>
      </div>

      {/* Publish Service Package */}
      <form
        onSubmit={handlePublish}
        className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4"
        noValidate
      >
        <h3 className="font-display text-lg font-semibold text-[#111916]">
          Advertise a New Service Package
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Service title"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="text"
            value={providerName}
            onChange={(e) => setProviderName(e.target.value)}
            placeholder="Your name or studio"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="number"
            min="1"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="Price (USD)"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm font-mono focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="text"
            value={turnaround}
            onChange={(e) => setTurnaround(e.target.value)}
            placeholder="Delivery (e.g. 7 Days)"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
        </div>
        <textarea
          rows={2}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Describe deliverables, revisions included, and ideal client..."
          className="w-full p-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
        />
        {feedback && (
          <p
            className={`text-xs font-medium ${feedback.ok ? 'text-[#0D5C3E]' : 'text-[#B45309]'}`}
            role="status"
          >
            {feedback.text}
          </p>
        )}
        <div className="flex justify-end">
          <button
            type="submit"
            className="h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
          >
            Publish Service to Marketplace
          </button>
        </div>
      </form>

      {/* Incoming Service Bookings */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DDE3E0]">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Client Bookings &amp; Orders ({bookings.length})
          </h3>
        </div>
        {bookings.length === 0 ? (
          <p className="p-8 text-sm text-center text-[#66736D]">
            No service bookings yet. Incoming Paystack and Wallet orders appear here.
          </p>
        ) : (
          <div className="divide-y divide-[#EFF2F0]">
            {bookings.map((order) => (
              <div
                key={order.id}
                className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <p className="font-display text-base font-semibold text-[#111916]">
                    {order.serviceTitle}
                  </p>
                  <p className="text-xs text-[#48544F]">
                    Client: <span className="font-medium text-[#111916]">{order.clientName}</span> ·{' '}
                    {order.paymentMethod} ({order.paymentReference}) ·{' '}
                    <span className="font-mono font-medium text-[#0D5C3E] tabular-nums">
                      {formatPrice(order.priceAmount)}
                    </span>
                  </p>
                  <p className="text-xs text-[#66736D] max-w-2xl">{order.brief}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <span className="text-xs font-semibold text-[#0D5C3E] mr-1">
                    {BOOKING_STATUS_LABELS[order.status]}
                  </span>
                  {(['accepted', 'in_progress', 'completed'] as BookingStatus[]).map((status) => (
                    <button
                      key={status}
                      type="button"
                      onClick={() => onUpdateBookingStatus(order.id, status)}
                      className={`h-8 px-3 rounded-md text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                        order.status === status
                          ? 'bg-[#0D5C3E] border-[#0D5C3E] text-white'
                          : 'bg-white border-[#DDE3E0] text-[#48544F] hover:bg-[#F7F8F7]'
                      }`}
                    >
                      {BOOKING_STATUS_LABELS[status]}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ================================================================
   4. AFFILIATE & PARTNER DASHBOARD
   ================================================================ */
interface AffiliateWorkspaceProps {
  profile: UserProfile;
  commissions: AffiliateCommissionRecord[];
  withdrawals: WithdrawalRecord[];
  restrictAffiliateBalances: boolean;
  onRequestWithdrawal: (amount: number, method: string) => { ok: boolean; message: string };
}

export function AffiliateWorkspace({
  profile,
  commissions,
  withdrawals,
  restrictAffiliateBalances,
  onRequestWithdrawal,
}: AffiliateWorkspaceProps) {
  const { formatPrice } = useCurrency();
  const [copied, setCopied] = useState(false);
  const [withdrawAmount, setWithdrawAmount] = useState('50');
  const [payoutMethod, setPayoutMethod] = useState('Paystack');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const referralLink = `https://www.gigworksite.com/?ref=${profile.referralCode}`;
  const totalCommission = commissions.reduce((sum, c) => sum + c.commissionAmount, 0);
  const approvedCommission = commissions
    .filter((c) => c.status === 'paid' || c.status === 'approved')
    .reduce((sum, c) => sum + c.commissionAmount, 0);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleWithdraw = (e: FormEvent) => {
    e.preventDefault();
    const res = onRequestWithdrawal(Number(withdrawAmount), payoutMethod);
    setFeedback({ ok: res.ok, text: res.message });
  };

  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-[#DDE3E0]">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
          Affiliate &amp; Referral Programme
        </h2>
        <p className="mt-1 text-sm text-[#48544F]">
          Share your unique link, track referred conversions, and review commission reports.
        </p>
      </div>

      {restrictAffiliateBalances && (
        <div className="rounded-lg border border-[#FCD34D] bg-[#FFFBEB] p-4 flex items-start gap-3 text-sm text-[#92400E]">
          <Lock className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
          <p className="leading-relaxed">
            Platform policy currently restricts spending or withdrawing affiliate commission
            balances. Referral tracking and earnings reporting remain active below.
          </p>
        </div>
      )}

      {/* Referral Link Box */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-3">
        <p className="text-xs font-medium text-[#66736D]">Your personal referral link</p>
        <div className="flex flex-col sm:flex-row gap-3">
          <input
            type="text"
            readOnly
            value={referralLink}
            aria-label="Personal referral link"
            className="flex-1 h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] font-mono text-xs sm:text-sm text-[#111916]"
          />
          <button
            type="button"
            onClick={handleCopy}
            className="h-11 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer inline-flex items-center justify-center gap-2 whitespace-nowrap"
          >
            {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
            {copied ? 'Link Copied' : 'Copy Referral Link'}
          </button>
        </div>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Total referral clicks</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            {profile.referralClicks}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Total commissions logged</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
            {formatPrice(totalCommission)}
          </p>
        </div>
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-5">
          <p className="text-xs text-[#66736D]">Approved / paid commissions</p>
          <p className="mt-2 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            {formatPrice(approvedCommission)}
          </p>
        </div>
      </div>

      {/* Commission Report Table */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DDE3E0]">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Commission Earnings Report
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F7F8F7] text-xs text-[#66736D] border-b border-[#DDE3E0]">
              <tr>
                <th className="px-6 py-3 font-medium">Partner</th>
                <th className="px-6 py-3 font-medium">Referred Sale</th>
                <th className="px-6 py-3 font-medium">Rate</th>
                <th className="px-6 py-3 font-medium">Commission</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF2F0]">
              {commissions.map((item) => (
                <tr key={item.id}>
                  <td className="px-6 py-3.5 font-medium text-[#111916]">{item.partnerName}</td>
                  <td className="px-6 py-3.5 text-[#48544F]">{item.referredEntity}</td>
                  <td className="px-6 py-3.5 font-mono text-xs tabular-nums text-[#48544F]">
                    {item.ratePercent}%
                  </td>
                  <td className="px-6 py-3.5 font-mono text-xs font-medium text-[#0D5C3E] tabular-nums">
                    {formatPrice(item.commissionAmount)}
                  </td>
                  <td className="px-6 py-3.5 text-xs font-medium text-[#111916] capitalize">
                    {item.status}
                  </td>
                  <td className="px-6 py-3.5 font-mono text-xs text-[#66736D] text-right tabular-nums whitespace-nowrap">
                    {item.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Withdrawal Request Form */}
      <form
        onSubmit={handleWithdraw}
        className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Request Affiliate Withdrawal
          </h3>
          {restrictAffiliateBalances && (
            <span className="text-xs font-medium text-[#B45309] inline-flex items-center gap-1">
              <Lock className="w-3.5 h-3.5" aria-hidden="true" />
              Restricted by Admin
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
          <div>
            <label className="block text-xs font-medium text-[#111916] mb-1.5">Amount (USD)</label>
            <input
              type="number"
              min="10"
              disabled={restrictAffiliateBalances}
              value={withdrawAmount}
              onChange={(e) => setWithdrawAmount(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm font-mono disabled:opacity-50"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111916] mb-1.5">Payout method</label>
            <select
              disabled={restrictAffiliateBalances}
              value={payoutMethod}
              onChange={(e) => setPayoutMethod(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm disabled:opacity-50"
            >
              <option value="Paystack">Paystack</option>
              <option value="M-Pesa">M-Pesa</option>
              <option value="PayPal">PayPal</option>
              <option value="Flutterwave">Flutterwave</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={restrictAffiliateBalances}
            className="h-10 px-5 rounded-md bg-[#111916] text-white text-sm font-medium hover:bg-[#0D5C3E] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
          >
            Submit Request
          </button>
        </div>

        {feedback && (
          <p
            className={`text-xs font-medium flex items-center gap-1.5 ${
              feedback.ok ? 'text-[#0D5C3E]' : 'text-[#B45309]'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
            {feedback.text}
          </p>
        )}

        {withdrawals.length > 0 && (
          <p className="text-xs text-[#66736D] pt-2 border-t border-[#EFF2F0]">
            Recent platform payout queue: {withdrawals.filter((w) => w.status === 'pending').length}{' '}
            pending review.
          </p>
        )}
      </form>
    </div>
  );
}
