import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { BOOKING_URL, ROLE_OPTIONS } from '../data/marketplaceData';

export interface PartnerSubmission {
  id: string;
  fullName: string;
  email: string;
  role: string;
  locationOrOrg: string;
  goal: string;
  submittedAt: string;
}

interface OnboardingSectionProps {
  selectedRole: string;
  onRoleChange: (role: string) => void;
  latestSubmission: PartnerSubmission | null;
  onSubmit: (submission: PartnerSubmission) => void;
  onOpenPrivacy: () => void;
}

export function OnboardingSection({
  selectedRole,
  onRoleChange,
  latestSubmission,
  onSubmit,
  onOpenPrivacy,
}: OnboardingSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [locationOrOrg, setLocationOrOrg] = useState('');
  const [goal, setGoal] = useState('');
  const [errors, setErrors] = useState<{ fullName?: string; email?: string; role?: string }>({});
  const [showFormAgain, setShowFormAgain] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { fullName?: string; email?: string; role?: string } = {};

    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!selectedRole) {
      nextErrors.role = 'Please choose how you plan to use GIGWORK SITE.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    onSubmit({
      id: `sub-${Date.now()}`,
      fullName: fullName.trim(),
      email: email.trim(),
      role: selectedRole,
      locationOrOrg: locationOrOrg.trim() || 'Not specified',
      goal: goal.trim(),
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });

    setFullName('');
    setEmail('');
    setLocationOrOrg('');
    setGoal('');
    setShowFormAgain(false);
  };

  const showingConfirmation = Boolean(latestSubmission) && !showFormAgain;

  return (
    <section
      id="partner"
      className="py-20 sm:py-24 bg-[#F7F8F7] border-t border-[#DDE3E0] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: clear conversion narrative */}
          <div className="lg:col-span-5 space-y-5">
            <p className="text-sm font-medium text-[#0D5C3E]">Join or partner with us</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] [text-wrap:balance]">
              Be part of the marketplace built for real economic opportunity
            </h2>
            <p className="text-base text-[#48544F] leading-relaxed">
              Whether you are looking for your next contract, listing professional services, hiring
              dependable talent, learning practical digital skills, or exploring an institutional
              partnership, register your interest below.
            </p>

            <div className="pt-4 border-t border-[#DDE3E0] space-y-3 text-sm text-[#48544F]">
              <p>
                <span className="font-semibold text-[#111916]">Regional focus:</span> Built for
                Africa&apos;s growing digital economy and open to global collaboration.
              </p>
              <p>
                <span className="font-semibold text-[#111916]">Institutional inquiries:</span>{' '}
                Universities, colleges, and training hubs can request cohort onboarding and talent
                pipeline integration.
              </p>
              <p>
                <span className="font-semibold text-[#111916]">Direct booking:</span>{' '}
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-2"
                >
                  Schedule a client or consultancy call
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </p>
            </div>
          </div>

          {/* Right column: validated form or confirmation state */}
          <div className="lg:col-span-7">
            <div className="rounded-lg border border-[#DDE3E0] bg-white p-6 sm:p-8">
              {showingConfirmation && latestSubmission ? (
                <div className="space-y-5">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#0D5C3E] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-[#111916]">
                        Registration received
                      </h3>
                      <p className="mt-1.5 text-sm text-[#48544F] leading-relaxed">
                        Thank you, <span className="font-medium">{latestSubmission.fullName}</span>.
                        Your registration as a{' '}
                        <span className="font-medium">{latestSubmission.role}</span> was recorded
                        on {latestSubmission.submittedAt}.
                      </p>
                    </div>
                  </div>

                  <dl className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#EFF2F0] text-sm">
                    <div>
                      <dt className="text-xs text-[#66736D]">Email</dt>
                      <dd className="mt-0.5 font-medium text-[#111916]">
                        {latestSubmission.email}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#66736D]">Country or organisation</dt>
                      <dd className="mt-0.5 font-medium text-[#111916]">
                        {latestSubmission.locationOrOrg}
                      </dd>
                    </div>
                  </dl>

                  <div className="pt-2">
                    <button
                      type="button"
                      onClick={() => setShowFormAgain(true)}
                      className="h-10 px-5 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] transition-colors cursor-pointer"
                    >
                      Submit another inquiry
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                  <div>
                    <label
                      htmlFor="role-select"
                      className="block text-sm font-medium text-[#111916] mb-1.5"
                    >
                      I am joining as
                    </label>
                    <select
                      id="role-select"
                      value={selectedRole}
                      onChange={(e) => {
                        onRoleChange(e.target.value);
                        setErrors((prev) => ({ ...prev, role: undefined }));
                      }}
                      className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                    >
                      {ROLE_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                    {errors.role && (
                      <p className="mt-1.5 text-xs font-medium text-[#B45309]" role="alert">
                        {errors.role}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="join-name"
                        className="block text-sm font-medium text-[#111916] mb-1.5"
                      >
                        Full name
                      </label>
                      <input
                        id="join-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => {
                          setFullName(e.target.value);
                          setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Grace Wanjiku"
                        className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-[#B45309]" role="alert">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="join-email"
                        className="block text-sm font-medium text-[#111916] mb-1.5"
                      >
                        Email address
                      </label>
                      <input
                        id="join-email"
                        type="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="grace@example.com"
                        className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs font-medium text-[#B45309]" role="alert">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="join-org"
                      className="block text-sm font-medium text-[#111916] mb-1.5"
                    >
                      Country, company, or institution (optional)
                    </label>
                    <input
                      id="join-org"
                      type="text"
                      value={locationOrOrg}
                      onChange={(e) => setLocationOrOrg(e.target.value)}
                      placeholder="e.g. Nairobi, Kenya · Strathmore Innovation Hub"
                      className="w-full h-11 px-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="join-goal"
                      className="block text-sm font-medium text-[#111916] mb-1.5"
                    >
                      What opportunity are you looking for? (optional)
                    </label>
                    <textarea
                      id="join-goal"
                      rows={3}
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      placeholder="Tell us about the skills you offer, the roles you are hiring for, or the partnership you have in mind."
                      className="w-full p-3.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] placeholder:text-[#66736D]/70 focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2">
                    <p className="text-xs text-[#66736D]">
                      By registering, you acknowledge the GIGWORK SITE{' '}
                      <button
                        type="button"
                        onClick={onOpenPrivacy}
                        className="font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-2 cursor-pointer"
                      >
                        Privacy Policy
                      </button>
                      .
                    </p>
                    <button
                      type="submit"
                      className="h-11 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Register Interest
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
