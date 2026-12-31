import { useEffect, useState } from 'react';
import { Printer, X } from 'lucide-react';
import { PRIVACY_POLICY_META, PRIVACY_POLICY_SECTIONS } from '../data/privacyPolicyData';
import {
  REFUND_POLICY_SECTIONS,
  TERMS_SECTIONS,
  type LegalTab,
} from '../data/platformPortalData';

interface PrivacyPolicyModalProps {
  open: boolean;
  initialTab?: LegalTab;
  contactEmail?: string;
  onClose: () => void;
}

const TAB_LABELS: Array<{ id: LegalTab; label: string; title: string; scope: string }> = [
  {
    id: 'privacy',
    label: 'Privacy Policy',
    title: 'GIGWORK SITE Privacy Policy',
    scope: PRIVACY_POLICY_META.scope,
  },
  {
    id: 'terms',
    label: 'Terms & Conditions',
    title: 'GIGWORK SITE Terms & Conditions',
    scope:
      'These terms govern account registration, annual memberships, monthly project posting quotas, professional service bookings, Digital Academy enrollments, and affiliate partnerships.',
  },
  {
    id: 'refund',
    label: 'Refund Policy',
    title: 'GIGWORK SITE Refund Policy',
    scope:
      'Clear guidelines covering duplicate payments, annual membership refunds, service booking disputes, and Digital Academy enrollment cancellations.',
  },
];

export function PrivacyPolicyModal({
  open,
  initialTab = 'privacy',
  contactEmail = PRIVACY_POLICY_META.contactEmail,
  onClose,
}: PrivacyPolicyModalProps) {
  const [activeTab, setActiveTab] = useState<LegalTab>(initialTab);

  useEffect(() => {
    if (open) setActiveTab(initialTab);
  }, [open, initialTab]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const activeMeta = TAB_LABELS.find((t) => t.id === activeTab) ?? TAB_LABELS[0];
  const sections =
    activeTab === 'privacy'
      ? PRIVACY_POLICY_SECTIONS
      : activeTab === 'terms'
        ? TERMS_SECTIONS
        : REFUND_POLICY_SECTIONS;

  const jumpTo = (id: string) => {
    const el = document.getElementById(`legal-${activeTab}-${id}`);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#0F1A16]/70 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[90vh] flex flex-col rounded-lg bg-white border border-[#DDE3E0] shadow-xl overflow-hidden">
        {/* Sticky modal header */}
        <div className="bg-white border-b border-[#DDE3E0] px-6 pt-4 pb-0 shrink-0 space-y-3">
          <div className="flex items-center justify-between gap-4">
            <div className="min-w-0">
              <h2
                id="legal-modal-title"
                className="font-display text-lg sm:text-xl font-semibold text-[#111916] truncate"
              >
                {activeMeta.title}
              </h2>
              <p className="text-xs text-[#66736D] mt-0.5">
                Effective {PRIVACY_POLICY_META.effectiveDate} · Last updated{' '}
                {PRIVACY_POLICY_META.lastUpdated}
              </p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => window.print()}
                className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#48544F] hover:text-[#111916] hover:bg-[#F7F8F7] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Printer className="w-3.5 h-3.5" aria-hidden="true" />
                Print
              </button>
              <button
                type="button"
                aria-label="Close legal policy modal"
                onClick={onClose}
                className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDE3E0] text-[#48544F] hover:text-[#111916] hover:bg-[#F7F8F7] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div role="tablist" aria-label="Legal documents" className="flex items-center gap-1 overflow-x-auto">
            {TAB_LABELS.map((tab) => {
              const selected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-medium border-b-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'border-[#0D5C3E] text-[#0D5C3E]'
                      : 'border-transparent text-[#48544F] hover:text-[#111916]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Body with desktop quick-jump sidebar */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-12">
          <aside className="hidden lg:block lg:col-span-4 border-r border-[#DDE3E0] bg-[#F7F8F7] p-6">
            <div className="sticky top-0 space-y-4">
              <p className="text-xs font-semibold text-[#111916]">Contents</p>
              <nav aria-label="Policy sections" className="space-y-1">
                {sections.map((section) => (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => jumpTo(section.id)}
                    className="w-full text-left py-1.5 px-2.5 rounded-md text-xs text-[#48544F] hover:text-[#111916] hover:bg-white transition-colors flex items-baseline gap-2 cursor-pointer"
                  >
                    <span className="font-mono text-[#66736D] tabular-nums shrink-0">
                      {section.index}.
                    </span>
                    <span className="leading-snug">{section.title}</span>
                  </button>
                ))}
              </nav>

              <div className="pt-4 border-t border-[#DDE3E0] text-xs text-[#66736D] space-y-1">
                <p className="font-medium text-[#111916]">Compliance &amp; support</p>
                <a
                  href={`mailto:${contactEmail}`}
                  className="text-[#0D5C3E] hover:underline break-all"
                >
                  {contactEmail}
                </a>
              </div>
            </div>
          </aside>

          <div className="lg:col-span-8 p-6 sm:p-8 space-y-8">
            <div className="rounded-md bg-[#F7F8F7] border border-[#DDE3E0] p-4 sm:p-5">
              <p className="text-sm text-[#48544F] leading-relaxed">{activeMeta.scope}</p>
            </div>

            <div className="divide-y divide-[#EFF2F0]">
              {sections.map((section) => (
                <section
                  key={section.id}
                  id={`legal-${activeTab}-${section.id}`}
                  className="py-7 first:pt-2 scroll-mt-6 space-y-3"
                >
                  <div className="flex items-baseline gap-2">
                    <span className="font-mono text-xs text-[#0D5C3E] tabular-nums">
                      {section.index}.
                    </span>
                    <h3 className="font-display text-xl font-semibold text-[#111916]">
                      {section.title}
                    </h3>
                  </div>

                  <p className="text-sm font-medium text-[#111916] leading-relaxed">
                    {section.summary}
                  </p>

                  {section.paragraphs.map((p) => (
                    <p key={p} className="text-sm text-[#48544F] leading-relaxed max-w-[68ch]">
                      {p}
                    </p>
                  ))}

                  {section.bullets && (
                    <ul className="space-y-2 text-sm text-[#48544F] list-disc pl-5 max-w-[68ch]">
                      {section.bullets.map((bullet) => (
                        <li key={bullet} className="leading-relaxed">
                          {bullet}
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
