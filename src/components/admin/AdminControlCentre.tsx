import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  BarChart3,
  BookOpen,
  Briefcase,
  Building2,
  CheckSquare,
  CreditCard,
  GraduationCap,
  HardDrive,
  Layers,
  Mail,
  Menu,
  Percent,
  Settings,
  ShieldCheck,
  Users,
  Wallet,
  X,
} from 'lucide-react';
import {
  type AdminModuleId,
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
} from '../../data/adminData';
import type { MembershipRegistration } from '../MembershipSignupModal';
import { InstitutionalReviewPanel } from './InstitutionalReviewPanel';
import { AcademyAdminPanel } from './AcademyAdminPanel';
import { GoogleDriveVaultSection } from '../GoogleDriveVaultSection';
import type { InstructorSubmission } from '../../data/academyData';
import {
  EmployersPanel,
  FreelancerVerificationPanel,
  MembershipsAdminPanel,
  ModerationQueuePanel,
  UsersPanel,
} from './AdminOperationsPanels';
import {
  AffiliatesPanel,
  AnalyticsPanel,
  DisputesPanel,
  PaymentsPanel,
  WebsiteConfigPanel,
  WithdrawalsPanel,
} from './AdminFinanceAndConfigPanels';

interface AdminControlCentreProps {
  onExit: () => void;
  users: AdminUserRecord[];
  employers: EmployerRecord[];
  freelancers: FreelancerVerificationRecord[];
  jobs: ListingModerationRecord[];
  services: ListingModerationRecord[];
  payments: PaymentRecord[];
  affiliates: AffiliateCommissionRecord[];
  withdrawals: WithdrawalRecord[];
  institutionalApps: InstitutionalApplication[];
  disputes: DisputeRecord[];
  registrations: Record<string, MembershipRegistration>;
  websiteConfig: WebsiteConfig;
  instructorSubmissions: InstructorSubmission[];
  liveAcademyCourseCount: number;
  walletBalance: number;
  onAdminUpdateWallet: (nextBalance: number, reason: string) => void;
  onUpdateUserStatus: (id: string, status: AdminUserRecord['status']) => void;
  onUpdateEmployer: (id: string, patch: Partial<EmployerRecord>) => void;
  onUpdateFreelancer: (
    id: string,
    status: FreelancerVerificationRecord['status'],
    note: string
  ) => void;
  onModerateJob: (id: string, status: ListingModerationRecord['status'], note: string) => void;
  onModerateService: (id: string, status: ListingModerationRecord['status'], note: string) => void;
  onModerateAcademySubmission: (
    id: string,
    status: InstructorSubmission['status'],
    note: string
  ) => void;
  onActivateRegistration: (tierId: string) => void;
  onUpdatePayment: (id: string, status: PaymentRecord['status']) => void;
  onUpdateAffiliate: (id: string, status: AffiliateCommissionRecord['status']) => void;
  onUpdateWithdrawal: (id: string, status: WithdrawalRecord['status'], note: string) => void;
  onInstitutionalDecision: (
    id: string,
    status: InstitutionalApplication['status'],
    note: string
  ) => void;
  onUpdateDispute: (id: string, status: DisputeRecord['status'], note: string) => void;
  onSaveConfig: (next: WebsiteConfig) => void;
}

const NAV_GROUPS: Array<{
  title: string;
  items: Array<{ id: AdminModuleId; label: string; icon: typeof BarChart3 }>;
}> = [
  {
    title: 'Overview',
    items: [
      { id: 'analytics', label: 'Platform Analytics', icon: BarChart3 },
      { id: 'institutions', label: 'Institutional Apps', icon: GraduationCap },
    ],
  },
  {
    title: 'People & Moderation',
    items: [
      { id: 'users', label: 'User Management', icon: Users },
      { id: 'employers', label: 'Employer Management', icon: Building2 },
      { id: 'freelancers', label: 'Freelancer Verify', icon: ShieldCheck },
      { id: 'jobs', label: 'Job Approvals', icon: Briefcase },
      { id: 'services', label: 'Service Approvals', icon: CheckSquare },
      { id: 'academy', label: 'Academy Courses', icon: BookOpen },
      { id: 'memberships', label: 'Memberships', icon: Layers },
    ],
  },
  {
    title: 'Finance & Cases',
    items: [
      { id: 'payments', label: 'Payment Monitoring', icon: CreditCard },
      { id: 'affiliates', label: 'Affiliate Commissions', icon: Percent },
      { id: 'withdrawals', label: 'Withdrawals', icon: Wallet },
      { id: 'disputes', label: 'Complaints & Disputes', icon: AlertTriangle },
    ],
  },
  {
    title: 'System',
    items: [
      { id: 'drive', label: 'Google Drive Vault', icon: HardDrive },
      { id: 'config', label: 'Website Config', icon: Settings },
    ],
  },
];

const MODULE_TITLES: Record<AdminModuleId, string> = {
  analytics: 'Platform Analytics',
  institutions: 'Institutional Applications',
  users: 'User Management',
  employers: 'Employer Management',
  freelancers: 'Freelancer Verification',
  jobs: 'Job Approval & Rejection',
  services: 'Service Approval',
  academy: 'Digital Academy Courses',
  memberships: 'Membership Management',
  payments: 'Payment Monitoring',
  affiliates: 'Affiliate Commissions',
  withdrawals: 'Withdrawal Approvals',
  disputes: 'Complaints & Disputes',
  drive: 'Google Drive Vault & Asset Sync',
  config: 'Website Configuration',
};

export function AdminControlCentre(props: AdminControlCentreProps) {
  const [activeModule, setActiveModule] = useState<AdminModuleId>('analytics');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const pendingCounts = useMemo(
    () => ({
      institutions: props.institutionalApps.filter(
        (a) => a.status === 'pending' || a.status === 'needs_info'
      ).length,
      freelancers: props.freelancers.filter((f) => f.status === 'pending').length,
      jobs: props.jobs.filter((j) => j.status === 'pending').length,
      services: props.services.filter((s) => s.status === 'pending').length,
      academy: props.instructorSubmissions.filter(
        (s) => s.status === 'pending' || s.status === 'needs_edits'
      ).length,
      withdrawals: props.withdrawals.filter((w) => w.status === 'pending').length,
      disputes: props.disputes.filter(
        (d) => d.status === 'open' || d.status === 'investigating' || d.status === 'escalated'
      ).length,
    }),
    [
      props.institutionalApps,
      props.freelancers,
      props.jobs,
      props.services,
      props.instructorSubmissions,
      props.withdrawals,
      props.disputes,
    ]
  );

  const completedRevenue = useMemo(
    () =>
      props.payments
        .filter((p) => p.status === 'completed')
        .reduce((sum, p) => sum + p.amount, 0),
    [props.payments]
  );

  const handleSelect = (id: AdminModuleId) => {
    setActiveModule(id);
    setMobileMenuOpen(false);
  };

  const SidebarContent = (
    <div className="flex flex-col h-full bg-[#0F1A16] text-white">
      <div className="px-5 py-5 border-b border-[#263A32] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/assets/aistudio/FullLogo_3b04a688.jpg"
            alt="GIGWORK SITE"
            className="h-9 w-auto rounded-sm shrink-0"
          />
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold text-white truncate">Admin Centre</p>
            <p className="text-[11px] text-[#91A59D] truncate">GIGWORK SITE</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close admin sidebar"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-md text-[#C9D4CF] hover:bg-[#172620]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <nav aria-label="Administrator modules" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {NAV_GROUPS.map((group) => (
          <div key={group.title} className="space-y-1">
            <p className="px-2.5 text-[11px] font-medium text-[#91A59D]">{group.title}</p>
            {group.items.map((item) => {
              const Icon = item.icon;
              const active = activeModule === item.id;
              const count = pendingCounts[item.id as keyof typeof pendingCounts];

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center justify-between gap-2 px-2.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0D5C3E] text-white'
                      : 'text-[#C9D4CF] hover:bg-[#172620] hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span className="truncate">{item.label}</span>
                  </span>
                  {typeof count === 'number' && count > 0 && (
                    <span
                      className={`font-mono text-[11px] tabular-nums shrink-0 ${
                        active ? 'text-white' : 'text-[#F59E0B]'
                      }`}
                    >
                      {count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-[#263A32] space-y-2.5">
        <a
          href={`mailto:${props.websiteConfig.businessEmail}`}
          className="flex items-center gap-2 px-2.5 py-2 rounded-md text-xs text-[#C9D4CF] hover:bg-[#172620] hover:text-white transition-colors truncate"
          title={`Business email: ${props.websiteConfig.businessEmail}`}
        >
          <Mail className="w-3.5 h-3.5 text-[#7FC3A8] shrink-0" aria-hidden="true" />
          <span className="truncate">{props.websiteConfig.businessEmail}</span>
        </a>
        <button
          type="button"
          onClick={props.onExit}
          className="w-full h-10 px-3 rounded-md border border-[#263A32] bg-[#172620] text-xs font-medium text-white hover:bg-[#1f332b] transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          Back to Website
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F7F8F7] text-[#111916] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 sticky top-0 h-screen border-r border-[#263A32]">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-[#0F1A16]/60"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-64 max-w-[80vw] h-full">{SidebarContent}</div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#DDE3E0] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open admin menu"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDE3E0] text-[#111916]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-sm text-[#66736D] truncate">
              <span>Admin Centre</span>
              <span className="mx-2">/</span>
              <span className="font-medium text-[#111916]">{MODULE_TITLES[activeModule]}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href={`mailto:${props.websiteConfig.businessEmail}`}
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#48544F] hover:text-[#0D5C3E] transition-colors whitespace-nowrap"
            >
              <Mail className="w-3.5 h-3.5 text-[#0D5C3E]" aria-hidden="true" />
              {props.websiteConfig.businessEmail}
            </a>
            <button
              type="button"
              onClick={props.onExit}
              className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#111916] hover:bg-[#F7F8F7] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Exit Admin
            </button>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1320px] w-full mx-auto">
          {activeModule === 'analytics' && (
            <AnalyticsPanel
              pendingCounts={pendingCounts}
              completedRevenue={completedRevenue}
              totalUsers={props.users.length + Object.keys(props.registrations).length}
              onNavigate={setActiveModule}
            />
          )}
          {activeModule === 'institutions' && (
            <InstitutionalReviewPanel
              applications={props.institutionalApps}
              onDecision={props.onInstitutionalDecision}
            />
          )}
          {activeModule === 'users' && (
            <UsersPanel users={props.users} onUpdateStatus={props.onUpdateUserStatus} />
          )}
          {activeModule === 'employers' && (
            <EmployersPanel
              employers={props.employers}
              onUpdateEmployer={props.onUpdateEmployer}
            />
          )}
          {activeModule === 'freelancers' && (
            <FreelancerVerificationPanel
              records={props.freelancers}
              onUpdate={props.onUpdateFreelancer}
            />
          )}
          {activeModule === 'jobs' && (
            <ModerationQueuePanel
              heading="Job Approval & Rejection"
              description="Review new remote, hybrid, and contract role submissions before publishing to the live marketplace."
              items={props.jobs}
              onModerate={props.onModerateJob}
            />
          )}
          {activeModule === 'services' && (
            <ModerationQueuePanel
              heading="Service Approval"
              description="Audit professional service packages, pricing clarity, and deliverables before listing."
              items={props.services}
              onModerate={props.onModerateService}
            />
          )}
          {activeModule === 'academy' && (
            <AcademyAdminPanel
              submissions={props.instructorSubmissions}
              liveCourseCount={props.liveAcademyCourseCount}
              onModerate={props.onModerateAcademySubmission}
            />
          )}
          {activeModule === 'memberships' && (
            <MembershipsAdminPanel
              registrations={props.registrations}
              onActivateRegistration={props.onActivateRegistration}
            />
          )}
          {activeModule === 'payments' && (
            <PaymentsPanel
              payments={props.payments}
              walletBalance={props.walletBalance}
              restrictWalletBalances={props.websiteConfig.restrictWalletBalances}
              onUpdateStatus={props.onUpdatePayment}
              onAdminUpdateWallet={props.onAdminUpdateWallet}
            />
          )}
          {activeModule === 'affiliates' && (
            <AffiliatesPanel
              commissions={props.affiliates}
              restrictAffiliateBalances={props.websiteConfig.restrictAffiliateBalances}
              onUpdateStatus={props.onUpdateAffiliate}
            />
          )}
          {activeModule === 'withdrawals' && (
            <WithdrawalsPanel
              withdrawals={props.withdrawals}
              restrictAffiliateBalances={props.websiteConfig.restrictAffiliateBalances}
              onUpdateStatus={props.onUpdateWithdrawal}
            />
          )}
          {activeModule === 'disputes' && (
            <DisputesPanel
              disputes={props.disputes}
              onUpdateDispute={props.onUpdateDispute}
            />
          )}
          {activeModule === 'drive' && <GoogleDriveVaultSection embedded />}
          {activeModule === 'config' && (
            <WebsiteConfigPanel config={props.websiteConfig} onSave={props.onSaveConfig} />
          )}
        </main>
      </div>
    </div>
  );
}
