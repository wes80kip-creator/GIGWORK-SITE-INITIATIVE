import { useState } from 'react';
import { ArrowUpRight, Calendar, Check, Copy } from 'lucide-react';
import { BOOKING_URL, CONSULTANCY_ENGAGEMENTS } from '../data/marketplaceData';

export function ConsultancySection() {
  const [selectedId, setSelectedId] = useState<string>(CONSULTANCY_ENGAGEMENTS[0].id);
  const [copied, setCopied] = useState(false);

  const selected =
    CONSULTANCY_ENGAGEMENTS.find((item) => item.id === selectedId) ?? CONSULTANCY_ENGAGEMENTS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(BOOKING_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="consultancy"
      className="py-20 sm:py-24 bg-[#F7F8F7] border-t border-[#DDE3E0] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left column: clear booking action */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <p className="text-sm font-medium text-[#0D5C3E]">Consultancy &amp; client bookings</p>
              <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] [text-wrap:balance]">
                Book a direct session for service engagement or advisory
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#48544F]">
                Use our live scheduling page to book a consultancy call with GIGWORK SITE — whether
                you are scoping a client project, hiring talent, refining your service offering, or
                exploring a partnership.
              </p>
            </div>

            <div className="rounded-lg border border-[#DDE3E0] bg-white p-5 space-y-3">
              <p className="text-xs font-medium text-[#0D5C3E]">Selected track · {selected.audience}</p>
              <p className="font-display text-lg font-semibold text-[#111916]">{selected.title}</p>
              <p className="text-sm leading-relaxed text-[#48544F]">{selected.prep}</p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                Book Consultation
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 h-12 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-[#0D5C3E]" aria-hidden="true" />
                    Link copied
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-[#48544F]" aria-hidden="true" />
                    Copy booking link
                  </>
                )}
              </button>
            </div>

            <p className="text-xs text-[#66736D] break-all">
              Opens our official booking calendar in a new tab at lite.fluideglobal.com.
            </p>
          </div>

          {/* Right column: selectable engagement tracks */}
          <div className="lg:col-span-7 border-t border-[#DDE3E0] divide-y divide-[#DDE3E0]">
            {CONSULTANCY_ENGAGEMENTS.map((item) => {
              const isSelected = item.id === selected.id;
              return (
                <div
                  key={item.id}
                  className={`py-6 flex flex-col sm:flex-row sm:items-start justify-between gap-4 transition-colors duration-150 ${
                    isSelected ? 'bg-white px-5 -mx-5 rounded-md' : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedId(item.id)}
                    className="flex-1 text-left space-y-1.5 max-w-xl cursor-pointer focus-visible:outline-offset-4"
                  >
                    <div className="flex items-center gap-2 text-xs text-[#66736D]">
                      <span className="font-mono tabular-nums">{item.index}.</span>
                      <span aria-hidden="true">·</span>
                      <span className={isSelected ? 'text-[#0D5C3E] font-medium' : ''}>
                        {item.audience}
                      </span>
                    </div>
                    <h3 className="font-display text-xl font-semibold text-[#111916]">
                      {item.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#48544F]">{item.summary}</p>
                  </button>

                  <a
                    href={BOOKING_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[#0D5C3E] hover:text-[#09452E] underline underline-offset-4 whitespace-nowrap shrink-0 sm:mt-1"
                  >
                    Schedule
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
