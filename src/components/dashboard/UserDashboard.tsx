import { useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Briefcase,
  Building2,
  CreditCard,
  GraduationCap,
  Layers,
  Menu,
  MessageSquare,
  Percent,
  ShieldCheck,
  UserCheck,
  X,
} from 'lucide-react';
import type { MarketplaceListing } from '../../data/marketplaceData';
import type { AcademyCourse } from '../../data/academyData';
import type {
  AffiliateCommissionRecord,
  InstitutionalApplication,
  PaymentRecord,
  WithdrawalRecord,
} from '../../data/adminData';
import type { MembershipRegistration } from '../MembershipSignupModal';
import type {
  AppNotification,
  ApplicationStatus,
  BookingStatus,
  DashboardRole,
  JobApplication,
  MessageThread,
  SecuritySettings,
  ServiceBooking,
  UserProfile,
} from '../../data/platformPortalData';
import {
  AffiliateWorkspace,
  EmployerWorkspace,
  FreelancerWorkspace,
  ProviderWorkspace,
} from './RoleWorkspacePanels';
import {
  BillingMembershipPanel,
  InstitutionDeskPanel,
  MessagesPanel,
  NotificationsPanel,
  SecurityProfilePanel,
} from './PortalUtilityPanels';

type PortalTab =
  | 'workspace'
  | 'messages'
  | 'notifications'
  | 'billing'
  | 'institutions'
  | 'security';

interface UserDashboardProps {
  initialRole?: DashboardRole;
  profile: UserProfile;
  security: SecuritySettings;
  applications: JobApplication[];
  bookings: ServiceBooking[];
  savedListings: MarketplaceListing[];
  customListings: MarketplaceListing[];
  enrolledCourses: AcademyCourse[];
  completedLessonsMap: Record<string, string[]>;
  quizPassedMap: Record<string, boolean>;
  registrations: Record<string, MembershipRegistration>;
  payments: PaymentRecord[];
  affiliates: AffiliateCommissionRecord[];
  withdrawals: WithdrawalRecord[];
  institutionalApps: InstitutionalApplication[];
  threads: MessageThread[];
  notifications: AppNotification[];
  walletBalance: number;
  quotaLabel: string;
  restrictAffiliateBalances: boolean;
  restrictWalletBalances: boolean;
  businessEmail: string;
  onExit: () => void;
  onBrowseMarketplace: (category: 'jobs' | 'services') => void;
  onOpenCourse: (courseId: string) => void;
  onOpenProjectPlans: () => void;
  onUpdateApplicationStatus: (appId: string, status: ApplicationStatus) => void;
  onPostJob: (listing: MarketplaceListing) => { ok: boolean; message: string };
  onUpdateBookingStatus: (bookingId: string, status: BookingStatus) => void;
  onPublishService: (listing: MarketplaceListing) => { ok: boolean; message: string };
  onRequestWithdrawal: (amount: number, method: string) => { ok: boolean; message: string };
  onSendReply: (threadId: string, body: string) => void;
  onMarkThreadRead: (threadId: string) => void;
  onMarkNotificationRead: (id: string) => void;
  onMarkAllNotificationsRead: () => void;
  onRenewMembership: (tierId: string, paystackRef: string) => void;
  onSubmitInstitutionApp: (app: InstitutionalApplication) => void;
  onSaveProfile: (next: UserProfile) => void;
  onUpdateSecurity: (next: SecuritySettings) => void;
  onExportData: () => void;
}

const ROLE_OPTIONS: Array<{ id: DashboardRole; label: string; icon: typeof UserCheck }> = [
  { id: 'freelancer', label: 'Freelancer', icon: UserCheck },
  { id: 'employer', label: 'Employer', icon: Building2 },
  { id: 'provider', label: 'Service Provider', icon: Briefcase },
  { id: 'affiliate', label: 'Affiliate', icon: Percent },
];

export function UserDashboard(props: UserDashboardProps) {
  const [role, setRole] = useState<DashboardRole>(props.initialRole ?? 'freelancer');
  const [tab, setTab] = useState<PortalTab>('workspace');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const unreadMessages = props.threads.filter((t) => t.unread).length;
  const unreadNotifications = props.notifications.filter((n) => !n.read).length;

  const postedJobs = props.customListings.filter((l) => l.category === 'jobs');
  const customServices = props.customListings.filter((l) => l.category === 'services');

  const selectTab = (next: PortalTab) => {
    setTab(next);
    setMobileMenuOpen(false);
  };

  const tabTitles: Record<PortalTab, string> = {
    workspace: `${ROLE_OPTIONS.find((r) => r.id === role)?.label ?? 'Role'} Dashboard`,
    messages: 'Internal Messages',
    notifications: 'Notifications',
    billing: 'Memberships & Billing',
    institutions: 'Institutional Partnerships',
    security: 'Profile & Security',
  };

  const Sidebar = (
    <div className="flex flex-col h-full bg-[#0F1A16] text-white">
      <div className="px-5 py-5 border-b border-[#263A32] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <img
            src="/assets/aistudio/FullLogo_3b04a688.jpg"
            alt="GIGWORK SITE"
            className="h-9 w-auto rounded-sm shrink-0"
          />
          <div className="min-w-0">
            <p className="font-display text-sm font-semibold text-white truncate">Member Portal</p>
            <p className="text-[11px] text-[#91A59D] truncate">{props.profile.fullName}</p>
          </div>
        </div>
        <button
          type="button"
          aria-label="Close portal menu"
          onClick={() => setMobileMenuOpen(false)}
          className="lg:hidden inline-flex items-center justify-center w-8 h-8 rounded-md text-[#C9D4CF] hover:bg-[#172620]"
        >
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
        {/* Role Dashboards Switcher */}
        <div className="space-y-1">
          <p className="px-2.5 text-[11px] font-medium text-[#91A59D]">Role Dashboards</p>
          {ROLE_OPTIONS.map((item) => {
            const Icon = item.icon;
            const active = tab === 'workspace' && role === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setRole(item.id);
                  selectTab('workspace');
                }}
                className={`w-full flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#0D5C3E] text-white'
                    : 'text-[#C9D4CF] hover:bg-[#172620] hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Account & Communication */}
        <div className="space-y-1">
          <p className="px-2.5 text-[11px] font-medium text-[#91A59D]">Workspace &amp; Tools</p>
          {(
            [
              { id: 'messages', label: 'Messages', icon: MessageSquare, count: unreadMessages },
              { id: 'notifications', label: 'Notifications', icon: Bell, count: unreadNotifications },
              { id: 'billing', label: 'Memberships & Billing', icon: CreditCard, count: 0 },
              { id: 'institutions', label: 'Institutional Desk', icon: GraduationCap, count: 0 },
              { id: 'security', label: 'Profile & Security', icon: ShieldCheck, count: 0 },
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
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
                {item.count > 0 && (
                  <span className="font-mono text-[11px] tabular-nums text-[#F59E0B]">
                    {item.count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="p-3 border-t border-[#263A32] space-y-2">
        <a
          href={`mailto:${props.businessEmail}`}
          className="block px-2.5 py-1.5 text-[11px] text-[#91A59D] hover:text-white truncate"
        >
          Support: {props.businessEmail}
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
        {Sidebar}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden flex bg-[#0F1A16]/60"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileMenuOpen(false);
          }}
        >
          <div className="w-64 max-w-[82vw] h-full">{Sidebar}</div>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-[#DDE3E0] px-4 sm:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              aria-label="Open portal navigation"
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDE3E0]"
            >
              <Menu className="w-4 h-4" />
            </button>
            <div className="text-sm text-[#66736D] truncate">
              <span>Member Portal</span>
              <span className="mx-2">/</span>
              <span className="font-medium text-[#111916]">{tabTitles[tab]}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => selectTab('notifications')}
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#111916] hover:bg-[#F7F8F7] cursor-pointer whitespace-nowrap"
            >
              <Bell className="w-3.5 h-3.5 text-[#0D5C3E]" aria-hidden="true" />
              <span className="hidden sm:inline">Alerts</span>
              {unreadNotifications > 0 && (
                <span className="font-mono text-[#B45309] tabular-nums">
                  ({unreadNotifications})
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={props.onExit}
              className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#111916] hover:bg-[#F7F8F7] cursor-pointer whitespace-nowrap"
            >
              <Layers className="w-3.5 h-3.5 text-[#0D5C3E] hidden sm:inline" aria-hidden="true" />
              Website
            </button>
          </div>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1280px] w-full mx-auto">
          {tab === 'workspace' && role === 'freelancer' && (
            <FreelancerWorkspace
              profile={props.profile}
              applications={props.applications}
              savedListings={props.savedListings}
              enrolledCourses={props.enrolledCourses}
              completedLessonsMap={props.completedLessonsMap}
              quizPassedMap={props.quizPassedMap}
              onOpenCourse={props.onOpenCourse}
              onBrowseMarketplace={props.onBrowseMarketplace}
              onOpenMessages={() => selectTab('messages')}
              onOpenSecurity={() => selectTab('security')}
            />
          )}
          {tab === 'workspace' && role === 'employer' && (
            <EmployerWorkspace
              applications={props.applications}
              walletBalance={props.walletBalance}
              quotaLabel={props.quotaLabel}
              postedJobs={postedJobs}
              restrictWalletBalances={props.restrictWalletBalances}
              onUpdateApplicationStatus={props.onUpdateApplicationStatus}
              onPostJob={props.onPostJob}
              onOpenProjectPlans={props.onOpenProjectPlans}
            />
          )}
          {tab === 'workspace' && role === 'provider' && (
            <ProviderWorkspace
              bookings={props.bookings}
              customServices={customServices}
              onUpdateBookingStatus={props.onUpdateBookingStatus}
              onPublishService={props.onPublishService}
            />
          )}
          {tab === 'workspace' && role === 'affiliate' && (
            <AffiliateWorkspace
              profile={props.profile}
              commissions={props.affiliates}
              withdrawals={props.withdrawals}
              restrictAffiliateBalances={props.restrictAffiliateBalances}
              onRequestWithdrawal={props.onRequestWithdrawal}
            />
          )}
          {tab === 'messages' && (
            <MessagesPanel
              threads={props.threads}
              onSendReply={props.onSendReply}
              onMarkThreadRead={props.onMarkThreadRead}
            />
          )}
          {tab === 'notifications' && (
            <NotificationsPanel
              notifications={props.notifications}
              onMarkRead={props.onMarkNotificationRead}
              onMarkAllRead={props.onMarkAllNotificationsRead}
            />
          )}
          {tab === 'billing' && (
            <BillingMembershipPanel
              registrations={props.registrations}
              payments={props.payments}
              restrictAffiliateBalances={props.restrictAffiliateBalances}
              onRenewMembership={props.onRenewMembership}
            />
          )}
          {tab === 'institutions' && (
            <InstitutionDeskPanel
              applications={props.institutionalApps}
              onSubmitApplication={props.onSubmitInstitutionApp}
            />
          )}
          {tab === 'security' && (
            <SecurityProfilePanel
              profile={props.profile}
              security={props.security}
              onSaveProfile={props.onSaveProfile}
              onUpdateSecurity={props.onUpdateSecurity}
              onExportData={props.onExportData}
            />
          )}
        </main>
      </div>
    </div>
  );
}
