import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Bookmark, CheckCircle2, Lock, ShieldCheck, X } from 'lucide-react';
import { BOOKING_URL, CATEGORY_LABELS, type MarketplaceListing } from '../data/marketplaceData';
import { PAYMENT_LINKS } from '../data/membershipData';
import { useCurrency } from '../context/CurrencyContext';

export interface ListingSubmissionPayload {
  name: string;
  email: string;
  note: string;
  paymentMethod?: 'Paystack' | 'GIGWORK Wallet' | 'PayPal';
  paymentReference?: string;
}

interface DetailModalProps {
  listing: MarketplaceListing | null;
  isSaved: boolean;
  hasApplied: boolean;
  walletBalance: number;
  restrictAffiliateBalances: boolean;
  restrictWalletBalances?: boolean;
  defaultName?: string;
  defaultEmail?: string;
  onClose: () => void;
  onToggleSave: (id: string) => void;
  onSubmitAction: (listing: MarketplaceListing, payload: ListingSubmissionPayload) => void;
  onOpenPrivacy: () => void;
  onOpenDashboard: () => void;
}

export function DetailModal({
  listing,
  isSaved,
  hasApplied,
  walletBalance,
  restrictAffiliateBalances,
  restrictWalletBalances = true,
  defaultName = '',
  defaultEmail = '',
  onClose,
  onToggleSave,
  onSubmitAction,
  onOpenPrivacy,
  onOpenDashboard,
}: DetailModalProps) {
  const { formatPrice, formatTextPrices } = useCurrency();
  const [name, setName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [note, setNote] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'Paystack' | 'GIGWORK Wallet' | 'PayPal'>(
    'Paystack'
  );
  const [paymentReference, setPaymentReference] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setError('');
    setName(defaultName);
    setEmail(defaultEmail);
    setNote('');
    setPaymentMethod('Paystack');
    setPaymentReference('');
  }, [listing?.id, defaultName, defaultEmail]);

  useEffect(() => {
    if (!listing) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [listing, onClose]);

  if (!listing) return null;

  const isServiceBooking = listing.category === 'services';
  const parsedAmount = (() => {
    const match = listing.rateLabel.replace(/,/g, '').match(/\$(\d+(?:\.\d+)?)/);
    return match ? Number(match[1]) : 0;
  })();

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    if (trimmedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (isServiceBooking && paymentMethod === 'GIGWORK Wallet' && parsedAmount > walletBalance) {
      setError(
        `Insufficient GIGWORK Wallet balance (${formatPrice(walletBalance)}). Select Paystack or top up your wallet first.`
      );
      return;
    }
    if (isServiceBooking && paymentMethod !== 'GIGWORK Wallet' && paymentReference.trim().length < 4) {
      setError(`Enter your ${paymentMethod} payment reference or receipt email to confirm this booking.`);
      return;
    }
    setError('');
    onSubmitAction(listing, {
      name: trimmedName,
      email: trimmedEmail,
      note: note.trim(),
      ...(isServiceBooking
        ? {
            paymentMethod,
            paymentReference:
              paymentMethod === 'GIGWORK Wallet'
                ? `GW-WALLET-${Date.now().toString().slice(-6)}`
                : paymentReference.trim(),
          }
        : {}),
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1A16]/60 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="listing-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-white border border-[#DDE3E0] shadow-xl">
        <div className="sticky top-0 bg-white border-b border-[#DDE3E0] px-6 py-4 flex items-center justify-between gap-4">
          <div className="text-xs font-medium text-[#48544F] flex items-center gap-2 flex-wrap">
            <span className="text-[#0D5C3E]">{CATEGORY_LABELS[listing.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{listing.arrangement}</span>
            <span aria-hidden="true">·</span>
            <span>{listing.postedLabel}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => onToggleSave(listing.id)}
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-md border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                isSaved
                  ? 'border-[#0D5C3E] bg-[#E6F0EC] text-[#0D5C3E]'
                  : 'border-[#DDE3E0] bg-white text-[#48544F] hover:text-[#111916]'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>
            <button
              type="button"
              aria-label="Close opportunity details"
              onClick={onClose}
              className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDE3E0] text-[#48544F] hover:text-[#111916] hover:bg-[#F7F8F7] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h3
              id="listing-modal-title"
              className="font-display text-2xl font-semibold tracking-tight text-[#111916]"
            >
              {listing.title}
            </h3>
            <p className="mt-2 text-sm text-[#48544F] flex items-center gap-2 flex-wrap">
              <span className="font-medium text-[#111916] inline-flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
                {listing.organization}
              </span>
              <span aria-hidden="true">·</span>
              <span>{listing.location}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[#0D5C3E] tabular-nums">
                {formatTextPrices(listing.rateLabel)}
              </span>
            </p>
          </div>

          <p className="text-[15px] leading-relaxed text-[#48544F]">{listing.summary}</p>

          <div className="border-t border-[#EFF2F0] pt-5">
            <h4 className="text-sm font-semibold text-[#111916] mb-3">Scope &amp; Key Details</h4>
            <ul className="space-y-2.5">
              {listing.details.map((item) => (
                <li
                  key={item}
                  className="text-sm text-[#48544F] leading-relaxed flex items-start gap-2.5"
                >
                  <span
                    className="mt-2 w-1.5 h-1.5 rounded-full bg-[#0D5C3E] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t border-[#DDE3E0] pt-6">
            {hasApplied ? (
              <div className="rounded-md bg-[#E6F0EC] p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-[#0D5C3E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-[#111916]">
                      {isServiceBooking ? 'Service booking confirmed' : 'Application submitted'}
                    </p>
                    <p className="mt-1 text-sm text-[#48544F]">
                      {isServiceBooking
                        ? `Your booking for ${listing.title} is now tracked in your User Dashboard and a confirmation notification was sent.`
                        : `Your application for ${listing.title} is now live in your User Dashboard where you can track status updates and message the hiring team.`}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenDashboard();
                  }}
                  className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-[#0D5C3E] text-white text-xs font-medium hover:bg-[#09452E] cursor-pointer"
                >
                  Open My Dashboard
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <h4 className="text-sm font-semibold text-[#111916]">
                  {isServiceBooking
                    ? `Book service · ${formatTextPrices(listing.rateLabel)}`
                    : `Express interest · ${listing.ctaLabel}`}
                </h4>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="modal-name"
                      className="block text-xs font-medium text-[#111916] mb-1.5"
                    >
                      Full name
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Chidi Okonkwo"
                      className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:border-[#0D5C3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="modal-email"
                      className="block text-xs font-medium text-[#111916] mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="modal-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@domain.com"
                      className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:border-[#0D5C3E] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-note"
                    className="block text-xs font-medium text-[#111916] mb-1.5"
                  >
                    {isServiceBooking
                      ? 'Project brief & target delivery date'
                      : 'Short cover note or portfolio link (optional)'}
                  </label>
                  <textarea
                    id="modal-note"
                    rows={3}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder={
                      isServiceBooking
                        ? 'Outline the goals, assets you have ready, and your deadline.'
                        : 'Share your relevant experience, timeline, or question.'
                    }
                    className="w-full p-3.5 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:border-[#0D5C3E] focus:outline-none resize-none"
                  />
                </div>

                {isServiceBooking && (
                  <div className="rounded-md border border-[#DDE3E0] bg-[#F7F8F7] p-4 space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label
                        htmlFor="booking-payment-method"
                        className="text-xs font-semibold text-[#111916]"
                      >
                        Secure booking payment
                      </label>
                      <span className="font-mono text-xs text-[#0D5C3E] tabular-nums">
                        {parsedAmount > 0 ? formatPrice(parsedAmount) : formatTextPrices(listing.rateLabel)}
                      </span>
                    </div>

                    <select
                      id="booking-payment-method"
                      value={paymentMethod}
                      onChange={(e) =>
                        setPaymentMethod(
                          e.target.value as 'Paystack' | 'GIGWORK Wallet' | 'PayPal'
                        )
                      }
                      className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916]"
                    >
                      <option value="Paystack">Paystack (Cards, Bank Transfer, Mobile Money)</option>
                      <option value="PayPal">PayPal (Global Digital Wallet)</option>
                      {!restrictWalletBalances && (
                        <option value="GIGWORK Wallet">
                          GIGWORK Wallet (Balance: {formatPrice(walletBalance)})
                        </option>
                      )}
                    </select>
                    {restrictWalletBalances && (
                      <p className="flex items-start gap-2 text-xs text-[#92400E]">
                        <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                        <span>
                          Platform account wallet balances are restricted and managed exclusively by
                          Admin. Complete payment via Paystack or PayPal.
                        </span>
                      </p>
                    )}

                    {paymentMethod !== 'GIGWORK Wallet' && (
                      <div className="space-y-2.5">
                        <a
                          href={
                            paymentMethod === 'Paystack'
                              ? PAYMENT_LINKS.paystack
                              : PAYMENT_LINKS.paypal
                          }
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full h-10 rounded-md bg-[#111916] text-white text-xs sm:text-sm font-medium hover:bg-[#0D5C3E] transition-colors inline-flex items-center justify-center gap-2"
                        >
                          Pay via {paymentMethod}
                          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                        </a>
                        <input
                          type="text"
                          value={paymentReference}
                          onChange={(e) => setPaymentReference(e.target.value)}
                          placeholder={`Enter ${paymentMethod} receipt reference or email`}
                          className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916] focus:border-[#0D5C3E] focus:outline-none"
                        />
                      </div>
                    )}

                    {restrictAffiliateBalances && (
                      <p className="flex items-start gap-2 text-xs text-[#92400E]">
                        <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                        <span>
                          Affiliate commission balances cannot be used to pay for service bookings.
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

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-2 text-xs text-[#66736D] flex-wrap">
                    <span>For: {listing.audienceTag}</span>
                    <span aria-hidden="true">·</span>
                    <a
                      href={BOOKING_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-2 whitespace-nowrap"
                    >
                      Book live consultation
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                    <span aria-hidden="true">·</span>
                    <button
                      type="button"
                      onClick={onOpenPrivacy}
                      className="font-medium text-[#48544F] hover:text-[#111916] underline underline-offset-2 whitespace-nowrap cursor-pointer"
                    >
                      Policies
                    </button>
                  </div>
                  <button
                    type="submit"
                    className="h-11 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isServiceBooking ? 'Confirm Booking' : listing.ctaLabel}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
