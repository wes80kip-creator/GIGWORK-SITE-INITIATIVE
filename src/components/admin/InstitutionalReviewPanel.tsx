import { useMemo, useState } from 'react';
import { CheckCircle2, FileText, RotateCcw, Search, XCircle } from 'lucide-react';
import type { InstitutionalApplication } from '../../data/adminData';

type StatusFilter = 'all' | InstitutionalApplication['status'];

const STATUS_LABELS: Record<InstitutionalApplication['status'], string> = {
  pending: 'Pending Review',
  needs_info: 'Info Requested',
  approved: 'Approved',
  rejected: 'Rejected',
};

const STATUS_COLORS: Record<InstitutionalApplication['status'], string> = {
  pending: 'text-[#B45309]',
  needs_info: 'text-[#1D4ED8]',
  approved: 'text-[#0D5C3E]',
  rejected: 'text-[#B91C1C]',
};

interface InstitutionalReviewPanelProps {
  applications: InstitutionalApplication[];
  onDecision: (
    appId: string,
    status: InstitutionalApplication['status'],
    note: string
  ) => void;
}

export function InstitutionalReviewPanel({
  applications,
  onDecision,
}: InstitutionalReviewPanelProps) {
  const [filter, setFilter] = useState<StatusFilter>('all');
  const [query, setQuery] = useState('');
  const [selectedId, setSelectedId] = useState<string>(applications[0]?.id ?? '');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [lastActionMsg, setLastActionMsg] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return applications.filter((app) => {
      if (filter !== 'all' && app.status !== filter) return false;
      if (!q) return true;
      return (
        app.institutionName.toLowerCase().includes(q) ||
        app.representativeName.toLowerCase().includes(q) ||
        app.country.toLowerCase().includes(q) ||
        app.tierName.toLowerCase().includes(q)
      );
    });
  }, [applications, filter, query]);

  const selected =
    applications.find((a) => a.id === selectedId) ?? filtered[0] ?? null;

  const counts = useMemo(
    () => ({
      all: applications.length,
      pending: applications.filter((a) => a.status === 'pending').length,
      needs_info: applications.filter((a) => a.status === 'needs_info').length,
      approved: applications.filter((a) => a.status === 'approved').length,
      rejected: applications.filter((a) => a.status === 'rejected').length,
    }),
    [applications]
  );

  const handleAction = (status: InstitutionalApplication['status']) => {
    if (!selected) return;
    const trimmed = note.trim();
    if ((status === 'needs_info' || status === 'rejected') && trimmed.length < 8) {
      setError(
        status === 'needs_info'
          ? 'Specify what additional information the institution must provide.'
          : 'Enter a clear reason before rejecting this application.'
      );
      return;
    }

    onDecision(
      selected.id,
      status,
      trimmed || 'Verified supporting documents and approved for institutional onboarding.'
    );
    setError('');
    setNote('');
    setLastActionMsg(
      status === 'approved'
        ? `${selected.institutionName} approved.`
        : status === 'needs_info'
          ? `Returned ${selected.institutionName} for additional information.`
          : `${selected.institutionName} marked rejected.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h2 className="font-display text-2xl font-semibold text-[#111916]">
            Institutional Partnership Approval Workflow
          </h2>
          <p className="text-sm text-[#48544F] mt-1">
            Review university, hub, and enterprise partnership applications. Approve, reject, or
            return submissions for additional documentation with a logged audit trail.
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Filter institutional applications"
          className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg overflow-x-auto"
        >
          {(
            [
              ['all', `All (${counts.all})`],
              ['pending', `Pending (${counts.pending})`],
              ['needs_info', `Info Requested (${counts.needs_info})`],
              ['approved', `Approved (${counts.approved})`],
              ['rejected', `Rejected (${counts.rejected})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === key
                  ? 'bg-white text-[#111916] shadow-xs'
                  : 'text-[#48544F] hover:text-[#111916]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <div className="relative w-full lg:w-64">
          <Search
            className="w-4 h-4 text-[#66736D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search institution or contact"
            className="w-full h-9 pl-9 pr-3 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916] focus:border-[#0D5C3E] focus:outline-none"
          />
        </div>
      </div>

      {lastActionMsg && (
        <div
          role="status"
          className="rounded-md bg-[#E6F0EC] px-4 py-3 text-sm font-medium text-[#111916]"
        >
          {lastActionMsg}
        </div>
      )}

      {/* Split Master-Detail Review Layout */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Application List */}
        <div className="xl:col-span-5 border border-[#DDE3E0] rounded-lg bg-white divide-y divide-[#DDE3E0] overflow-hidden">
          {filtered.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#66736D]">
              No institutional applications match your current filter.
            </div>
          ) : (
            filtered.map((app) => {
              const isSelected = selected?.id === app.id;
              return (
                <button
                  key={app.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(app.id);
                    setError('');
                    setLastActionMsg('');
                  }}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    isSelected ? 'bg-[#F4F9F7]' : 'bg-white hover:bg-[#F7F8F7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#66736D]">
                      {app.type} · {app.country}
                    </span>
                    <span className={`font-medium whitespace-nowrap ${STATUS_COLORS[app.status]}`}>
                      {STATUS_LABELS[app.status]}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-base font-semibold text-[#111916]">
                    {app.institutionName}
                  </p>
                  <p className="mt-1 text-xs text-[#48544F]">
                    {app.representativeName} · {app.annualFee} · Submitted {app.submittedAt}
                  </p>
                </button>
              );
            })
          )}
        </div>

        {/* Detail Review & Approval Console */}
        <div className="xl:col-span-7 border border-[#DDE3E0] rounded-lg bg-white p-6 space-y-6">
          {!selected ? (
            <p className="text-sm text-[#66736D]">Select an application to inspect details.</p>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b border-[#DDE3E0]">
                <div>
                  <p className="text-xs text-[#66736D]">
                    {selected.type} · {selected.country}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-semibold text-[#111916]">
                    {selected.institutionName}
                  </h3>
                  <p className="mt-1 text-sm text-[#48544F]">
                    {selected.tierName} ·{' '}
                    <span className="font-mono text-[#111916] tabular-nums">
                      {selected.annualFee}
                    </span>
                  </p>
                </div>
                <span
                  className={`text-xs font-semibold whitespace-nowrap ${STATUS_COLORS[selected.status]}`}
                >
                  Status: {STATUS_LABELS[selected.status]}
                </span>
              </div>

              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-sm">
                <div>
                  <dt className="text-xs text-[#66736D]">Representative</dt>
                  <dd className="mt-0.5 font-medium text-[#111916]">
                    {selected.representativeName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#66736D]">Email</dt>
                  <dd className="mt-0.5 font-medium text-[#111916] break-all">{selected.email}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#66736D]">Estimated cohort</dt>
                  <dd className="mt-0.5 font-medium text-[#111916]">{selected.cohortSize}</dd>
                </div>
              </dl>

              <div>
                <h4 className="text-xs font-semibold text-[#111916] mb-1.5">
                  Program objectives
                </h4>
                <p className="text-sm text-[#48544F] leading-relaxed">{selected.objectives}</p>
              </div>

              <div>
                <h4 className="text-xs font-semibold text-[#111916] mb-2">
                  Submitted documents ({selected.documents.length})
                </h4>
                <ul className="divide-y divide-[#EFF2F0] border border-[#DDE3E0] rounded-md">
                  {selected.documents.map((doc) => (
                    <li
                      key={doc}
                      className="px-3.5 py-2.5 text-xs text-[#111916] flex items-center gap-2"
                    >
                      <FileText className="w-3.5 h-3.5 text-[#0D5C3E] shrink-0" aria-hidden="true" />
                      <span className="truncate">{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Decision Controls */}
              <div className="pt-5 border-t border-[#DDE3E0] space-y-4">
                <div>
                  <label
                    htmlFor="inst-review-note"
                    className="block text-xs font-semibold text-[#111916] mb-1.5"
                  >
                    Reviewer note (required to return or reject)
                  </label>
                  <textarea
                    id="inst-review-note"
                    rows={3}
                    value={note}
                    onChange={(e) => {
                      setNote(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Record approval notes, missing documentation requested, or rejection rationale..."
                    className="w-full p-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm text-[#111916] focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
                  />
                  {error && (
                    <p className="mt-1.5 text-xs font-medium text-[#B91C1C]" role="alert">
                      {error}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleAction('approved')}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                    Approve Application
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAction('needs_info')}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-[#1D4ED8] bg-white text-[#1D4ED8] text-sm font-medium hover:bg-[#EFF6FF] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" aria-hidden="true" />
                    Return for More Info
                  </button>

                  <button
                    type="button"
                    onClick={() => handleAction('rejected')}
                    className="inline-flex items-center gap-1.5 h-10 px-4 rounded-md border border-[#B91C1C] bg-white text-[#B91C1C] text-sm font-medium hover:bg-[#FEF2F2] transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <XCircle className="w-4 h-4" aria-hidden="true" />
                    Reject
                  </button>
                </div>
              </div>

              {/* Timestamped Audit Trail */}
              <div className="pt-5 border-t border-[#DDE3E0] space-y-3">
                <h4 className="text-xs font-semibold text-[#111916]">Review Audit Trail</h4>
                <div className="divide-y divide-[#EFF2F0]">
                  {selected.history.map((entry) => (
                    <div key={entry.id} className="py-3 first:pt-0 text-xs space-y-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="font-semibold text-[#111916]">{entry.action}</span>
                        <span className="font-mono text-[#66736D] tabular-nums">
                          {entry.timestamp}
                        </span>
                      </div>
                      <p className="text-[#48544F] leading-relaxed">{entry.note}</p>
                      <p className="text-[#66736D]">By {entry.actor}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
