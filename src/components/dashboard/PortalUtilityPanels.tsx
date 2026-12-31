import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Bell,
  CheckCheck,
  CheckCircle2,
  Download,
  GraduationCap,
  Lock,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { MembershipRegistration } from '../MembershipSignupModal';
import { MEMBERSHIP_TIERS, PAYMENT_LINKS } from '../../data/membershipData';
import type { InstitutionalApplication, PaymentRecord } from '../../data/adminData';
import type {
  AppNotification,
  MessageThread,
  SecuritySettings,
  UserProfile,
} from '../../data/platformPortalData';
import { useCurrency } from '../../context/CurrencyContext';

/* ================================================================
   1. INTERNAL MESSAGING INBOX
   ================================================================ */
interface MessagesPanelProps {
  threads: MessageThread[];
  onSendReply: (threadId: string, body: string) => void;
  onMarkThreadRead: (threadId: string) => void;
}

export function MessagesPanel({
  threads,
  onSendReply,
  onMarkThreadRead,
}: MessagesPanelProps) {
  const [selectedId, setSelectedId] = useState<string>(threads[0]?.id ?? '');
  const [draft, setDraft] = useState('');

  const activeThread = threads.find((t) => t.id === selectedId) ?? threads[0] ?? null;

  const handleSelect = (thread: MessageThread) => {
    setSelectedId(thread.id);
    if (thread.unread) onMarkThreadRead(thread.id);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activeThread || !draft.trim()) return;
    onSendReply(activeThread.id, draft.trim());
    setDraft('');
  };

  return (
    <div className="space-y-6">
      <div className="pb-5 border-b border-[#DDE3E0]">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
          Internal Messages
        </h2>
        <p className="mt-1 text-sm text-[#48544F]">
          Communicate directly with employers, service clients, institutional reviewers, and support.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 rounded-lg border border-[#DDE3E0] bg-white overflow-hidden min-h-[460px]">
        {/* Thread list */}
        <aside className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#DDE3E0] divide-y divide-[#EFF2F0] max-h-[520px] overflow-y-auto">
          {threads.length === 0 ? (
            <p className="p-6 text-sm text-[#66736D]">No message threads yet.</p>
          ) : (
            threads.map((thread) => {
              const selected = activeThread?.id === thread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  onClick={() => handleSelect(thread)}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    selected ? 'bg-[#E6F0EC]/70' : 'hover:bg-[#F7F8F7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[#111916] truncate">
                      {thread.participant}
                    </span>
                    {thread.unread && (
                      <span className="text-[11px] font-medium text-[#0D5C3E] shrink-0">New</span>
                    )}
                  </div>
                  <p className="text-xs font-medium text-[#48544F] truncate mt-0.5">
                    {thread.subject}
                  </p>
                  <p className="text-[11px] text-[#66736D] mt-1">
                    {thread.participantRole} · {thread.updatedAt}
                  </p>
                </button>
              );
            })
          )}
        </aside>

        {/* Active conversation */}
        <div className="lg:col-span-8 flex flex-col">
          {activeThread ? (
            <>
              <div className="px-6 py-4 border-b border-[#DDE3E0] bg-[#F7F8F7]">
                <h3 className="font-display text-base font-semibold text-[#111916]">
                  {activeThread.subject}
                </h3>
                <p className="text-xs text-[#66736D]">
                  {activeThread.participant} · {activeThread.participantRole}
                </p>
              </div>

              <div className="flex-1 p-6 space-y-4 overflow-y-auto max-h-[340px]">
                {activeThread.messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${
                      msg.sender === 'me' ? 'items-end' : 'items-start'
                    }`}
                  >
                    <div
                      className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed ${
                        msg.sender === 'me'
                          ? 'bg-[#0D5C3E] text-white'
                          : 'bg-[#F7F8F7] border border-[#DDE3E0] text-[#111916]'
                      }`}
                    >
                      {msg.body}
                    </div>
                    <span className="text-[11px] text-[#66736D] mt-1">
                      {msg.senderName} · {msg.timestamp}
                    </span>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleSubmit}
                className="p-4 border-t border-[#DDE3E0] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder="Write a reply..."
                  className="flex-1 h-10 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 px-4 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer inline-flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  Send
                </button>
              </form>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center p-8 text-sm text-[#66736D]">
              Select a conversation to view messages.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   2. NOTIFICATIONS CENTER
   ================================================================ */
interface NotificationsPanelProps {
  notifications: AppNotification[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}

export function NotificationsPanel({
  notifications,
  onMarkRead,
  onMarkAllRead,
}: NotificationsPanelProps) {
  const unreadCount = notifications.filter((n) => !n.read).length;

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DDE3E0]">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
            Notifications &amp; Activity
          </h2>
          <p className="mt-1 text-sm text-[#48544F]">
            Automatic alerts for job applications, bookings, Paystack payments, memberships, and
            institutional decisions.
          </p>
        </div>
        {unreadCount > 0 && (
          <button
            type="button"
            onClick={onMarkAllRead}
            className="h-9 px-4 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#111916] hover:bg-[#EFF2F0] cursor-pointer inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <CheckCheck className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
            Mark all read ({unreadCount})
          </button>
        )}
      </div>

      <div className="rounded-lg border border-[#DDE3E0] bg-white divide-y divide-[#EFF2F0]">
        {notifications.length === 0 ? (
          <div className="p-10 text-center space-y-2">
            <Bell className="w-7 h-7 text-[#66736D] mx-auto" aria-hidden="true" />
            <p className="text-sm font-medium text-[#111916]">All caught up</p>
          </div>
        ) : (
          notifications.map((note) => (
            <div
              key={note.id}
              className={`p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                note.read ? 'bg-white' : 'bg-[#F4F9F7]'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <p className="text-sm font-semibold text-[#111916]">
                  {note.title}{' '}
                  {!note.read && <span className="text-xs font-medium text-[#0D5C3E]">· Unread</span>}
                </p>
                <p className="text-xs text-[#48544F] leading-relaxed">{note.message}</p>
                <p className="text-[11px] text-[#66736D] capitalize">
                  {note.category} · {note.timestamp}
                </p>
              </div>
              {!note.read && (
                <button
                  type="button"
                  onClick={() => onMarkRead(note.id)}
                  className="h-8 px-3 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#111916] hover:bg-[#EFF2F0] cursor-pointer shrink-0 self-start sm:self-center"
                >
                  Mark read
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ================================================================
   3. MEMBERSHIP MANAGEMENT & PAYSTACK BILLING
   ================================================================ */
interface BillingMembershipPanelProps {
  registrations: Record<string, MembershipRegistration>;
  payments: PaymentRecord[];
  restrictAffiliateBalances: boolean;
  onRenewMembership: (tierId: string, paystackRef: string) => void;
}

export function BillingMembershipPanel({
  registrations,
  payments,
  restrictAffiliateBalances,
  onRenewMembership,
}: BillingMembershipPanelProps) {
  const { formatPrice } = useCurrency();
  const [selectedTierId, setSelectedTierId] = useState<string>(MEMBERSHIP_TIERS[0].id);
  const [paystackRef, setPaystackRef] = useState('');
  const [feedback, setFeedback] = useState<string | null>(null);

  const regList = Object.values(registrations);
  const selectedTier =
    MEMBERSHIP_TIERS.find((t) => t.id === selectedTierId) ?? MEMBERSHIP_TIERS[0];

  const handleRenew = (e: FormEvent) => {
    e.preventDefault();
    if (paystackRef.trim().length < 4) {
      setFeedback('Enter your Paystack payment reference or receipt email to confirm renewal.');
      return;
    }
    onRenewMembership(selectedTier.id, paystackRef.trim());
    setPaystackRef('');
    setFeedback(`Membership "${selectedTier.name}" activated/renewed for 12 months via Paystack.`);
  };

  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-[#DDE3E0]">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
          Memberships &amp; Paystack Billing
        </h2>
        <p className="mt-1 text-sm text-[#48544F]">
          Track annual renewals, upgrade membership tiers, and inspect verified payment receipts.
        </p>
      </div>

      {/* Active Subscriptions & Expiry Reminder */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4">
        <h3 className="font-display text-lg font-semibold text-[#111916]">
          Your Registered Memberships ({regList.length})
        </h3>
        {regList.length === 0 ? (
          <p className="text-sm text-[#66736D]">
            You have not registered an annual membership tier yet. Select a tier below to activate
            with Paystack.
          </p>
        ) : (
          <div className="divide-y divide-[#EFF2F0]">
            {regList.map((reg) => (
              <div
                key={reg.tierId}
                className="py-3.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
              >
                <div>
                  <p className="text-sm font-semibold text-[#111916]">{reg.tierName}</p>
                  <p className="text-xs text-[#66736D]">
                    Registered {reg.registeredAt} · {reg.paymentPartner} · Renewal cycle: 12 months
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold ${
                    reg.status === 'active' ? 'text-[#0D5C3E]' : 'text-[#B45309]'
                  }`}
                >
                  {reg.status === 'active' ? 'Active (auto-reminder enabled)' : 'Payment required'}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Upgrade / Renew via Paystack */}
      <form
        onSubmit={handleRenew}
        className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Upgrade or Renew Membership via Paystack
          </h3>
          <span className="font-mono text-sm font-medium text-[#0D5C3E] tabular-nums">
            {formatPrice(selectedTier.priceAmount)} / year
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#111916] mb-1.5">
              Select membership tier
            </label>
            <select
              value={selectedTierId}
              onChange={(e) => setSelectedTierId(e.target.value)}
              className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
            >
              {MEMBERSHIP_TIERS.map((tier) => (
                <option key={tier.id} value={tier.id}>
                  {tier.name} — {formatPrice(tier.priceAmount)}/year
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111916] mb-1.5">
              Paystack payment reference / receipt email
            </label>
            <input
              type="text"
              value={paystackRef}
              onChange={(e) => setPaystackRef(e.target.value)}
              placeholder="e.g. PST-38291"
              className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
            />
          </div>
        </div>

        {restrictAffiliateBalances && (
          <p className="flex items-start gap-2 text-xs text-[#92400E]">
            <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
            <span>Affiliate commission balances cannot be applied to membership renewals.</span>
          </p>
        )}

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PAYMENT_LINKS.paystack}
            target="_blank"
            rel="noopener noreferrer"
            className="h-10 px-4 rounded-md bg-[#111916] text-white text-sm font-medium hover:bg-[#0D5C3E] inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            Pay {formatPrice(selectedTier.priceAmount)} on Paystack
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
          <button
            type="submit"
            className="h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer whitespace-nowrap"
          >
            Confirm Renewal
          </button>
        </div>

        {feedback && (
          <p className="text-xs font-medium text-[#0D5C3E] flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            {feedback}
          </p>
        )}
      </form>

      {/* Billing History */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DDE3E0]">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Payment Receipts ({payments.length})
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-[#F7F8F7] text-xs text-[#66736D] border-b border-[#DDE3E0]">
              <tr>
                <th className="px-6 py-3 font-medium">Reference</th>
                <th className="px-6 py-3 font-medium">Purpose</th>
                <th className="px-6 py-3 font-medium">Partner</th>
                <th className="px-6 py-3 font-medium">Amount</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFF2F0]">
              {payments.slice(0, 8).map((p) => (
                <tr key={p.id}>
                  <td className="px-6 py-3 font-mono text-xs text-[#111916]">{p.reference}</td>
                  <td className="px-6 py-3 text-[#48544F]">{p.purpose}</td>
                  <td className="px-6 py-3 text-[#48544F]">{p.partner}</td>
                  <td className="px-6 py-3 font-mono text-xs font-medium text-[#0D5C3E] tabular-nums">
                    {formatPrice(p.amount)}
                  </td>
                  <td className="px-6 py-3 text-xs font-medium capitalize text-[#111916]">
                    {p.status}
                  </td>
                  <td className="px-6 py-3 font-mono text-xs text-[#66736D] text-right tabular-nums whitespace-nowrap">
                    {p.date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   4. INSTITUTIONAL PARTNERSHIPS DESK
   ================================================================ */
interface InstitutionDeskPanelProps {
  applications: InstitutionalApplication[];
  onSubmitApplication: (app: InstitutionalApplication) => void;
}

export function InstitutionDeskPanel({
  applications,
  onSubmitApplication,
}: InstitutionDeskPanelProps) {
  const [institutionName, setInstitutionName] = useState('');
  const [type, setType] = useState<InstitutionalApplication['type']>('University / College');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [cohortSize, setCohortSize] = useState('');
  const [goals, setGoals] = useState('');
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      institutionName.trim().length < 3 ||
      contactName.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    ) {
      setFeedback({
        ok: false,
        text: 'Enter the institution name, representative name, and a valid institutional email.',
      });
      return;
    }

    const now = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });

    onSubmitApplication({
      id: `inst-${Date.now()}`,
      institutionName: institutionName.trim(),
      type,
      representativeName: contactName.trim(),
      email: email.trim(),
      country: country.trim() || 'Pan-African',
      tierName: 'Academic and University Partner',
      annualFee: '$29.99/year',
      cohortSize: cohortSize.trim() || '250 students',
      objectives: goals.trim() || 'Graduate placement and digital skills training partnership.',
      documents: ['Registration confirmation draft'],
      status: 'pending',
      submittedAt: now,
      history: [
        {
          id: `hist-${Date.now()}`,
          action: 'Application Submitted',
          actor: contactName.trim(),
          note: 'Submitted via Institutional Partnerships Desk for admin verification.',
          timestamp: now,
        },
      ],
    });

    setInstitutionName('');
    setContactName('');
    setEmail('');
    setCountry('');
    setCohortSize('');
    setGoals('');
    setFeedback({
      ok: true,
      text: 'Partnership application submitted. It is now live in the Admin Review queue, and you will receive a notification upon verification.',
    });
  };

  return (
    <div className="space-y-8">
      <div className="pb-5 border-b border-[#DDE3E0]">
        <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
          Institutional Partnerships
        </h2>
        <p className="mt-1 text-sm text-[#48544F]">
          Universities, colleges, and training hubs can submit partnership applications and track
          verification updates live.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4"
        noValidate
      >
        <h3 className="font-display text-lg font-semibold text-[#111916] flex items-center gap-2">
          <GraduationCap className="w-5 h-5 text-[#0D5C3E]" aria-hidden="true" />
          Submit Partnership Application
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          <input
            type="text"
            value={institutionName}
            onChange={(e) => setInstitutionName(e.target.value)}
            placeholder="University, college, or hub name"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <select
            value={type}
            onChange={(e) => setType(e.target.value as InstitutionalApplication['type'])}
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
          >
            <option value="University / College">University / College</option>
            <option value="Enterprise Program">Enterprise Program</option>
            <option value="Innovation Hub">Innovation Hub</option>
            <option value="Joint Partnership">Joint Partnership</option>
          </select>
          <input
            type="text"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            placeholder="Representative full name"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Institutional email"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="Country"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
          <input
            type="text"
            value={cohortSize}
            onChange={(e) => setCohortSize(e.target.value)}
            placeholder="Cohort size (e.g. 400 students)"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
        </div>
        <textarea
          rows={2}
          value={goals}
          onChange={(e) => setGoals(e.target.value)}
          placeholder="Outline partnership goals, digital skills cohorts, or graduate placement targets..."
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
            Submit for Verification
          </button>
        </div>
      </form>

      {/* Verification Status List */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white overflow-hidden">
        <div className="px-6 py-4 border-b border-[#DDE3E0]">
          <h3 className="font-display text-lg font-semibold text-[#111916]">
            Partnership Verification Tracker
          </h3>
        </div>
        <div className="divide-y divide-[#EFF2F0]">
          {applications.map((app) => (
            <div key={app.id} className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-display text-base font-semibold text-[#111916]">
                  {app.institutionName}
                </p>
                <p className="text-xs text-[#48544F] mt-0.5">
                  {app.type} · {app.country} · {app.cohortSize} · Submitted {app.submittedAt}
                </p>
                {app.history[0] && (
                  <p className="text-xs text-[#66736D] mt-1">
                    Latest update: {app.history[0].action} — {app.history[0].note}
                  </p>
                )}
              </div>
              <span
                className={`text-xs font-semibold capitalize shrink-0 ${
                  app.status === 'approved'
                    ? 'text-[#0D5C3E]'
                    : app.status === 'rejected'
                      ? 'text-[#B91C1C]'
                      : 'text-[#B45309]'
                }`}
              >
                {app.status.replace('_', ' ')}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ================================================================
   5. SECURITY, PROFILE & DATA RELIABILITY
   ================================================================ */
interface SecurityProfilePanelProps {
  profile: UserProfile;
  security: SecuritySettings;
  onSaveProfile: (next: UserProfile) => void;
  onUpdateSecurity: (next: SecuritySettings) => void;
  onExportData: () => void;
}

export function SecurityProfilePanel({
  profile,
  security,
  onSaveProfile,
  onUpdateSecurity,
  onExportData,
}: SecurityProfilePanelProps) {
  const [draft, setDraft] = useState<UserProfile>(profile);
  const [profileSaved, setProfileSaved] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwFeedback, setPwFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const handleProfileSave = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile(draft);
    setProfileSaved(true);
    window.setTimeout(() => setProfileSaved(false), 2500);
  };

  const handlePasswordChange = (e: FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 8) {
      setPwFeedback({ ok: false, text: 'Use at least 8 characters with letters and numbers.' });
      return;
    }
    if (newPassword !== confirmPassword) {
      setPwFeedback({ ok: false, text: 'Passwords do not match.' });
      return;
    }
    const today = new Date().toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
    onUpdateSecurity({ ...security, lastPasswordChanged: today });
    setNewPassword('');
    setConfirmPassword('');
    setPwFeedback({ ok: true, text: 'Password updated and security notice logged.' });
  };

  const revokeSession = (id: string) => {
    onUpdateSecurity({
      ...security,
      sessions: security.sessions.filter((s) => s.id !== id),
    });
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#DDE3E0]">
        <div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111916]">
            Profile, Security &amp; Reliability
          </h2>
          <p className="mt-1 text-sm text-[#48544F]">
            Maintain verified profile credentials, two-factor safeguards, active sessions, and data
            backups.
          </p>
        </div>
        <button
          type="button"
          onClick={onExportData}
          className="h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] cursor-pointer inline-flex items-center gap-2 whitespace-nowrap shrink-0"
        >
          <Download className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
          Export Account Backup
        </button>
      </div>

      {/* Verified Profile Form */}
      <form
        onSubmit={handleProfileSave}
        className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-semibold text-[#111916]">Account Profile</h3>
          {profile.verifiedIdentity && (
            <span className="text-xs font-medium text-[#0D5C3E] inline-flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              Identity Verified
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            value={draft.fullName}
            onChange={(e) => setDraft({ ...draft, fullName: e.target.value })}
            placeholder="Full name"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
          />
          <input
            type="email"
            value={draft.email}
            onChange={(e) => setDraft({ ...draft, email: e.target.value })}
            placeholder="Email address"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
          />
          <input
            type="tel"
            value={draft.phone}
            onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
            placeholder="Phone / WhatsApp"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
          />
          <input
            type="text"
            value={draft.country}
            onChange={(e) => setDraft({ ...draft, country: e.target.value })}
            placeholder="Country"
            className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
          />
        </div>

        <input
          type="text"
          value={draft.headline}
          onChange={(e) => setDraft({ ...draft, headline: e.target.value })}
          placeholder="Professional headline"
          className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
        />

        <div className="flex items-center justify-between gap-3">
          {profileSaved ? (
            <span className="text-xs font-medium text-[#0D5C3E]">Profile changes saved.</span>
          ) : (
            <span className="text-xs text-[#66736D]">Shown on verified proposals and bookings.</span>
          )}
          <button
            type="submit"
            className="h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
          >
            Save Profile
          </button>
        </div>
      </form>

      {/* Security Controls & Password */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-5">
          <h3 className="font-display text-lg font-semibold text-[#111916]">Account Safeguards</h3>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={security.twoFactorEnabled}
              onChange={(e) =>
                onUpdateSecurity({ ...security, twoFactorEnabled: e.target.checked })
              }
              className="mt-1 accent-[#0D5C3E]"
            />
            <span className="text-sm text-[#111916]">
              Two-factor email verification
              <span className="block text-xs text-[#66736D] mt-0.5">
                Require a one-time code for new device sign-ins and billing changes.
              </span>
            </span>
          </label>
          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={security.loginAlerts}
              onChange={(e) => onUpdateSecurity({ ...security, loginAlerts: e.target.checked })}
              className="mt-1 accent-[#0D5C3E]"
            />
            <span className="text-sm text-[#111916]">
              Unrecognised login alerts
              <span className="block text-xs text-[#66736D] mt-0.5">
                Log instant notifications whenever your account opens on a new browser.
              </span>
            </span>
          </label>

          <div className="pt-4 border-t border-[#EFF2F0] space-y-3">
            <p className="text-xs font-semibold text-[#111916]">Active sessions</p>
            {security.sessions.map((session) => (
              <div key={session.id} className="flex items-center justify-between gap-2 text-xs">
                <div>
                  <p className="font-medium text-[#111916]">{session.device}</p>
                  <p className="text-[#66736D]">
                    {session.location} · {session.lastActive}
                  </p>
                </div>
                {session.current ? (
                  <span className="text-[#0D5C3E] font-medium">Current</span>
                ) : (
                  <button
                    type="button"
                    onClick={() => revokeSession(session.id)}
                    className="text-[#B91C1C] hover:underline cursor-pointer"
                  >
                    Sign out
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>

        <form
          onSubmit={handlePasswordChange}
          className="rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-4"
        >
          <h3 className="font-display text-lg font-semibold text-[#111916]">Update Password</h3>
          <p className="text-xs text-[#66736D]">
            Last updated: {security.lastPasswordChanged}. Choose at least 8 characters.
          </p>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="New password"
            className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
          />
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm"
          />
          {pwFeedback && (
            <p
              className={`text-xs font-medium ${
                pwFeedback.ok ? 'text-[#0D5C3E]' : 'text-[#B45309]'
              }`}
            >
              {pwFeedback.text}
            </p>
          )}
          <button
            type="submit"
            className="h-10 px-5 rounded-md bg-[#111916] text-white text-sm font-medium hover:bg-[#0D5C3E] cursor-pointer"
          >
            Change Password
          </button>
        </form>
      </div>
    </div>
  );
}
