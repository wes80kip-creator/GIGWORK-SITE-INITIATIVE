import { useEffect, useMemo, useState, type FormEvent } from 'react';
import { Download, Lock, Mail } from 'lucide-react';
import {
  ANALYTICS_MONTHLY_DATA,
  DEFAULT_WEBSITE_CONFIG,
  type AdminModuleId,
  type AffiliateCommissionRecord,
  type DisputeRecord,
  type PaymentRecord,
  type WebsiteConfig,
  type WithdrawalRecord,
} from '../../data/adminData';

const FIN_STYLE = {
  completed: 'text-[#0D5C3E]',
  approved: 'text-[#0D5C3E]',
  paid: 'text-[#0D5C3E]',
  resolved: 'text-[#0D5C3E]',
  pending: 'text-[#B45309]',
  open: 'text-[#B45309]',
  on_hold: 'text-[#B45309]',
  investigating: 'text-[#1D4ED8]',
  failed: 'text-[#B91C1C]',
  refunded: 'text-[#B91C1C]',
  rejected: 'text-[#B91C1C]',
  escalated: 'text-[#B91C1C]',
} as const;

/* ---------------- PLATFORM ANALYTICS ---------------- */
export function AnalyticsPanel({
  pendingCounts,
  completedRevenue,
  totalUsers,
  onNavigate,
}: {
  pendingCounts: Record<string, number>;
  completedRevenue: number;
  totalUsers: number;
  onNavigate: (id: AdminModuleId) => void;
}) {
  const totalPending = Object.values(pendingCounts).reduce((a, b) => a + b, 0);
  const maxRev = Math.max(...ANALYTICS_MONTHLY_DATA.map((d) => d.revenue));

  const queues: Array<{ id: AdminModuleId; label: string; count: number; detail: string }> = [
    {
      id: 'institutions',
      label: 'Institutional Applications',
      count: pendingCounts.institutions ?? 0,
      detail: 'Approve, return for info, or reject partnerships',
    },
    {
      id: 'freelancers',
      label: 'Freelancer Verifications',
      count: pendingCounts.freelancers ?? 0,
      detail: 'Verify identity documents and portfolios',
    },
    {
      id: 'jobs',
      label: 'Job Approvals',
      count: pendingCounts.jobs ?? 0,
      detail: 'Moderate new contract and full-time listings',
    },
    {
      id: 'services',
      label: 'Service Approvals',
      count: pendingCounts.services ?? 0,
      detail: 'Review service packages before publishing',
    },
    {
      id: 'withdrawals',
      label: 'Withdrawal Requests',
      count: pendingCounts.withdrawals ?? 0,
      detail: 'Approve or hold outbound partner payouts',
    },
    {
      id: 'disputes',
      label: 'Open Complaints & Disputes',
      count: pendingCounts.disputes ?? 0,
      detail: 'Investigate and close active support cases',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">Platform Analytics</h2>
        <p className="text-sm text-[#48544F] mt-1">
          Executive overview of marketplace engagement, recorded payments, and active review queues.
        </p>
      </div>

      {/* KPI Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#DDE3E0] rounded-lg bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#DDE3E0]">
        <div className="p-5">
          <p className="text-xs text-[#66736D]">Clients engaged</p>
          <p className="mt-1.5 font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
            200+
          </p>
          <p className="mt-1 text-xs text-[#66736D]">Global marketplace demand</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#66736D]">Clients enrolled</p>
          <p className="mt-1.5 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            50+
          </p>
          <p className="mt-1 text-xs text-[#66736D]">Active accounts: {totalUsers}</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#66736D]">Recorded revenue</p>
          <p className="mt-1.5 font-mono text-2xl font-medium text-[#111916] tabular-nums">
            ${completedRevenue.toFixed(2)}
          </p>
          <p className="mt-1 text-xs text-[#66736D]">Confirmed payments ledger</p>
        </div>
        <div className="p-5">
          <p className="text-xs text-[#66736D]">Pending admin actions</p>
          <p className="mt-1.5 font-mono text-2xl font-medium text-[#B45309] tabular-nums">
            {totalPending}
          </p>
          <p className="mt-1 text-xs text-[#66736D]">Across 6 active queues</p>
        </div>
      </div>

      {/* Growth Chart & Pending Queue */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-7 border border-[#DDE3E0] rounded-lg bg-white p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#111916]">
                Monthly Marketplace Volume (USD)
              </h3>
              <p className="text-xs text-[#66736D]">
                Memberships, project posting plans, and service fees (Jul – Dec 2026)
              </p>
            </div>
            <span className="font-mono text-xs text-[#0D5C3E] tabular-nums">Global reach 72%</span>
          </div>

          <div className="grid grid-cols-6 gap-3 items-end h-52 pt-4">
            {ANALYTICS_MONTHLY_DATA.map((d) => {
              const heightPct = Math.round((d.revenue / maxRev) * 100);
              return (
                <div key={d.month} className="flex flex-col items-center justify-end h-full gap-2">
                  <span className="font-mono text-[11px] text-[#48544F] tabular-nums">
                    ${d.revenue}
                  </span>
                  <div className="w-full max-w-[48px] bg-[#EFF2F0] rounded-t-sm h-full flex items-end overflow-hidden">
                    <div
                      className="w-full bg-[#0D5C3E] rounded-t-sm transition-all duration-300"
                      style={{ height: `${heightPct}%` }}
                    />
                  </div>
                  <span className="text-xs font-medium text-[#111916]">{d.month}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="xl:col-span-5 border border-[#DDE3E0] rounded-lg bg-white divide-y divide-[#DDE3E0] overflow-hidden">
          <div className="px-5 py-4 bg-[#F7F8F7]">
            <h3 className="font-display text-base font-semibold text-[#111916]">
              Pending Review Queues
            </h3>
          </div>
          {queues.map((q) => (
            <button
              key={q.id}
              type="button"
              onClick={() => onNavigate(q.id)}
              className="w-full text-left px-5 py-3.5 hover:bg-[#F7F8F7] transition-colors flex items-center justify-between gap-4 cursor-pointer"
            >
              <div>
                <p className="text-sm font-medium text-[#111916]">{q.label}</p>
                <p className="text-xs text-[#66736D]">{q.detail}</p>
              </div>
              <span
                className={`font-mono text-sm font-semibold tabular-nums ${
                  q.count > 0 ? 'text-[#B45309]' : 'text-[#0D5C3E]'
                }`}
              >
                {q.count}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------- PAYMENT MONITORING ---------------- */
export function PaymentsPanel({
  payments,
  walletBalance,
  restrictWalletBalances,
  onUpdateStatus,
  onAdminUpdateWallet,
}: {
  payments: PaymentRecord[];
  walletBalance: number;
  restrictWalletBalances: boolean;
  onUpdateStatus: (id: string, status: PaymentRecord['status']) => void;
  onAdminUpdateWallet: (nextBalance: number, reason: string) => void;
}) {
  const [partnerFilter, setPartnerFilter] = useState<'all' | PaymentRecord['partner']>('all');
  const [walletInput, setWalletInput] = useState('25');
  const [walletNote, setWalletNote] = useState('');
  const [walletFeedback, setWalletFeedback] = useState<string | null>(null);

  const handleWalletAction = (mode: 'credit' | 'debit' | 'set') => {
    const amount = Number(walletInput);
    if (!Number.isFinite(amount) || amount < 0) {
      setWalletFeedback('Enter a valid non-negative USD amount.');
      return;
    }
    const next =
      mode === 'credit'
        ? Number((walletBalance + amount).toFixed(2))
        : mode === 'debit'
          ? Math.max(0, Number((walletBalance - amount).toFixed(2)))
          : Number(amount.toFixed(2));
    const reason =
      walletNote.trim() ||
      (mode === 'credit'
        ? `Admin wallet credit (+$${amount.toFixed(2)})`
        : mode === 'debit'
          ? `Admin wallet debit (-$${amount.toFixed(2)})`
          : `Admin balance override ($${next.toFixed(2)})`);
    onAdminUpdateWallet(next, reason);
    setWalletNote('');
    setWalletFeedback(`Platform wallet updated to $${next.toFixed(2)} (${reason}).`);
  };

  const filtered = useMemo(
    () =>
      payments.filter((p) => (partnerFilter === 'all' ? true : p.partner === partnerFilter)),
    [payments, partnerFilter]
  );

  const exportCsv = () => {
    const headers = ['Reference', 'Payer', 'Purpose', 'Partner', 'Amount USD', 'Status', 'Date'];
    const rows = filtered.map((p) => [
      p.reference,
      `"${p.payer}"`,
      `"${p.purpose}"`,
      p.partner,
      p.amount.toFixed(2),
      p.status,
      `"${p.date}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'gigwork-payments-ledger.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#111916]">Payment Monitoring</h2>
          <p className="text-sm text-[#48544F] mt-1">
            Track transactions across GIGWORK Wallet, M-Pesa, Paystack, Flutterwave, Stripe, and
            PayPal.
          </p>
        </div>
        <button
          type="button"
          onClick={exportCsv}
          className="inline-flex items-center justify-center gap-2 h-9 px-4 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#111916] hover:bg-[#F7F8F7] cursor-pointer whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
          Download CSV
        </button>
      </div>

      {/* Admin-Only Platform Account Wallet Control */}
      <div className="rounded-lg border border-[#DDE3E0] bg-white p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-[#EFF2F0]">
          <div>
            <h3 className="font-display text-base font-semibold text-[#111916] flex items-center gap-2">
              <Lock className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
              Platform Account Wallet (Admin Managed)
            </h3>
            <p className="text-xs text-[#66736D] mt-0.5">
              {restrictWalletBalances
                ? 'User spending and self-funded top-ups are currently restricted. Only Admin can adjust this balance.'
                : 'Users are currently allowed to use and fund wallet balances.'}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="text-[11px] text-[#66736D]">Current balance</p>
            <p className="font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
              ${walletBalance.toFixed(2)}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
          <div className="md:col-span-3">
            <label className="block text-xs font-medium text-[#111916] mb-1">Amount (USD)</label>
            <input
              type="number"
              min="0"
              step="0.01"
              value={walletInput}
              onChange={(e) => setWalletInput(e.target.value)}
              className="w-full h-9 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm font-mono focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
            />
          </div>
          <div className="md:col-span-5">
            <label className="block text-xs font-medium text-[#111916] mb-1">
              Adjustment reason (logged to ledger)
            </label>
            <input
              type="text"
              value={walletNote}
              onChange={(e) => setWalletNote(e.target.value)}
              placeholder="e.g. Manual bank deposit confirmation"
              className="w-full h-9 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
            />
          </div>
          <div className="md:col-span-4 flex items-center gap-2">
            <button
              type="button"
              onClick={() => handleWalletAction('credit')}
              className="flex-1 h-9 px-3 rounded-md bg-[#0D5C3E] text-white text-xs font-medium hover:bg-[#09452E] cursor-pointer whitespace-nowrap"
            >
              Credit (+)
            </button>
            <button
              type="button"
              onClick={() => handleWalletAction('debit')}
              className="flex-1 h-9 px-3 rounded-md border border-[#DDE3E0] bg-white text-[#111916] text-xs font-medium hover:bg-[#F7F8F7] cursor-pointer whitespace-nowrap"
            >
              Debit (−)
            </button>
            <button
              type="button"
              onClick={() => handleWalletAction('set')}
              className="flex-1 h-9 px-3 rounded-md bg-[#111916] text-white text-xs font-medium hover:bg-[#263A32] cursor-pointer whitespace-nowrap"
            >
              Set
            </button>
          </div>
        </div>

        {walletFeedback && (
          <p className="text-xs font-medium text-[#0D5C3E]" role="status">
            {walletFeedback}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg overflow-x-auto w-fit max-w-full">
        {(
          ['all', 'GIGWORK Wallet', 'M-Pesa', 'Paystack', 'Flutterwave', 'Stripe', 'PayPal'] as const
        ).map((partner) => (
          <button
            key={partner}
            type="button"
            onClick={() => setPartnerFilter(partner)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
              partnerFilter === partner ? 'bg-white text-[#111916] shadow-xs' : 'text-[#48544F]'
            }`}
          >
            {partner === 'all' ? 'All Partners' : partner}
          </button>
        ))}
      </div>

      <div className="border border-[#DDE3E0] rounded-lg bg-white overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[820px]">
          <thead className="bg-[#F7F8F7] border-b border-[#DDE3E0] text-xs font-medium text-[#48544F]">
            <tr>
              <th className="py-3 px-4">Reference</th>
              <th className="py-3 px-4">Payer &amp; Purpose</th>
              <th className="py-3 px-4">Partner</th>
              <th className="py-3 px-4 text-right">Amount</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFF2F0]">
            {filtered.map((p) => (
              <tr key={p.id} className="hover:bg-[#F7F8F7]/70">
                <td className="py-3 px-4 font-mono text-xs text-[#48544F] tabular-nums">
                  {p.reference}
                  <div className="font-sans text-[11px] text-[#66736D]">{p.date}</div>
                </td>
                <td className="py-3 px-4">
                  <div className="font-medium text-[#111916]">{p.payer}</div>
                  <div className="text-xs text-[#66736D]">{p.purpose}</div>
                </td>
                <td className="py-3 px-4 text-xs text-[#111916]">{p.partner}</td>
                <td className="py-3 px-4 text-right font-mono text-xs font-medium tabular-nums text-[#111916]">
                  ${p.amount.toFixed(2)}
                </td>
                <td className={`py-3 px-4 text-xs font-medium capitalize ${FIN_STYLE[p.status]}`}>
                  {p.status}
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap space-x-3">
                  {p.status === 'pending' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(p.id, 'completed')}
                      className="text-xs font-medium text-[#0D5C3E] hover:underline cursor-pointer"
                    >
                      Confirm
                    </button>
                  )}
                  {p.status !== 'refunded' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(p.id, 'refunded')}
                      className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      Refund
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- AFFILIATE COMMISSIONS ---------------- */
export function AffiliatesPanel({
  commissions,
  restrictAffiliateBalances = true,
  onUpdateStatus,
}: {
  commissions: AffiliateCommissionRecord[];
  restrictAffiliateBalances?: boolean;
  onUpdateStatus: (id: string, status: AffiliateCommissionRecord['status']) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">
          Affiliate Commissions
        </h2>
        <p className="text-sm text-[#48544F] mt-1">
          Approve referral commissions earned by Digital Agent Partners, trainers, and campus
          ambassadors.
        </p>
      </div>

      {restrictAffiliateBalances && (
        <div
          role="note"
          className="rounded-lg border border-[#B45309]/30 bg-[#FEF3C7]/45 px-4 py-3 text-xs text-[#78350F] flex items-start gap-2.5"
        >
          <Lock className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Affiliate balances are restricted.</strong> Users cannot spend affiliate
            commission balances on memberships, project posting plans, courses, or marketplace
            services. Outbound affiliate payouts are held until this restriction is lifted in{' '}
            <strong>Website Config</strong>.
          </p>
        </div>
      )}

      <div className="border border-[#DDE3E0] rounded-lg bg-white overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[780px]">
          <thead className="bg-[#F7F8F7] border-b border-[#DDE3E0] text-xs font-medium text-[#48544F]">
            <tr>
              <th className="py-3 px-4">Partner</th>
              <th className="py-3 px-4">Referred Entity &amp; Program</th>
              <th className="py-3 px-4 text-right">Gross</th>
              <th className="py-3 px-4 text-right">Rate</th>
              <th className="py-3 px-4 text-right">Commission</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFF2F0]">
            {commissions.map((c) => (
              <tr key={c.id} className="hover:bg-[#F7F8F7]/70">
                <td className="py-3 px-4 font-medium text-[#111916]">{c.partnerName}</td>
                <td className="py-3 px-4">
                  <div className="text-xs font-medium text-[#111916]">{c.referredEntity}</div>
                  <div className="text-xs text-[#66736D]">{c.program}</div>
                </td>
                <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-[#48544F]">
                  ${c.grossAmount.toFixed(2)}
                </td>
                <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-[#48544F]">
                  {c.ratePercent}%
                </td>
                <td className="py-3 px-4 text-right font-mono text-xs font-medium tabular-nums text-[#0D5C3E]">
                  ${c.commissionAmount.toFixed(2)}
                </td>
                <td className={`py-3 px-4 text-xs font-medium capitalize ${FIN_STYLE[c.status]}`}>
                  {c.status}
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap space-x-3">
                  {c.status === 'pending' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(c.id, 'approved')}
                      className="text-xs font-medium text-[#0D5C3E] hover:underline cursor-pointer"
                    >
                      Approve
                    </button>
                  )}
                  {c.status === 'approved' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(c.id, 'paid')}
                      className="text-xs font-medium text-[#0D5C3E] hover:underline cursor-pointer"
                    >
                      Mark Paid
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/* ---------------- WITHDRAWAL APPROVALS ---------------- */
export function WithdrawalsPanel({
  withdrawals,
  restrictAffiliateBalances = true,
  onUpdateStatus,
}: {
  withdrawals: WithdrawalRecord[];
  restrictAffiliateBalances?: boolean;
  onUpdateStatus: (id: string, status: WithdrawalRecord['status'], note: string) => void;
}) {
  const isAffiliateWithdrawal = (role: string) =>
    /affiliate|digital agent partner/i.test(role);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">
          Withdrawal Approvals
        </h2>
        <p className="text-sm text-[#48544F] mt-1">
          Verify destinations and approve, hold, or reject payout requests from freelancers,
          providers, and affiliates.
        </p>
      </div>

      {restrictAffiliateBalances && (
        <div
          role="note"
          className="rounded-lg border border-[#B45309]/30 bg-[#FEF3C7]/45 px-4 py-3 text-xs text-[#78350F] flex items-start gap-2.5"
        >
          <Lock className="w-4 h-4 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Affiliate balance payouts locked.</strong> Affiliate and Digital Agent Partner
            withdrawal approvals are disabled while affiliate balance restrictions are active in{' '}
            <strong>Website Config</strong>.
          </p>
        </div>
      )}

      <div className="border border-[#DDE3E0] rounded-lg bg-white divide-y divide-[#DDE3E0]">
        {withdrawals.map((wd) => {
          const lockedByPolicy = restrictAffiliateBalances && isAffiliateWithdrawal(wd.role);
          return (
            <div
              key={wd.id}
              className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#66736D] flex-wrap">
                  <span>{wd.role}</span>
                  <span aria-hidden="true">·</span>
                  <span>{wd.method}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums">{wd.destination}</span>
                  <span aria-hidden="true">·</span>
                  <span className={`font-medium capitalize ${FIN_STYLE[wd.status]}`}>
                    {wd.status.replace('_', ' ')}
                  </span>
                </div>
                <p className="font-display text-lg font-semibold text-[#111916]">
                  {wd.userName}{' '}
                  <span className="font-mono text-base font-medium text-[#0D5C3E] tabular-nums ml-2">
                    ${wd.amount.toFixed(2)}
                  </span>
                </p>
                <p className="text-xs text-[#66736D]">
                  Requested {wd.requestedAt}
                  {wd.note ? ` · ${wd.note}` : ''}
                </p>
                {lockedByPolicy && (
                  <p className="text-xs font-medium text-[#B45309] inline-flex items-center gap-1 pt-0.5">
                    <Lock className="w-3 h-3" aria-hidden="true" />
                    Restricted — affiliate balances cannot be withdrawn or spent.
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  disabled={lockedByPolicy}
                  onClick={() => onUpdateStatus(wd.id, 'approved', 'Approved for disbursement.')}
                  className="h-9 px-3.5 rounded-md bg-[#0D5C3E] text-white text-xs font-medium hover:bg-[#09452E] cursor-pointer disabled:opacity-45 disabled:cursor-not-allowed"
                >
                  Approve Payout
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onUpdateStatus(
                      wd.id,
                      'on_hold',
                      lockedByPolicy
                        ? 'Held under affiliate balance restriction policy.'
                        : 'Placed on hold for audit.'
                    )
                  }
                  className="h-9 px-3.5 rounded-md border border-[#B45309] text-[#B45309] text-xs font-medium hover:bg-[#FEF3C7]/40 cursor-pointer"
                >
                  Hold
                </button>
                <button
                  type="button"
                  onClick={() => onUpdateStatus(wd.id, 'rejected', 'Rejected — destination mismatch.')}
                  className="h-9 px-3.5 rounded-md border border-[#B91C1C] text-[#B91C1C] text-xs font-medium hover:bg-[#FEF2F2] cursor-pointer"
                >
                  Reject
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ---------------- COMPLAINTS & DISPUTES ---------------- */
export function DisputesPanel({
  disputes,
  onUpdateDispute,
}: {
  disputes: DisputeRecord[];
  onUpdateDispute: (id: string, status: DisputeRecord['status'], note: string) => void;
}) {
  const [selectedId, setSelectedId] = useState(disputes[0]?.id ?? '');
  const [note, setNote] = useState('');

  const selected = disputes.find((d) => d.id === selectedId) ?? disputes[0] ?? null;

  const submitResolution = (status: DisputeRecord['status']) => {
    if (!selected) return;
    onUpdateDispute(
      selected.id,
      status,
      note.trim() || `Case status updated to ${status} by administrator.`
    );
    setNote('');
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">
          Complaints &amp; Disputes
        </h2>
        <p className="text-sm text-[#48544F] mt-1">
          Investigate payment discrepancies, project scope disputes, and account access issues with
          a clear case log.
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        <div className="xl:col-span-5 border border-[#DDE3E0] rounded-lg bg-white divide-y divide-[#DDE3E0]">
          {disputes.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setSelectedId(d.id)}
              className={`w-full text-left p-4 transition-colors cursor-pointer ${
                selected?.id === d.id ? 'bg-[#F4F9F7]' : 'hover:bg-[#F7F8F7]'
              }`}
            >
              <div className="flex items-center justify-between text-xs gap-2">
                <span className="font-mono text-[#66736D] tabular-nums">{d.caseNumber}</span>
                <span className={`font-medium capitalize ${FIN_STYLE[d.status]}`}>
                  {d.status}
                </span>
              </div>
              <p className="mt-1 font-display text-base font-semibold text-[#111916]">
                {d.subject}
              </p>
              <p className="mt-1 text-xs text-[#66736D]">
                {d.category} · Priority: {d.priority} · {d.openedAt}
              </p>
            </button>
          ))}
        </div>

        <div className="xl:col-span-7 border border-[#DDE3E0] rounded-lg bg-white p-6 space-y-5">
          {selected && (
            <>
              <div className="pb-4 border-b border-[#DDE3E0]">
                <p className="font-mono text-xs text-[#66736D]">{selected.caseNumber}</p>
                <h3 className="font-display text-xl font-semibold text-[#111916] mt-1">
                  {selected.subject}
                </h3>
                <p className="text-xs text-[#48544F] mt-1">
                  Reporter: {selected.reporter} · Respondent: {selected.respondent}
                </p>
              </div>

              <p className="text-sm text-[#48544F] leading-relaxed">{selected.summary}</p>

              <div className="space-y-2">
                <label
                  htmlFor="dispute-note"
                  className="block text-xs font-semibold text-[#111916]"
                >
                  Add resolution or investigation note
                </label>
                <textarea
                  id="dispute-note"
                  rows={2}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Record findings, communication, or settlement outcome..."
                  className="w-full p-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
                />
                <div className="flex flex-wrap gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => submitResolution('investigating')}
                    className="h-9 px-3.5 rounded-md border border-[#1D4ED8] text-[#1D4ED8] text-xs font-medium hover:bg-[#EFF6FF] cursor-pointer"
                  >
                    Mark Investigating
                  </button>
                  <button
                    type="button"
                    onClick={() => submitResolution('resolved')}
                    className="h-9 px-3.5 rounded-md bg-[#0D5C3E] text-white text-xs font-medium hover:bg-[#09452E] cursor-pointer"
                  >
                    Resolve Case
                  </button>
                  <button
                    type="button"
                    onClick={() => submitResolution('escalated')}
                    className="h-9 px-3.5 rounded-md border border-[#B91C1C] text-[#B91C1C] text-xs font-medium hover:bg-[#FEF2F2] cursor-pointer"
                  >
                    Escalate
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#DDE3E0] space-y-2.5">
                <h4 className="text-xs font-semibold text-[#111916]">Case History</h4>
                {selected.notes.map((n) => (
                  <div key={n.id} className="text-xs space-y-0.5 py-2 border-b border-[#EFF2F0] last:border-b-0">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-[#111916]">{n.action}</span>
                      <span className="font-mono text-[#66736D]">{n.timestamp}</span>
                    </div>
                    <p className="text-[#48544F]">{n.note}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------- WEBSITE CONFIGURATION ---------------- */
export function WebsiteConfigPanel({
  config,
  onSave,
}: {
  config: WebsiteConfig;
  onSave: (next: WebsiteConfig) => void;
}) {
  const [draft, setDraft] = useState<WebsiteConfig>(config);
  const [savedMsg, setSavedMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setDraft(config);
  }, [config]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(draft.businessEmail.trim())) {
      setErrorMsg('Please enter a valid business email address (e.g. info@gigworksite.com).');
      setSavedMsg('');
      return;
    }
    if (!emailPattern.test(draft.privacyEmail.trim())) {
      setErrorMsg('Please enter a valid privacy contact email address.');
      setSavedMsg('');
      return;
    }
    setErrorMsg('');
    onSave({
      ...draft,
      businessEmail: draft.businessEmail.trim(),
      websiteUrl: draft.websiteUrl.trim(),
      privacyEmail: draft.privacyEmail.trim(),
    });
    setSavedMsg('Website configuration saved and applied across the Admin Centre and live site.');
    window.setTimeout(() => setSavedMsg(''), 3500);
  };

  return (
    <div className="space-y-5 max-w-3xl">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">
          Website Configuration
        </h2>
        <p className="text-sm text-[#48544F] mt-1">
          Changes saved here update hero metrics, site announcement banner, and external payment /
          consultancy links across GIGWORK SITE immediately.
        </p>
      </div>

      <form
        onSubmit={handleSubmit}
        className="border border-[#DDE3E0] rounded-lg bg-white p-6 space-y-5"
      >
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#111916] mb-1.5">
              Clients engaged
            </label>
            <input
              type="text"
              value={draft.clientsEngaged}
              onChange={(e) => setDraft({ ...draft, clientsEngaged: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm font-mono focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111916] mb-1.5">
              Clients enrolled
            </label>
            <input
              type="text"
              value={draft.clientsEnrolled}
              onChange={(e) => setDraft({ ...draft, clientsEnrolled: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm font-mono focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#111916] mb-1.5">
              Global reach
            </label>
            <input
              type="text"
              value={draft.globalReach}
              onChange={(e) => setDraft({ ...draft, globalReach: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm font-mono focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
            />
          </div>
        </div>

        <div className="pt-4 border-t border-[#EFF2F0] space-y-3">
          <label className="flex items-center gap-2.5 text-sm font-medium text-[#111916] cursor-pointer">
            <input
              type="checkbox"
              checked={draft.announcementEnabled}
              onChange={(e) => setDraft({ ...draft, announcementEnabled: e.target.checked })}
              className="w-4 h-4 accent-[#0D5C3E]"
            />
            Display top announcement banner on website
          </label>
          <input
            type="text"
            value={draft.announcementText}
            onChange={(e) => setDraft({ ...draft, announcementText: e.target.value })}
            placeholder="Announcement message"
            className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
          />
        </div>

        <div className="pt-4 border-t border-[#EFF2F0] space-y-4">
          <div>
            <label className="block text-xs font-medium text-[#111916] mb-1.5">
              Consultancy booking URL
            </label>
            <input
              type="url"
              value={draft.bookingUrl}
              onChange={(e) => setDraft({ ...draft, bookingUrl: e.target.value })}
              className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-[#111916] mb-1.5">
                PayPal checkout URL
              </label>
              <input
                type="url"
                value={draft.paypalUrl}
                onChange={(e) => setDraft({ ...draft, paypalUrl: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-[#111916] mb-1.5">
                Paystack checkout URL
              </label>
              <input
                type="url"
                value={draft.paystackUrl}
                onChange={(e) => setDraft({ ...draft, paystackUrl: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
              />
            </div>
          </div>
          <div className="pt-4 border-t border-[#EFF2F0] space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-display text-sm font-semibold text-[#111916]">
                Business Contact &amp; Communications
              </h3>
              <a
                href={`mailto:${draft.businessEmail}`}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0D5C3E] hover:underline"
              >
                <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                Open {draft.businessEmail}
              </a>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="config-business-email"
                  className="block text-xs font-medium text-[#111916] mb-1.5"
                >
                  Business email
                </label>
                <input
                  id="config-business-email"
                  type="email"
                  value={draft.businessEmail}
                  onChange={(e) => setDraft({ ...draft, businessEmail: e.target.value })}
                  placeholder="info@gigworksite.com"
                  className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                />
              </div>
              <div>
                <label
                  htmlFor="config-website-url"
                  className="block text-xs font-medium text-[#111916] mb-1.5"
                >
                  Official website URL
                </label>
                <input
                  id="config-website-url"
                  type="url"
                  value={draft.websiteUrl}
                  onChange={(e) => setDraft({ ...draft, websiteUrl: e.target.value })}
                  placeholder="https://www.gigworksite.com"
                  className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                />
              </div>
            </div>
            <div>
              <label
                htmlFor="config-privacy-email"
                className="block text-xs font-medium text-[#111916] mb-1.5"
              >
                Privacy contact email
              </label>
              <input
                id="config-privacy-email"
                type="email"
                value={draft.privacyEmail}
                onChange={(e) => setDraft({ ...draft, privacyEmail: e.target.value })}
                className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <label className="flex items-center gap-2.5 text-sm text-[#48544F] cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={draft.requireInstitutionalApproval}
            onChange={(e) =>
              setDraft({ ...draft, requireInstitutionalApproval: e.target.checked })
            }
            className="w-4 h-4 accent-[#0D5C3E]"
          />
          Require manual administrator approval for all institutional partnership applications
        </label>

        <label className="flex items-center gap-2.5 text-sm text-[#48544F] cursor-pointer">
          <input
            type="checkbox"
            checked={draft.restrictAffiliateBalances}
            onChange={(e) =>
              setDraft({ ...draft, restrictAffiliateBalances: e.target.checked })
            }
            className="w-4 h-4 accent-[#0D5C3E]"
          />
          Restrict users from spending or withdrawing affiliate commission balances
        </label>

        <label className="flex items-center gap-2.5 text-sm text-[#48544F] cursor-pointer">
          <input
            type="checkbox"
            checked={draft.restrictWalletBalances}
            onChange={(e) =>
              setDraft({ ...draft, restrictWalletBalances: e.target.checked })
            }
            className="w-4 h-4 accent-[#0D5C3E]"
          />
          Restrict users from using or funding platform account wallet balances (Admin-managed only)
        </label>

        {errorMsg && (
          <p role="alert" className="text-sm font-medium text-[#B91C1C]">
            {errorMsg}
          </p>
        )}

        {savedMsg && (
          <p role="status" className="text-sm font-medium text-[#0D5C3E]">
            {savedMsg}
          </p>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              setDraft(DEFAULT_WEBSITE_CONFIG);
              onSave(DEFAULT_WEBSITE_CONFIG);
              setSavedMsg('Defaults restored.');
            }}
            className="h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#F7F8F7] cursor-pointer"
          >
            Reset Defaults
          </button>
          <button
            type="submit"
            className="h-10 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
          >
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
}
