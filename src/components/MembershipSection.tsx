import { useMemo, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Lock, Wallet } from 'lucide-react';
import {
  MEMBERSHIP_GROUP_LABELS,
  MEMBERSHIP_TIERS,
  PAYMENT_PARTNERS,
  PROJECT_POSTING_PLANS,
  type MembershipGroup,
  type MembershipTier,
  type ProjectPlanId,
} from '../data/membershipData';
import type { MembershipRegistration } from './MembershipSignupModal';
import { useCurrency } from '../context/CurrencyContext';

const GROUP_TABS: Array<'all' | MembershipGroup> = ['all', 'talent', 'employers', 'partners'];

interface MembershipSectionProps {
  registrations: Record<string, MembershipRegistration>;
  activeProjectPlanId: ProjectPlanId | null;
  walletBalance: number;
  quotaUsed: number;
  onSelectTier: (tier: MembershipTier, mode: 'subscribe' | 'free') => void;
  onOpenProjectPlans: () => void;
}

export function MembershipSection({
  registrations,
  activeProjectPlanId,
  walletBalance,
  quotaUsed,
  onSelectTier,
  onOpenProjectPlans,
}: MembershipSectionProps) {
  const { formatPrice } = useCurrency();
  const [group, setGroup] = useState<'all' | MembershipGroup>('all');

  const visibleTiers = useMemo(() => {
    if (group === 'all') return MEMBERSHIP_TIERS;
    return MEMBERSHIP_TIERS.filter((t) => t.group === group);
  }, [group]);

  const activePlan = PROJECT_POSTING_PLANS.find((p) => p.id === activeProjectPlanId) ?? null;
  const remainingQuota = activePlan ? Math.max(0, activePlan.monthlyQuota - quotaUsed) : 0;

  return (
    <section
      id="memberships"
      className="py-20 sm:py-24 bg-[#F7F8F7] border-t border-b border-[#DDE3E0] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-16">
        {/* Part 1: Annual Membership Tiers */}
        <div>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DDE3E0]">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0D5C3E]">Membership tiers</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] [text-wrap:balance]">
                Annual membership plans and required sign-up details
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#48544F]">
                Choose the category matching your role. Starter Freelancer, Freelancer Pro, and
                Basic Employer permit free registration, while platform services stay restricted
                until the annual subscription is completed.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter membership categories"
              className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg overflow-x-auto shrink-0"
            >
              {GROUP_TABS.map((tab) => {
                const active = group === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setGroup(tab)}
                    className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-white text-[#111916] shadow-xs'
                        : 'text-[#48544F] hover:text-[#111916]'
                    }`}
                  >
                    {MEMBERSHIP_GROUP_LABELS[tab]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleTiers.map((tier) => {
              const reg = registrations[tier.id];
              return (
                <article
                  key={tier.id}
                  className={`rounded-lg border p-6 flex flex-col justify-between bg-white ${
                    reg?.status === 'active' ? 'border-[#0D5C3E]' : 'border-[#DDE3E0]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-[#66736D]">
                      <span className="font-mono tabular-nums">{tier.index}.</span>
                      <span className="text-right">{tier.groupLabel}</span>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold text-[#111916] leading-snug">
                      {tier.name}
                    </h3>

                    <p className="mt-2 font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
                      {formatPrice(tier.priceAmount)}
                      <span className="text-xs font-sans font-normal text-[#66736D]">
                        {' '}
                        / year
                      </span>
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-[#48544F]">{tier.summary}</p>

                    <div className="mt-4 pt-4 border-t border-[#EFF2F0] space-y-2">
                      <p className="text-xs font-semibold text-[#111916] flex items-center gap-1.5">
                        {tier.freeSignupAllowed ? (
                          <Lock className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                        ) : (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0D5C3E] shrink-0" />
                        )}
                        <span>
                          {tier.freeSignupAllowed
                            ? 'Free sign up allowed (restricted until paid)'
                            : 'Paid annual subscription'}
                        </span>
                      </p>
                      <p className="text-xs text-[#66736D] leading-relaxed">{tier.accessRule}</p>
                    </div>

                    <div className="mt-4 pt-4 border-t border-[#EFF2F0]">
                      <p className="text-xs font-medium text-[#111916] mb-2">
                        Sign-up details needed
                      </p>
                      <ul className="space-y-1.5 text-xs text-[#48544F] list-disc pl-4">
                        {tier.requiredDetails.map((detail) => (
                          <li key={detail} className="leading-relaxed">
                            {detail}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#EFF2F0] space-y-2.5">
                    {reg && (
                      <p
                        className={`text-xs font-medium ${
                          reg.status === 'active' ? 'text-[#0D5C3E]' : 'text-[#B45309]'
                        }`}
                      >
                        {reg.status === 'active'
                          ? `Active · Subscribed via ${reg.paymentPartner}`
                          : 'Registered free · Services restricted until paid'}
                      </p>
                    )}

                    <button
                      type="button"
                      onClick={() => onSelectTier(tier, 'subscribe')}
                      className="w-full h-10 px-4 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      {reg?.status === 'active' ? 'View or Update Subscription' : 'Subscribe'}
                    </button>

                    {tier.freeSignupAllowed && reg?.status !== 'active' && (
                      <button
                        type="button"
                        onClick={() => onSelectTier(tier, 'free')}
                        className="w-full h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-xs sm:text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Free Sign Up (Restricted)
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Part 2: Contract / Project Posting Subscriptions (Wallet Charges & Quotas) */}
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-[#DDE3E0]">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#0D5C3E]">
                Contract &amp; project posting subscriptions
              </p>
              <h3 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111916]">
                Monthly posting plans billed from your GIGWORK Wallet
              </h3>
              <p className="mt-2 text-sm sm:text-base text-[#48544F] leading-relaxed">
                Publishing contracts and projects requires an active monthly subscription. Charges
                deduct directly from your GIGWORK Wallet and grant a fixed monthly post quota.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
              <div className="text-xs text-[#48544F] sm:text-right pr-2">
                <div className="font-mono font-medium text-[#111916] tabular-nums inline-flex items-center gap-1.5">
                  <Wallet className="w-3.5 h-3.5 text-[#0D5C3E]" aria-hidden="true" />
                  Wallet: {formatPrice(walletBalance)}
                </div>
                <div className="mt-0.5 text-[#66736D]">
                  {activePlan
                    ? `${activePlan.name} · ${remainingQuota} of ${activePlan.monthlyQuota} posts left`
                    : 'No active posting quota'}
                </div>
              </div>

              <button
                type="button"
                onClick={onOpenProjectPlans}
                className="inline-flex items-center justify-center gap-2 h-11 px-6 rounded-md bg-[#111916] text-white text-sm font-medium hover:bg-[#0D5C3E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                Plans
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            {PROJECT_POSTING_PLANS.map((plan) => {
              const isCurrent = activeProjectPlanId === plan.id;
              return (
                <div
                  key={plan.id}
                  className={`rounded-md border p-5 flex flex-col justify-between ${
                    isCurrent ? 'border-[#0D5C3E] bg-[#F4F9F7]' : 'border-[#DDE3E0] bg-[#F7F8F7]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-display text-lg font-semibold text-[#111916]">
                        {plan.name}
                      </h4>
                      <span className="font-mono text-xs text-[#0D5C3E] tabular-nums">
                        {plan.quotaLabel}
                      </span>
                    </div>
                    <p className="mt-1.5 font-mono text-2xl font-medium text-[#111916] tabular-nums">
                      {formatPrice(plan.monthlyPrice, { compactWhole: true })}
                      <span className="text-xs font-sans font-normal text-[#66736D]"> / month</span>
                    </p>
                    <p className="mt-2 text-sm text-[#48544F] leading-relaxed">{plan.description}</p>
                  </div>

                  <button
                    type="button"
                    onClick={onOpenProjectPlans}
                    className="mt-4 text-left text-sm font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-4 cursor-pointer"
                  >
                    {isCurrent ? 'Manage wallet & post project' : 'Open Plans dialog'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Part 3: Supported Payment Partners */}
        <div className="space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-[#0D5C3E]">Payment partners</p>
              <h3 className="mt-1 font-display text-2xl font-semibold text-[#111916]">
                Accepted rails for memberships, wallet top-ups, and quotas
              </h3>
            </div>
            <p className="text-xs text-[#66736D]">
              Supports African mobile money, local cards, and global billing
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#DDE3E0] bg-white rounded-lg overflow-hidden">
            {PAYMENT_PARTNERS.map((partner) => (
              <div
                key={partner.id}
                className="p-5 border-r border-b border-[#DDE3E0] flex flex-col justify-between gap-3"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <h4 className="font-display text-base font-semibold text-[#111916]">
                      {partner.name}
                    </h4>
                    <span className="text-xs text-[#66736D]">{partner.region}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[#48544F]">
                    {partner.supportedMethods}
                  </p>
                </div>

                {partner.checkoutUrl && (
                  <a
                    href={partner.checkoutUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-4 w-fit whitespace-nowrap"
                  >
                    Pay with {partner.name}
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
