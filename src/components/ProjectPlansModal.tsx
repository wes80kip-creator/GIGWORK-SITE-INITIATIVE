import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, CheckCircle2, Lock, Wallet, X } from 'lucide-react';
import {
  PAYMENT_LINKS,
  PAYMENT_PARTNERS,
  PROJECT_POSTING_PLANS,
  type ProjectPlanId,
} from '../data/membershipData';
import type { ListingCategory, MarketplaceListing } from '../data/marketplaceData';
import { useCurrency } from '../context/CurrencyContext';

interface ProjectPlansModalProps {
  open: boolean;
  activePlanId: ProjectPlanId | null;
  walletBalance: number;
  quotaUsed: number;
  restrictAffiliateBalances?: boolean;
  restrictWalletBalances?: boolean;
  onClose: () => void;
  onTopUpWallet: (amount: number, partner: string) => void;
  onSubscribePlan: (planId: ProjectPlanId) => { ok: boolean; message: string };
  onPublishProject: (listing: MarketplaceListing) => { ok: boolean; message: string };
}

export function ProjectPlansModal({
  open,
  activePlanId,
  walletBalance,
  quotaUsed,
  restrictAffiliateBalances = true,
  restrictWalletBalances = true,
  onClose,
  onTopUpWallet,
  onSubscribePlan,
  onPublishProject,
}: ProjectPlansModalProps) {
  const { currency, formatPrice, formatTextPrices } = useCurrency();
  const [view, setView] = useState<'plans' | 'post'>('plans');
  const [topUpAmount, setTopUpAmount] = useState<number>(10);
  const [topUpPartner, setTopUpPartner] = useState<string>(PAYMENT_PARTNERS[1].name);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  // Project posting form state
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [location, setLocation] = useState('Remote Global');
  const [category, setCategory] = useState<ListingCategory>('jobs');
  const [rateLabel, setRateLabel] = useState('');
  const [summary, setSummary] = useState('');

  useEffect(() => {
    if (!open) return;
    setFeedback(null);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activePlan = PROJECT_POSTING_PLANS.find((p) => p.id === activePlanId) ?? null;
  const quotaTotal = activePlan?.monthlyQuota ?? 0;
  const quotaRemaining = Math.max(0, quotaTotal - quotaUsed);

  const handleSubscribe = (planId: ProjectPlanId) => {
    const res = onSubscribePlan(planId);
    setFeedback({ type: res.ok ? 'ok' : 'err', text: res.message });
    if (res.ok) {
      setView('post');
    }
  };

  const handleTopUp = () => {
    if (restrictWalletBalances) {
      setFeedback({
        type: 'err',
        text: 'Platform account wallet balances are restricted and managed exclusively by Admin. Use Paystack or PayPal checkout below.',
      });
      return;
    }
    onTopUpWallet(topUpAmount, topUpPartner);
    setFeedback({
      type: 'ok',
      text: `Added ${formatPrice(topUpAmount)} to your GIGWORK Wallet via ${topUpPartner}.`,
    });
  };

  const handlePostSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!activePlan) {
      setFeedback({
        type: 'err',
        text: 'Select a monthly Starter, Pro, or Elite posting plan first to unlock your quota.',
      });
      setView('plans');
      return;
    }
    if (title.trim().length < 4 || organization.trim().length < 2 || summary.trim().length < 15) {
      setFeedback({
        type: 'err',
        text: 'Enter a project title, organisation name, and short scope summary (at least 15 characters).',
      });
      return;
    }

    const newListing: MarketplaceListing = {
      id: `user-post-${Date.now()}`,
      category,
      title: title.trim(),
      organization: organization.trim(),
      location: location.trim() || 'Remote Global',
      arrangement: 'Paid Subscription Listing',
      rateLabel: rateLabel.trim() || 'Budget open',
      summary: summary.trim(),
      details: [
        `Published under the ${activePlan.name} plan (${activePlan.priceLabel}, ${activePlan.monthlyQuota} post quota).`,
        'Managed directly through your GIGWORK Wallet and client inquiries.',
        'Review incoming interest and schedule engagements from your account.',
      ],
      postedLabel: 'Posted just now',
      audienceTag: category === 'services' ? 'Employers & Businesses' : 'Job Seekers & Freelancers',
      ctaLabel: category === 'services' ? 'Request Booking' : 'Apply for Role',
    };

    const res = onPublishProject(newListing);
    setFeedback({ type: res.ok ? 'ok' : 'err', text: res.message });
    if (res.ok) {
      setTitle('');
      setOrganization('');
      setRateLabel('');
      setSummary('');
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1A16]/65 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="plans-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-lg bg-white border border-[#DDE3E0] shadow-xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-[#DDE3E0] px-6 py-4 flex items-center justify-between gap-4 z-10">
          <div className="flex items-center gap-3 flex-wrap">
            <h3
              id="plans-modal-title"
              className="font-display text-lg font-semibold text-[#111916]"
            >
              Contract &amp; Project Posting Plans
            </h3>
            <span className="text-xs font-mono tabular-nums text-[#0D5C3E] inline-flex items-center gap-1.5">
              <Wallet className="w-3.5 h-3.5" aria-hidden="true" />
              Wallet: {formatPrice(walletBalance)}
            </span>
          </div>
          <button
            type="button"
            aria-label="Close plans dialog"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDE3E0] text-[#48544F] hover:text-[#111916] hover:bg-[#F7F8F7] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          {/* Wallet & Quota Summary Bar */}
          <div className="rounded-lg border border-[#DDE3E0] bg-[#F7F8F7] p-5 grid grid-cols-1 md:grid-cols-3 gap-5">
            <div>
              <p className="text-xs text-[#66736D]">Active posting subscription</p>
              <p className="mt-1 font-display text-lg font-semibold text-[#111916]">
                {activePlan
                  ? `${activePlan.name} (${formatTextPrices(activePlan.priceLabel)})`
                  : 'No active plan'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#66736D]">Monthly post quota</p>
              <p className="mt-1 font-mono text-lg font-medium text-[#111916] tabular-nums">
                {activePlan ? `${quotaRemaining} of ${quotaTotal} remaining` : '0 posts unlocked'}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#66736D]">Wallet charge rule</p>
              <p className="mt-1 text-xs leading-relaxed text-[#48544F]">
                {restrictWalletBalances
                  ? 'Platform account wallet balances are restricted and managed exclusively by Admin. Use Paystack or PayPal checkout below.'
                  : 'Monthly fees deduct directly from your GIGWORK Wallet and renew your exact post quota every billing cycle.'}
                {restrictAffiliateBalances
                  ? ' Affiliate commission balances are restricted and cannot be used.'
                  : ''}
              </p>
            </div>
          </div>

          {/* Mode Tabs */}
          <div
            role="tablist"
            aria-label="Plans and project posting"
            className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg w-fit"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'plans'}
              onClick={() => setView('plans')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                view === 'plans'
                  ? 'bg-white text-[#111916] shadow-xs'
                  : 'text-[#48544F] hover:text-[#111916]'
              }`}
            >
              Posting Plans &amp; Wallet
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'post'}
              onClick={() => setView('post')}
              className={`px-4 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                view === 'post'
                  ? 'bg-white text-[#111916] shadow-xs'
                  : 'text-[#48544F] hover:text-[#111916]'
              }`}
            >
              Post a Project ({quotaRemaining} left)
            </button>
          </div>

          {feedback && (
            <div
              role="status"
              className={`rounded-md p-4 flex items-start gap-2.5 text-sm ${
                feedback.type === 'ok'
                  ? 'bg-[#E6F0EC] text-[#111916]'
                  : 'bg-[#FEF3C7] text-[#111916]'
              }`}
            >
              <CheckCircle2
                className={`w-4 h-4 shrink-0 mt-0.5 ${
                  feedback.type === 'ok' ? 'text-[#0D5C3E]' : 'text-[#B45309]'
                }`}
              />
              <span>{formatTextPrices(feedback.text)}</span>
            </div>
          )}

          {view === 'plans' ? (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {PROJECT_POSTING_PLANS.map((plan) => {
                  const isCurrent = activePlanId === plan.id;
                  return (
                    <div
                      key={plan.id}
                      className={`rounded-lg border p-5 flex flex-col justify-between ${
                        isCurrent
                          ? 'border-[#0D5C3E] bg-[#F4F9F7]'
                          : 'border-[#DDE3E0] bg-white'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="font-display text-xl font-semibold text-[#111916]">
                            {plan.name}
                          </h4>
                          <span className="text-xs font-mono text-[#0D5C3E] tabular-nums">
                            {plan.quotaLabel}
                          </span>
                        </div>
                        <p className="mt-2 font-mono text-2xl font-medium text-[#111916] tabular-nums">
                          {formatPrice(plan.monthlyPrice, { compactWhole: true })}
                          <span className="text-xs font-sans font-normal text-[#66736D]">
                            {' '}
                            / month
                          </span>
                        </p>
                        <p className="mt-2.5 text-sm text-[#48544F] leading-relaxed">
                          {plan.description}
                        </p>
                        <ul className="mt-4 pt-4 border-t border-[#EFF2F0] space-y-2 text-xs text-[#48544F]">
                          {plan.highlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <Check className="w-3.5 h-3.5 text-[#0D5C3E] shrink-0 mt-0.5" />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSubscribe(plan.id)}
                        className={`mt-6 w-full h-10 rounded-md text-sm font-medium transition-colors cursor-pointer ${
                          isCurrent
                            ? 'bg-[#E6F0EC] text-[#0D5C3E] hover:bg-[#d8e9e2]'
                            : 'bg-[#0D5C3E] text-white hover:bg-[#09452E]'
                        }`}
                      >
                        {isCurrent
                          ? `Current Plan · ${plan.quotaLabel}`
                          : `Activate ${plan.name} (${formatTextPrices(plan.priceLabel)})`}
                      </button>
                    </div>
                  );
                })}
              </div>

              {/* Wallet Top-Up */}
              <div className="rounded-lg border border-[#DDE3E0] bg-white p-5 space-y-4">
                <div>
                  <h4 className="font-display text-base font-semibold text-[#111916]">
                    Fund GIGWORK Wallet
                  </h4>
                  <p className="text-xs text-[#66736D] mt-0.5">
                    {restrictWalletBalances
                      ? 'Platform wallet balances are locked to Admin management only. Pay directly via Paystack or PayPal below.'
                      : 'Add wallet credit using any supported payment partner to cover monthly posting subscriptions and quota charges.'}
                  </p>
                  {restrictWalletBalances && (
                    <p className="mt-2.5 flex items-start gap-2 rounded-md border border-[#FCD34D] bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]">
                      <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                      <span>
                        Users are restricted from spending or funding platform account wallet
                        balances. Only Admin can credit, debit, or adjust wallet balances.
                      </span>
                    </p>
                  )}
                  {restrictAffiliateBalances && (
                    <p className="mt-2 flex items-start gap-2 rounded-md border border-[#FCD34D] bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]">
                      <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                      <span>
                        Affiliate commission balances cannot be converted, transferred, or spent on
                        posting plans, wallet top-ups, or marketplace services.
                      </span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
                  <div>
                    <label
                      htmlFor="wallet-amount"
                      className="block text-xs font-medium text-[#111916] mb-1.5"
                    >
                      Amount ({currency})
                    </label>
                    <select
                      id="wallet-amount"
                      disabled={restrictWalletBalances}
                      value={topUpAmount}
                      onChange={(e) => setTopUpAmount(Number(e.target.value))}
                      className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] disabled:opacity-50"
                    >
                      <option value={5}>{formatPrice(5)}</option>
                      <option value={10}>{formatPrice(10)}</option>
                      <option value={25}>{formatPrice(25)}</option>
                      <option value={50}>{formatPrice(50)}</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="wallet-partner"
                      className="block text-xs font-medium text-[#111916] mb-1.5"
                    >
                      Payment partner
                    </label>
                    <select
                      id="wallet-partner"
                      disabled={restrictWalletBalances}
                      value={topUpPartner}
                      onChange={(e) => setTopUpPartner(e.target.value)}
                      className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] disabled:opacity-50"
                    >
                      {PAYMENT_PARTNERS.filter((p) => p.id !== 'gigwork-wallet').map((partner) => (
                        <option key={partner.id} value={partner.name}>
                          {partner.name} · {partner.region}
                        </option>
                      ))}
                    </select>
                  </div>

                  <button
                    type="button"
                    disabled={restrictWalletBalances}
                    onClick={handleTopUp}
                    className="h-10 px-4 rounded-md bg-[#111916] text-white text-sm font-medium hover:bg-[#0D5C3E] transition-colors disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
                  >
                    {restrictWalletBalances ? 'Admin Managed Only' : 'Add Wallet Credit'}
                  </button>
                </div>

                <div className="pt-3 border-t border-[#EFF2F0] flex flex-wrap items-center gap-3">
                  <span className="text-xs text-[#66736D]">Online checkout:</span>
                  <a
                    href={PAYMENT_LINKS.paypal}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#0D5C3E] hover:bg-[#E6F0EC] transition-colors whitespace-nowrap"
                  >
                    Pay with PayPal
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={PAYMENT_LINKS.paystack}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 h-9 px-3.5 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#0D5C3E] hover:bg-[#E6F0EC] transition-colors whitespace-nowrap"
                  >
                    Pay with Paystack
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handlePostSubmit} className="space-y-4" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="post-title"
                    className="block text-xs font-medium text-[#111916] mb-1.5"
                  >
                    Project or role title
                  </label>
                  <input
                    id="post-title"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Mobile App UI Redesign"
                    className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="post-org"
                    className="block text-xs font-medium text-[#111916] mb-1.5"
                  >
                    Organisation or client name
                  </label>
                  <input
                    id="post-org"
                    type="text"
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g. Rift Valley Digital"
                    className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label
                    htmlFor="post-cat"
                    className="block text-xs font-medium text-[#111916] mb-1.5"
                  >
                    Listing category
                  </label>
                  <select
                    id="post-cat"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as ListingCategory)}
                    className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  >
                    <option value="jobs">Jobs &amp; Remote</option>
                    <option value="services">Pro Services</option>
                    <option value="courses">Digital Courses</option>
                    <option value="affiliates">Affiliates</option>
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="post-location"
                    className="block text-xs font-medium text-[#111916] mb-1.5"
                  >
                    Location
                  </label>
                  <input
                    id="post-location"
                    type="text"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Remote / City"
                    className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="post-rate"
                    className="block text-xs font-medium text-[#111916] mb-1.5"
                  >
                    Budget or rate
                  </label>
                  <input
                    id="post-rate"
                    type="text"
                    value={rateLabel}
                    onChange={(e) => setRateLabel(e.target.value)}
                    placeholder="e.g. $1,200 fixed"
                    className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="post-summary"
                  className="block text-xs font-medium text-[#111916] mb-1.5"
                >
                  Scope and deliverables
                </label>
                <textarea
                  id="post-summary"
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Describe the project goals, expected deliverables, and ideal timeline."
                  className="w-full p-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <p className="text-xs text-[#66736D]">
                  {activePlan
                    ? `Publishing deducts 1 post from your ${activePlan.name} quota (${quotaRemaining} remaining).`
                    : `Choose Starter (${formatPrice(1, { compactWhole: true })}/month), Pro (${formatPrice(3, { compactWhole: true })}/month), or Elite (${formatPrice(5, { compactWhole: true })}/month) to publish.`}
                </p>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  Publish Project Post
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
