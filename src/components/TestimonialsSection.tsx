import { ShieldCheck } from 'lucide-react';
import { VERIFIED_TESTIMONIALS, type LegalTab } from '../data/platformPortalData';

interface TestimonialsSectionProps {
  businessEmail: string;
  onOpenLegal: (tab: LegalTab) => void;
}

export function TestimonialsSection({ businessEmail, onOpenLegal }: TestimonialsSectionProps) {
  return (
    <section
      id="trust"
      className="py-20 sm:py-24 bg-white border-t border-[#DDE3E0] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DDE3E0]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0D5C3E]">Trust &amp; credibility</p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] [text-wrap:balance]">
              Verified professionals, real outcomes, transparent policies
            </h2>
            <p className="mt-3 text-base text-[#48544F] leading-relaxed">
              Every hiring partner, service provider, and institutional cohort operates under clear
              verification checks, written terms, and direct support at{' '}
              <a
                href={`mailto:${businessEmail}`}
                className="font-medium text-[#0D5C3E] hover:underline"
              >
                {businessEmail}
              </a>
              .
            </p>
          </div>

          <div className="flex items-center gap-4 text-xs font-medium text-[#48544F] shrink-0 flex-wrap">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-[#0D5C3E] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Privacy Policy
            </button>
            <span aria-hidden="true" className="text-[#DDE3E0]">
              /
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-[#0D5C3E] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Terms &amp; Conditions
            </button>
            <span aria-hidden="true" className="text-[#DDE3E0]">
              /
            </span>
            <button
              type="button"
              onClick={() => onOpenLegal('refund')}
              className="hover:text-[#0D5C3E] underline underline-offset-4 cursor-pointer whitespace-nowrap"
            >
              Refund Policy
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {VERIFIED_TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between gap-6 p-6 rounded-lg border border-[#DDE3E0] bg-[#F7F8F7]"
            >
              <div className="space-y-4">
                <p className="text-xs font-medium text-[#0D5C3E] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 shrink-0" aria-hidden="true" />
                  <span>{item.outcome}</span>
                </p>
                <blockquote className="text-sm sm:text-[15px] leading-relaxed text-[#111916]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <figcaption className="pt-4 border-t border-[#DDE3E0]">
                <p className="font-display text-sm font-semibold text-[#111916]">{item.name}</p>
                <p className="text-xs text-[#48544F] mt-0.5">
                  {item.role} · {item.organization}
                </p>
                <p className="text-xs text-[#66736D] mt-0.5">{item.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
