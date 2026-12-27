import { useMemo, useState } from 'react';
import { BookOpen, CheckCircle2, ExternalLink, RotateCcw, XCircle } from 'lucide-react';
import type { InstructorSubmission } from '../../data/academyData';

interface AcademyAdminPanelProps {
  submissions: InstructorSubmission[];
  liveCourseCount: number;
  onModerate: (
    id: string,
    status: InstructorSubmission['status'],
    note: string
  ) => void;
}

const STATUS_META: Record<
  InstructorSubmission['status'],
  { label: string; colorClass: string }
> = {
  pending: { label: 'Pending Review', colorClass: 'text-[#B45309]' },
  needs_edits: { label: 'Returned for Edits', colorClass: 'text-[#1D4ED8]' },
  approved: { label: 'Published Live', colorClass: 'text-[#0D5C3E]' },
  rejected: { label: 'Rejected', colorClass: 'text-[#B91C1C]' },
};

export function AcademyAdminPanel({
  submissions,
  liveCourseCount,
  onModerate,
}: AcademyAdminPanelProps) {
  const [filter, setFilter] = useState<'all' | InstructorSubmission['status']>('all');
  const [selectedId, setSelectedId] = useState<string>(submissions[0]?.id ?? '');
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [feedback, setFeedback] = useState('');

  const filtered = useMemo(
    () =>
      submissions.filter((sub) => (filter === 'all' ? true : sub.status === filter)),
    [submissions, filter]
  );

  const selected =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? null;

  const pendingCount = submissions.filter((s) => s.status === 'pending').length;
  const approvedCount = submissions.filter((s) => s.status === 'approved').length;

  const handleAction = (status: InstructorSubmission['status']) => {
    if (!selected) return;
    const trimmed = note.trim();
    if ((status === 'needs_edits' || status === 'rejected') && trimmed.length < 6) {
      setError('Please include a brief reviewer note explaining what needs edits or why it is rejected.');
      return;
    }

    const defaultNote =
      status === 'approved'
        ? 'Approved and published to the live Digital Academy catalog.'
        : trimmed;

    onModerate(selected.id, status, trimmed || defaultNote);
    setNote('');
    setError('');
    setFeedback(
      status === 'approved'
        ? `"${selected.courseTitle}" is now live in the Digital Academy.`
        : status === 'needs_edits'
          ? `Returned "${selected.courseTitle}" for instructor edits.`
          : `Marked "${selected.courseTitle}" as rejected.`
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DDE3E0] pb-5">
        <div>
          <p className="text-xs font-medium text-[#0D5C3E]">Digital Academy Moderation</p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111916]">
            Instructor Course Submissions
          </h1>
          <p className="mt-1.5 text-sm text-[#48544F] max-w-2xl">
            Review course syllabi, instructor credentials, and pricing before publishing to the
            live Digital Academy catalog.
          </p>
        </div>
        <div className="grid grid-cols-3 gap-4 text-left sm:text-right shrink-0">
          <div>
            <p className="text-[11px] text-[#66736D]">Live Courses</p>
            <p className="font-mono text-lg font-medium text-[#0D5C3E] tabular-nums">
              {liveCourseCount}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#66736D]">Pending</p>
            <p className="font-mono text-lg font-medium text-[#B45309] tabular-nums">
              {pendingCount}
            </p>
          </div>
          <div>
            <p className="text-[11px] text-[#66736D]">Approved</p>
            <p className="font-mono text-lg font-medium text-[#111916] tabular-nums">
              {approvedCount}
            </p>
          </div>
        </div>
      </div>

      {/* Filter tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-[#DDE3E0] pb-3">
        {(
          [
            { id: 'all', label: 'All Submissions' },
            { id: 'pending', label: 'Pending Review' },
            { id: 'needs_edits', label: 'Returned for Edits' },
            { id: 'approved', label: 'Published Live' },
            { id: 'rejected', label: 'Rejected' },
          ] as const
        ).map((tab) => {
          const active = filter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                setError('');
                setFeedback('');
              }}
              className={`h-8 px-3 rounded-md text-xs font-medium transition-colors cursor-pointer ${
                active
                  ? 'bg-[#0D5C3E] text-white'
                  : 'border border-[#DDE3E0] bg-white text-[#48544F] hover:text-[#111916]'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {feedback && (
        <div
          role="status"
          className="rounded-md border border-[#0D5C3E]/30 bg-[#E6F0EC] px-4 py-3 text-xs font-medium text-[#09452E] flex items-center justify-between gap-3"
        >
          <span>{feedback}</span>
          <button
            type="button"
            onClick={() => setFeedback('')}
            className="underline cursor-pointer shrink-0"
          >
            Dismiss
          </button>
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-lg border border-[#DDE3E0] bg-white p-8 text-center">
          <BookOpen className="w-6 h-6 text-[#66736D] mx-auto mb-2" aria-hidden="true" />
          <p className="text-sm font-medium text-[#111916]">No course submissions in this view</p>
          <p className="mt-1 text-xs text-[#66736D]">
            New courses submitted by instructors will appear here automatically.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Submission queue */}
          <div className="lg:col-span-5 divide-y divide-[#DDE3E0] border border-[#DDE3E0] rounded-lg bg-white overflow-hidden">
            {filtered.map((sub) => {
              const active = selected?.id === sub.id;
              const meta = STATUS_META[sub.status];
              return (
                <button
                  key={sub.id}
                  type="button"
                  onClick={() => {
                    setSelectedId(sub.id);
                    setNote(sub.reviewerNote ?? '');
                    setError('');
                    setFeedback('');
                  }}
                  className={`w-full text-left p-4 transition-colors cursor-pointer ${
                    active ? 'bg-[#E6F0EC]/60' : 'bg-white hover:bg-[#F7F8F7]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <span className={`font-medium ${meta.colorClass}`}>{meta.label}</span>
                    <span className="font-mono text-[#66736D] tabular-nums">
                      {sub.accessType === 'free' ? 'Free' : `$${sub.price}`}
                    </span>
                  </div>
                  <p className="mt-1.5 font-display text-sm font-semibold text-[#111916] leading-snug">
                    {sub.courseTitle}
                  </p>
                  <p className="mt-1 text-xs text-[#48544F] truncate">{sub.category}</p>
                  <div className="mt-2 flex items-center justify-between gap-2 text-[11px] text-[#66736D]">
                    <span>{sub.instructorName}</span>
                    <span>{sub.submittedAt}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Detail & decision workspace */}
          {selected && (
            <div className="lg:col-span-7 rounded-lg border border-[#DDE3E0] bg-white p-6 space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#EFF2F0] pb-4">
                <div className="min-w-0">
                  <p className={`text-xs font-medium ${STATUS_META[selected.status].colorClass}`}>
                    {STATUS_META[selected.status].label}
                  </p>
                  <h2 className="mt-1 font-display text-xl font-semibold text-[#111916]">
                    {selected.courseTitle}
                  </h2>
                  <p className="mt-1 text-xs text-[#66736D]">
                    {selected.category} · {selected.level} ·{' '}
                    <span className="font-mono tabular-nums text-[#111916]">
                      {selected.accessType === 'free' ? 'Free course' : `$${selected.price} USD (Paystack)`}
                    </span>
                  </p>
                </div>
                <span className="text-xs text-[#66736D]">Submitted {selected.submittedAt}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="rounded-md bg-[#F7F8F7] border border-[#EFF2F0] p-3.5">
                  <p className="text-[11px] font-medium text-[#66736D]">Instructor</p>
                  <p className="mt-1 font-medium text-[#111916]">{selected.instructorName}</p>
                  <p className="text-xs text-[#48544F]">{selected.instructorTitle}</p>
                  <p className="mt-1 text-xs text-[#66736D]">{selected.instructorEmail}</p>
                </div>
                <div className="rounded-md bg-[#F7F8F7] border border-[#EFF2F0] p-3.5">
                  <p className="text-[11px] font-medium text-[#66736D]">Credentials &amp; Portfolio</p>
                  <p className="mt-1 text-xs text-[#48544F] leading-relaxed">
                    {selected.instructorBio}
                  </p>
                  {selected.portfolioUrl && (
                    <a
                      href={selected.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#0D5C3E] hover:underline"
                    >
                      View portfolio
                      <ExternalLink className="w-3 h-3" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              <div className="space-y-3 text-sm">
                <div>
                  <h3 className="text-xs font-medium text-[#66736D]">Course Summary</h3>
                  <p className="mt-1 text-[#111916] leading-relaxed">{selected.summary}</p>
                </div>
                <div>
                  <h3 className="text-xs font-medium text-[#66736D]">Learning Objectives</h3>
                  <p className="mt-1 text-[#48544F] leading-relaxed">{selected.objectivesText}</p>
                </div>
                <div>
                  <h3 className="text-xs font-medium text-[#66736D]">Syllabus Outline</h3>
                  <p className="mt-1 text-[#48544F] leading-relaxed">{selected.syllabusOutline}</p>
                </div>
              </div>

              {selected.reviewerNote && (
                <div className="rounded-md bg-[#F7F8F7] border border-[#DDE3E0] px-4 py-3">
                  <p className="text-[11px] font-medium text-[#66736D]">Latest Reviewer Note</p>
                  <p className="mt-1 text-xs text-[#111916] leading-relaxed">
                    {selected.reviewerNote}
                  </p>
                </div>
              )}

              <div className="pt-4 border-t border-[#EFF2F0] space-y-3">
                <label htmlFor="academy-review-note" className="block text-xs font-medium text-[#111916]">
                  Reviewer Note (required when returning for edits or rejecting)
                </label>
                <textarea
                  id="academy-review-note"
                  rows={3}
                  value={note}
                  onChange={(e) => {
                    setNote(e.target.value);
                    if (error) setError('');
                  }}
                  placeholder="Share approval confirmation, requested syllabus updates, or reason for rejection..."
                  className="w-full rounded-md border border-[#DDE3E0] bg-white px-3 py-2 text-sm text-[#111916] focus:outline-none focus:border-[#0D5C3E]"
                />
                {error && <p className="text-xs text-[#B91C1C]">{error}</p>}

                <div className="flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAction('approved')}
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md bg-[#0D5C3E] text-white text-xs font-medium hover:bg-[#09452E] transition-colors cursor-pointer"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                    Approve &amp; Publish Live
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('needs_edits')}
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#111916] hover:bg-[#F7F8F7] transition-colors cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                    Return for Edits
                  </button>
                  <button
                    type="button"
                    onClick={() => handleAction('rejected')}
                    className="inline-flex items-center gap-1.5 h-9 px-4 rounded-md border border-[#B91C1C]/30 bg-white text-xs font-medium text-[#B91C1C] hover:bg-[#FEF2F2] transition-colors cursor-pointer"
                  >
                    <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
                    Reject
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
