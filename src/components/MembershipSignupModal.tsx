import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Lock, X } from 'lucide-react';
import {
  PAYMENT_LINKS,
  PAYMENT_PARTNERS,
  type MembershipTier,
} from '../data/membershipData';
import { useCurrency } from '../context/CurrencyContext';

export interface MembershipRegistration {
  tierId: string;
  tierName: string;
  priceLabel: string;
  status: 'active' | 'restricted_free';
  paymentPartner: string;
  fullName: string;
  email: string;
  details: Record<string, string>;
  registeredAt: string;
}

interface MembershipSignupModalProps {
  tier: MembershipTier | null;
  initialMode: 'subscribe' | 'free';
  restrictAffiliateBalances?: boolean;
  restrictWalletBalances?: boolean;
  onClose: () => void;
  onComplete: (registration: MembershipRegistration) => void;
  onOpenPrivacy: () => void;
}

export function MembershipSignupModal({
  tier,
  initialMode,
  restrictAffiliateBalances = true,
  restrictWalletBalances = true,
  onClose,
  onComplete,
  onOpenPrivacy,
}: MembershipSignupModalProps) {
  const { formatTextPrices } = useCurrency();
  const availablePartners = restrictWalletBalances
    ? PAYMENT_PARTNERS.filter((p) => p.id !== 'gigwork-wallet')
    : PAYMENT_PARTNERS;
  const [mode, setMode] = useState<'subscribe' | 'free'>(initialMode);
  const [paymentPartner, setPaymentPartner] = useState<string>(availablePartners[0].name);
  const [values, setValues] = useState<Record<string, string>>({});
  const [error, setError] = useState('');
  const [completed, setCompleted] = useState<MembershipRegistration | null>(null);

  useEffect(() => {
    if (!tier) return;
    setMode(tier.freeSignupAllowed ? initialMode : 'subscribe');
    setPaymentPartner(availablePartners[0].name);
    setValues({});
    setError('');
    setCompleted(null);
  }, [tier, initialMode, restrictWalletBalances]);

  useEffect(() => {
    if (!tier) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tier, onClose]);

  if (!tier) return null;

  const updateField = (id: string, val: string) => {
    setValues((prev) => ({ ...prev, [id]: val }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    for (const field of tier.fields) {
      const val = (values[field.id] ?? '').trim();
      if (field.required && !val) {
        setError(`Please provide ${field.label.toLowerCase()}.`);
        return;
      }
      if (field.type === 'email' && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) {
        setError('Please enter a valid email address.');
        return;
      }
    }

    const registration: MembershipRegistration = {
      tierId: tier.id,
      tierName: tier.name,
      priceLabel: tier.priceLabel,
      status: mode === 'free' ? 'restricted_free' : 'active',
      paymentPartner: mode === 'free' ? 'Unpaid (Free Registration)' : paymentPartner,
      fullName: (values.fullName ?? '').trim(),
      email: (values.email ?? '').trim(),
      details: { ...values },
      registeredAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    };

    setError('');
    setCompleted(registration);
    onComplete(registration);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1A16]/65 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="membership-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-white border border-[#DDE3E0] shadow-xl">
        <div className="sticky top-0 bg-white border-b border-[#DDE3E0] px-6 py-4 flex items-center justify-between gap-4 z-10">
          <div className="text-xs text-[#48544F] flex items-center gap-2 flex-wrap">
            <span className="font-medium text-[#0D5C3E]">{tier.groupLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono font-medium text-[#111916] tabular-nums">
              {formatTextPrices(tier.priceLabel)}
            </span>
          </div>
          <button
            type="button"
            aria-label="Close membership registration"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDE3E0] text-[#48544F] hover:text-[#111916] hover:bg-[#F7F8F7] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="membership-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#111916]"
            >
              {tier.name}
            </h3>
            <p className="mt-1.5 text-sm text-[#48544F] leading-relaxed">{tier.accessRule}</p>
          </div>

          {completed ? (
            <div className="space-y-5">
              <div
                className={`rounded-md p-5 flex items-start gap-3 ${
                  completed.status === 'active'
                    ? 'bg-[#E6F0EC] text-[#111916]'
                    : 'bg-[#FEF3C7] text-[#111916]'
                }`}
              >
                {completed.status === 'active' ? (
                  <CheckCircle2 className="w-5 h-5 text-[#0D5C3E] shrink-0 mt-0.5" />
                ) : (
                  <Lock className="w-5 h-5 text-[#B45309] shrink-0 mt-0.5" />
                )}
                <div>
                  <p className="text-sm font-semibold">
                    {completed.status === 'active'
                      ? `${completed.tierName} subscription activated`
                      : `Free account created — platform services restricted`}
                  </p>
                  <p className="mt-1 text-sm text-[#48544F] leading-relaxed">
                    {completed.status === 'active'
                      ? `Registered for ${completed.fullName} (${completed.email}) at ${completed.priceLabel} via ${completed.paymentPartner}.`
                      : `Registered for ${completed.fullName} (${completed.email}). Complete your ${completed.priceLabel} subscription via any supported payment partner to unlock platform services.`}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-end gap-3">
                {completed.status === 'active' &&
                  (completed.paymentPartner === 'PayPal' ||
                    completed.paymentPartner === 'Paystack') && (
                    <a
                      href={
                        completed.paymentPartner === 'PayPal'
                          ? PAYMENT_LINKS.paypal
                          : PAYMENT_LINKS.paystack
                      }
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1.5 h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors whitespace-nowrap"
                    >
                      Complete Payment on {completed.paymentPartner}
                      <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                {completed.status === 'restricted_free' && (
                  <button
                    type="button"
                    onClick={() => {
                      setCompleted(null);
                      setMode('subscribe');
                    }}
                    className="h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors cursor-pointer"
                  >
                    Upgrade to Paid ({formatTextPrices(tier.priceLabel)})
                  </button>
                )}
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-5 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] transition-colors cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {tier.freeSignupAllowed && (
                <div
                  role="tablist"
                  aria-label="Registration option"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-1 p-1 bg-[#EFF2F0] rounded-lg"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'subscribe'}
                    onClick={() => setMode('subscribe')}
                    className={`py-2 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      mode === 'subscribe'
                        ? 'bg-white text-[#111916] shadow-xs'
                        : 'text-[#48544F] hover:text-[#111916]'
                    }`}
                  >
                    Subscribe ({formatTextPrices(tier.priceLabel)})
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'free'}
                    onClick={() => setMode('free')}
                    className={`py-2 px-3 rounded-md text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                      mode === 'free'
                        ? 'bg-white text-[#111916] shadow-xs'
                        : 'text-[#48544F] hover:text-[#111916]'
                    }`}
                  >
                    Free Sign Up (Restricted)
                  </button>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {tier.fields.map((field) => (
                  <div
                    key={field.id}
                    className={field.type === 'textarea' ? 'sm:col-span-2' : ''}
                  >
                    <label
                      htmlFor={`tier-field-${field.id}`}
                      className="block text-xs font-medium text-[#111916] mb-1.5"
                    >
                      {field.label}
                      {field.required ? '' : ' '}
                    </label>

                    {field.type === 'select' ? (
                      <select
                        id={`tier-field-${field.id}`}
                        value={values[field.id] ?? ''}
                        onChange={(e) => updateField(field.id, e.target.value)}
                        className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                      >
                        <option value="">{field.placeholder}</option>
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : field.type === 'textarea' ? (
                      <textarea
                        id={`tier-field-${field.id}`}
                        rows={3}
                        value={values[field.id] ?? ''}
                        onChange={(e) => updateField(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full p-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
                      />
                    ) : (
                      <input
                        id={`tier-field-${field.id}`}
                        type={field.type}
                        value={values[field.id] ?? ''}
                        onChange={(e) => updateField(field.id, e.target.value)}
                        placeholder={field.placeholder}
                        className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                      />
                    )}
                  </div>
                ))}
              </div>

              {mode === 'subscribe' && (
                <div className="pt-4 border-t border-[#DDE3E0] space-y-3">
                  <div>
                    <label
                      htmlFor="membership-payment-partner"
                      className="block text-xs font-medium text-[#111916] mb-1.5"
                    >
                      Payment partner for {tier.priceLabel}
                    </label>
                    <select
                      id="membership-payment-partner"
                      value={paymentPartner}
                      onChange={(e) => setPaymentPartner(e.target.value)}
                      className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                    >
                      {availablePartners.map((partner) => (
                        <option key={partner.id} value={partner.name}>
                          {partner.name} · {partner.region}
                        </option>
                      ))}
                    </select>
                    {restrictWalletBalances && (
                      <p className="mt-2 flex items-start gap-1.5 text-xs text-[#92400E]">
                        <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                        <span>
                          Platform account wallet balances are restricted and managed exclusively by
                          Admin. Use Paystack, PayPal, M-Pesa, Flutterwave, or Stripe.
                        </span>
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-4 text-xs text-[#48544F]">
                    <span>Direct checkout:</span>
                    <a
                      href={PAYMENT_LINKS.paypal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-2 whitespace-nowrap"
                    >
                      Pay with PayPal
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={PAYMENT_LINKS.paystack}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-2 whitespace-nowrap"
                    >
                      Pay with Paystack
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  </div>
                  {restrictAffiliateBalances && (
                    <p className="text-xs text-[#78350F] bg-[#FEF3C7]/45 border border-[#B45309]/25 rounded-md px-3 py-2 flex items-start gap-2">
                      <Lock className="w-3.5 h-3.5 text-[#B45309] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>
                        Affiliate commission balances cannot be used to pay for memberships. Use
                        direct wallet funds or a supported payment partner.
                      </span>
                    </p>
                  )}
                </div>
              )}

              {error && (
                <p className="text-sm font-medium text-[#B45309]" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                <span className="text-xs text-[#66736D]">
                  {mode === 'free'
                    ? 'Platform services stay locked until annual subscription is paid.'
                    : `Annual billing: ${formatTextPrices(tier.priceLabel)} via ${paymentPartner}.`}{' '}
                  By continuing you acknowledge our{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-2 cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                  .
                </span>
                <button
                  type="submit"
                  className="h-11 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {mode === 'free'
                    ? 'Create Restricted Account'
                    : `Continue · ${formatTextPrices(tier.priceLabel)}`}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
