import { useMemo, useState } from 'react';
import { ExternalLink, Search } from 'lucide-react';
import type {
  AdminUserRecord,
  EmployerRecord,
  FreelancerVerificationRecord,
  ListingModerationRecord,
} from '../../data/adminData';
import { MEMBERSHIP_TIERS } from '../../data/membershipData';
import type { MembershipRegistration } from '../MembershipSignupModal';

const STATUS_STYLE = {
  active: 'text-[#0D5C3E]',
  verified: 'text-[#0D5C3E]',
  approved: 'text-[#0D5C3E]',
  pending: 'text-[#B45309]',
  restricted: 'text-[#B45309]',
  needs_info: 'text-[#1D4ED8]',
  paused: 'text-[#48544F]',
  suspended: 'text-[#B91C1C]',
  rejected: 'text-[#B91C1C]',
} as const;

/* ---------------- USER MANAGEMENT ---------------- */
export function UsersPanel({
  users,
  onUpdateStatus,
}: {
  users: AdminUserRecord[];
  onUpdateStatus: (id: string, status: AdminUserRecord['status']) => void;
}) {
  const [query, setQuery] = useState('');
  const [filter, setFilter] = useState<'all' | AdminUserRecord['status']>('all');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return users.filter((u) => {
      if (filter !== 'all' && u.status !== filter) return false;
      if (!q) return true;
      return (
        u.name.toLowerCase().includes(q) ||
        u.email.toLowerCase().includes(q) ||
        u.role.toLowerCase().includes(q) ||
        u.tier.toLowerCase().includes(q)
      );
    });
  }, [users, query, filter]);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">User Management</h2>
        <p className="text-sm text-[#48544F] mt-1">
          Manage platform accounts across freelancers, employers, learners, and partners. Activate
          restricted accounts or suspend policy violations.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg overflow-x-auto">
          {(['all', 'active', 'restricted', 'suspended'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize whitespace-nowrap cursor-pointer ${
                filter === tab ? 'bg-white text-[#111916] shadow-xs' : 'text-[#48544F]'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-[#66736D] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search user, email, or tier"
            className="w-full h-9 pl-9 pr-3 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916] focus:border-[#0D5C3E] focus:outline-none"
          />
        </div>
      </div>

      <div className="border border-[#DDE3E0] rounded-lg bg-white overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[760px]">
          <thead className="bg-[#F7F8F7] border-b border-[#DDE3E0] text-xs font-medium text-[#48544F]">
            <tr>
              <th className="py-3 px-4">User</th>
              <th className="py-3 px-4">Role &amp; Country</th>
              <th className="py-3 px-4">Membership Tier</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFF2F0]">
            {filtered.map((user) => (
              <tr key={user.id} className="hover:bg-[#F7F8F7]/70">
                <td className="py-3 px-4">
                  <div className="font-medium text-[#111916]">{user.name}</div>
                  <div className="text-xs text-[#66736D]">{user.email}</div>
                </td>
                <td className="py-3 px-4 text-xs text-[#48544F]">
                  {user.role} · {user.country}
                </td>
                <td className="py-3 px-4 text-xs text-[#111916]">{user.tier}</td>
                <td className={`py-3 px-4 text-xs font-medium capitalize ${STATUS_STYLE[user.status]}`}>
                  {user.status}
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                  {user.status !== 'active' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(user.id, 'active')}
                      className="text-xs font-medium text-[#0D5C3E] hover:underline cursor-pointer"
                    >
                      Activate
                    </button>
                  )}
                  {user.status !== 'suspended' && (
                    <button
                      type="button"
                      onClick={() => onUpdateStatus(user.id, 'suspended')}
                      className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      Suspend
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

/* ---------------- EMPLOYER MANAGEMENT ---------------- */
export function EmployersPanel({
  employers,
  onUpdateEmployer,
}: {
  employers: EmployerRecord[];
  onUpdateEmployer: (id: string, patch: Partial<EmployerRecord>) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">Employer Management</h2>
        <p className="text-sm text-[#48544F] mt-1">
          Verify employer organisations, inspect active posting quotas, monitor wallet balances, and
          adjust allowances.
        </p>
      </div>

      <div className="border border-[#DDE3E0] rounded-lg bg-white overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[820px]">
          <thead className="bg-[#F7F8F7] border-b border-[#DDE3E0] text-xs font-medium text-[#48544F]">
            <tr>
              <th className="py-3 px-4">Company &amp; Contact</th>
              <th className="py-3 px-4">Tier</th>
              <th className="py-3 px-4">Posting Plan</th>
              <th className="py-3 px-4 text-right">Quota Used</th>
              <th className="py-3 px-4 text-right">Wallet</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFF2F0]">
            {employers.map((emp) => (
              <tr key={emp.id} className="hover:bg-[#F7F8F7]/70">
                <td className="py-3 px-4">
                  <div className="font-medium text-[#111916]">{emp.company}</div>
                  <div className="text-xs text-[#66736D]">
                    {emp.contactName} · {emp.country}
                  </div>
                </td>
                <td className="py-3 px-4 text-xs text-[#48544F]">{emp.tier}</td>
                <td className="py-3 px-4 text-xs text-[#111916]">{emp.postingPlan}</td>
                <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-[#111916]">
                  {emp.quotaUsed} / {emp.quotaLimit}
                </td>
                <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-[#111916]">
                  ${emp.walletBalance.toFixed(2)}
                </td>
                <td className={`py-3 px-4 text-xs font-medium capitalize ${STATUS_STYLE[emp.status]}`}>
                  {emp.status}
                </td>
                <td className="py-3 px-4 text-right whitespace-nowrap space-x-3">
                  {emp.status !== 'verified' && (
                    <button
                      type="button"
                      onClick={() => onUpdateEmployer(emp.id, { status: 'verified' })}
                      className="text-xs font-medium text-[#0D5C3E] hover:underline cursor-pointer"
                    >
                      Verify
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateEmployer(emp.id, { quotaLimit: emp.quotaLimit + 1 })
                    }
                    className="text-xs font-medium text-[#111916] hover:underline cursor-pointer"
                  >
                    +1 Quota
                  </button>
                  {emp.status !== 'suspended' && (
                    <button
                      type="button"
                      onClick={() => onUpdateEmployer(emp.id, { status: 'suspended' })}
                      className="text-xs font-medium text-[#B91C1C] hover:underline cursor-pointer"
                    >
                      Suspend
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

/* ---------------- FREELANCER VERIFICATION ---------------- */
export function FreelancerVerificationPanel({
  records,
  onUpdate,
}: {
  records: FreelancerVerificationRecord[];
  onUpdate: (id: string, status: FreelancerVerificationRecord['status'], note: string) => void;
}) {
  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">
          Freelancer Verification
        </h2>
        <p className="text-sm text-[#48544F] mt-1">
          Review identity submissions, portfolios, and specialist credentials before granting
          verified marketplace status.
        </p>
      </div>

      <div className="border border-[#DDE3E0] rounded-lg bg-white divide-y divide-[#DDE3E0]">
        {records.map((rec) => (
          <div
            key={rec.id}
            className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#66736D] flex-wrap">
                <span className="font-medium text-[#111916]">{rec.country}</span>
                <span aria-hidden="true">·</span>
                <span>{rec.experience}</span>
                <span aria-hidden="true">·</span>
                <span>
                  ID Document: {rec.identitySubmitted ? 'Submitted' : 'Missing'}
                </span>
                <span aria-hidden="true">·</span>
                <span className={`font-medium capitalize ${STATUS_STYLE[rec.status]}`}>
                  {rec.status.replace('_', ' ')}
                </span>
              </div>
              <h3 className="font-display text-lg font-semibold text-[#111916]">{rec.name}</h3>
              <p className="text-sm text-[#48544F]">{rec.specialty}</p>
              <a
                href={rec.portfolioUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0D5C3E] hover:underline"
              >
                {rec.portfolioUrl}
                <ExternalLink className="w-3 h-3" />
              </a>
              {rec.reviewerNote && (
                <p className="text-xs text-[#66736D] pt-1">Note: {rec.reviewerNote}</p>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onUpdate(rec.id, 'verified', 'Identity and portfolio verified by admin.')
                }
                className="h-9 px-3.5 rounded-md bg-[#0D5C3E] text-white text-xs font-medium hover:bg-[#09452E] cursor-pointer"
              >
                Verify
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdate(rec.id, 'needs_info', 'Additional portfolio or ID proof requested.')
                }
                className="h-9 px-3.5 rounded-md border border-[#1D4ED8] text-[#1D4ED8] text-xs font-medium hover:bg-[#EFF6FF] cursor-pointer"
              >
                Request Info
              </button>
              <button
                type="button"
                onClick={() =>
                  onUpdate(rec.id, 'rejected', 'Verification declined pending valid records.')
                }
                className="h-9 px-3.5 rounded-md border border-[#B91C1C] text-[#B91C1C] text-xs font-medium hover:bg-[#FEF2F2] cursor-pointer"
              >
                Reject
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ---------------- JOB & SERVICE APPROVAL ---------------- */
export function ModerationQueuePanel({
  heading,
  description,
  items,
  onModerate,
}: {
  heading: string;
  description: string;
  items: ListingModerationRecord[];
  onModerate: (id: string, status: ListingModerationRecord['status'], note: string) => void;
}) {
  const [filter, setFilter] = useState<'all' | ListingModerationRecord['status']>('all');

  const visible = items.filter((item) => (filter === 'all' ? true : item.status === filter));

  return (
    <div className="space-y-5">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">{heading}</h2>
        <p className="text-sm text-[#48544F] mt-1">{description}</p>
      </div>

      <div className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg w-fit overflow-x-auto">
        {(['all', 'pending', 'approved', 'paused', 'rejected'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setFilter(tab)}
            className={`px-3 py-1.5 text-xs font-medium rounded-md capitalize whitespace-nowrap cursor-pointer ${
              filter === tab ? 'bg-white text-[#111916] shadow-xs' : 'text-[#48544F]'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="border border-[#DDE3E0] rounded-lg bg-white divide-y divide-[#DDE3E0]">
        {visible.length === 0 ? (
          <p className="p-8 text-center text-sm text-[#66736D]">No listings in this status.</p>
        ) : (
          visible.map((item) => (
            <div
              key={item.id}
              className="p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs text-[#66736D] flex-wrap">
                  <span>{item.owner}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono tabular-nums text-[#111916]">{item.rateLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span className={`font-medium capitalize ${STATUS_STYLE[item.status]}`}>
                    {item.status}
                  </span>
                </div>
                <h3 className="font-display text-lg font-semibold text-[#111916]">{item.title}</h3>
                {item.reviewerNote && (
                  <p className="text-xs text-[#66736D]">Review note: {item.reviewerNote}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    onModerate(item.id, 'approved', 'Approved for public marketplace listing.')
                  }
                  className="h-9 px-3.5 rounded-md bg-[#0D5C3E] text-white text-xs font-medium hover:bg-[#09452E] cursor-pointer"
                >
                  Approve
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onModerate(item.id, 'paused', 'Temporarily paused pending scope clarification.')
                  }
                  className="h-9 px-3.5 rounded-md border border-[#DDE3E0] text-[#111916] text-xs font-medium hover:bg-[#F7F8F7] cursor-pointer"
                >
                  Pause
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onModerate(item.id, 'rejected', 'Did not meet marketplace listing guidelines.')
                  }
                  className="h-9 px-3.5 rounded-md border border-[#B91C1C] text-[#B91C1C] text-xs font-medium hover:bg-[#FEF2F2] cursor-pointer"
                >
                  Reject
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

/* ---------------- MEMBERSHIP MANAGEMENT ---------------- */
export function MembershipsAdminPanel({
  registrations,
  onActivateRegistration,
}: {
  registrations: Record<string, MembershipRegistration>;
  onActivateRegistration: (tierId: string) => void;
}) {
  const regList = Object.values(registrations);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="font-display text-2xl font-semibold text-[#111916]">
          Membership Management
        </h2>
        <p className="text-sm text-[#48544F] mt-1">
          All nine annual membership tiers, access restrictions, and live member sign-ups recorded
          from the website.
        </p>
      </div>

      <div className="border border-[#DDE3E0] rounded-lg bg-white overflow-x-auto">
        <table className="w-full text-left text-sm min-w-[700px]">
          <thead className="bg-[#F7F8F7] border-b border-[#DDE3E0] text-xs font-medium text-[#48544F]">
            <tr>
              <th className="py-3 px-4">Tier</th>
              <th className="py-3 px-4">Category</th>
              <th className="py-3 px-4 text-right">Annual Price</th>
              <th className="py-3 px-4">Access Rule</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#EFF2F0]">
            {MEMBERSHIP_TIERS.map((tier) => (
              <tr key={tier.id} className="hover:bg-[#F7F8F7]/70">
                <td className="py-3 px-4 font-medium text-[#111916]">{tier.name}</td>
                <td className="py-3 px-4 text-xs text-[#48544F]">{tier.groupLabel}</td>
                <td className="py-3 px-4 text-right font-mono text-xs tabular-nums text-[#0D5C3E]">
                  ${tier.priceAmount.toFixed(2)}/yr
                </td>
                <td className="py-3 px-4 text-xs text-[#48544F]">
                  {tier.freeSignupAllowed
                    ? 'Free sign up allowed; services locked until paid'
                    : 'Paid annual subscription required'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="space-y-3">
        <h3 className="font-display text-lg font-semibold text-[#111916]">
          Recent Website Registrations ({regList.length})
        </h3>

        {regList.length === 0 ? (
          <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 text-sm text-[#66736D]">
            New registrations submitted through the Membership Tiers section appear here
            automatically.
          </div>
        ) : (
          <div className="border border-[#DDE3E0] rounded-lg bg-white divide-y divide-[#DDE3E0]">
            {regList.map((reg) => (
              <div
                key={reg.tierId}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-medium text-sm text-[#111916]">
                    {reg.fullName} · {reg.tierName} ({reg.priceLabel})
                  </p>
                  <p className="text-xs text-[#66736D] mt-0.5">
                    {reg.email} · {reg.paymentPartner} · {reg.registeredAt}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-xs font-medium ${
                      reg.status === 'active' ? 'text-[#0D5C3E]' : 'text-[#B45309]'
                    }`}
                  >
                    {reg.status === 'active' ? 'Active' : 'Restricted (Unpaid)'}
                  </span>
                  {reg.status === 'restricted_free' && (
                    <button
                      type="button"
                      onClick={() => onActivateRegistration(reg.tierId)}
                      className="h-8 px-3 rounded-md bg-[#0D5C3E] text-white text-xs font-medium hover:bg-[#09452E] cursor-pointer"
                    >
                      Unlock Account
                    </button>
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
