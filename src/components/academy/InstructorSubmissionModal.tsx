import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import {
  ACADEMY_CATEGORIES,
  type AcademyCategory,
  type InstructorSubmission,
} from '../../data/academyData';

interface InstructorSubmissionModalProps {
  open: boolean;
  onClose: () => void;
  onSubmitCourse: (submission: InstructorSubmission) => void;
}

export function InstructorSubmissionModal({
  open,
  onClose,
  onSubmitCourse,
}: InstructorSubmissionModalProps) {
  const [instructorName, setInstructorName] = useState('');
  const [instructorEmail, setInstructorEmail] = useState('');
  const [instructorTitle, setInstructorTitle] = useState('');
  const [instructorBio, setInstructorBio] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [courseTitle, setCourseTitle] = useState('');
  const [category, setCategory] = useState<AcademyCategory>(ACADEMY_CATEGORIES[0]);
  const [accessType, setAccessType] = useState<'free' | 'paid'>('paid');
  const [price, setPrice] = useState('12');
  const [level, setLevel] = useState<'Beginner' | 'Intermediate' | 'All Levels'>('Intermediate');
  const [summary, setSummary] = useState('');
  const [objectivesText, setObjectivesText] = useState('');
  const [syllabusOutline, setSyllabusOutline] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError('');
    setSubmitted(false);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (instructorName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(instructorEmail.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (courseTitle.trim().length < 5 || summary.trim().length < 20) {
      setError('Please provide a clear course title and summary (at least 20 characters).');
      return;
    }

    const numericPrice = accessType === 'free' ? 0 : Math.max(1, Number(price) || 10);

    onSubmitCourse({
      id: `sub-acad-${Date.now()}`,
      instructorName: instructorName.trim(),
      instructorEmail: instructorEmail.trim(),
      instructorTitle: instructorTitle.trim() || 'Digital Academy Instructor',
      instructorBio: instructorBio.trim() || 'Qualified subject-matter specialist.',
      portfolioUrl: portfolioUrl.trim() || 'https://gigworksite.com',
      courseTitle: courseTitle.trim(),
      category,
      accessType,
      price: numericPrice,
      level,
      summary: summary.trim(),
      objectivesText: objectivesText.trim() || 'Apply practical skills in real workplace scenarios.',
      syllabusOutline: syllabusOutline.trim() || 'Module 1: Core Foundations · Module 2: Practice',
      status: 'pending',
      submittedAt: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      reviewerNote: '',
    });

    setError('');
    setSubmitted(true);
    setInstructorName('');
    setInstructorEmail('');
    setInstructorTitle('');
    setInstructorBio('');
    setPortfolioUrl('');
    setCourseTitle('');
    setSummary('');
    setObjectivesText('');
    setSyllabusOutline('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1A16]/70 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructor-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-lg bg-white border border-[#DDE3E0] shadow-xl">
        <div className="sticky top-0 bg-white border-b border-[#DDE3E0] px-6 py-4 flex items-center justify-between gap-4 z-10">
          <div>
            <h3
              id="instructor-modal-title"
              className="font-display text-lg font-semibold text-[#111916]"
            >
              Instructor Registration &amp; Course Submission
            </h3>
            <p className="text-xs text-[#66736D] mt-0.5">
              Submitted courses are routed to the Administrator Control Centre for review.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close instructor form"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDE3E0] text-[#48544F] hover:text-[#111916] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          {submitted ? (
            <div className="space-y-5">
              <div className="rounded-md bg-[#E6F0EC] p-5 flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-[#0D5C3E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#111916]">
                    Course submitted for administrator review
                  </p>
                  <p className="mt-1 text-sm text-[#48544F] leading-relaxed">
                    Your instructor profile and course proposal now appear inside the{' '}
                    <span className="font-medium">Admin Centre &rarr; Academy Courses</span> queue.
                    Once approved, the course publishes automatically to the Digital Academy.
                  </p>
                </div>
              </div>
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#111916] mb-1.5">
                    Instructor full name
                  </label>
                  <input
                    type="text"
                    value={instructorName}
                    onChange={(e) => setInstructorName(e.target.value)}
                    placeholder="e.g. Lydia Ochieng"
                    className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#111916] mb-1.5">
                    Email address
                  </label>
                  <input
                    type="email"
                    value={instructorEmail}
                    onChange={(e) => setInstructorEmail(e.target.value)}
                    placeholder="instructor@domain.com"
                    className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#111916] mb-1.5">
                    Role or credential
                  </label>
                  <input
                    type="text"
                    value={instructorTitle}
                    onChange={(e) => setInstructorTitle(e.target.value)}
                    placeholder="e.g. Senior Product Lead"
                    className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#111916] mb-1.5">
                    Portfolio or LinkedIn URL
                  </label>
                  <input
                    type="url"
                    value={portfolioUrl}
                    onChange={(e) => setPortfolioUrl(e.target.value)}
                    placeholder="https://..."
                    className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#111916] mb-1.5">
                  Short instructor bio
                </label>
                <textarea
                  rows={2}
                  value={instructorBio}
                  onChange={(e) => setInstructorBio(e.target.value)}
                  placeholder="Share relevant teaching, leadership, or industry experience."
                  className="w-full p-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
                />
              </div>

              <div className="pt-4 border-t border-[#DDE3E0] space-y-4">
                <div>
                  <label className="block text-xs font-medium text-[#111916] mb-1.5">
                    Course title
                  </label>
                  <input
                    type="text"
                    value={courseTitle}
                    onChange={(e) => setCourseTitle(e.target.value)}
                    placeholder="e.g. Practical Project Management for SMEs"
                    className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#111916] mb-1.5">
                      Category
                    </label>
                    <select
                      value={category}
                      onChange={(e) => setCategory(e.target.value as AcademyCategory)}
                      className="w-full h-10 px-2.5 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-xs focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                    >
                      {ACADEMY_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#111916] mb-1.5">
                      Access type
                    </label>
                    <select
                      value={accessType}
                      onChange={(e) => setAccessType(e.target.value as 'free' | 'paid')}
                      className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                    >
                      <option value="free">Free course</option>
                      <option value="paid">Paid course</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#111916] mb-1.5">
                      {accessType === 'paid' ? 'Price (USD)' : 'Level'}
                    </label>
                    {accessType === 'paid' ? (
                      <input
                        type="number"
                        min={1}
                        step={1}
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm font-mono focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                      />
                    ) : (
                      <select
                        value={level}
                        onChange={(e) =>
                          setLevel(e.target.value as 'Beginner' | 'Intermediate' | 'All Levels')
                        }
                        className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none"
                      >
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="All Levels">All Levels</option>
                      </select>
                    )}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#111916] mb-1.5">
                    Course description
                  </label>
                  <textarea
                    rows={3}
                    value={summary}
                    onChange={(e) => setSummary(e.target.value)}
                    placeholder="Explain who the course is for and the practical outcomes learners gain."
                    className="w-full p-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#111916] mb-1.5">
                    Learning objectives &amp; syllabus outline
                  </label>
                  <textarea
                    rows={2}
                    value={objectivesText}
                    onChange={(e) => setObjectivesText(e.target.value)}
                    placeholder="List key modules, lessons, and downloadable resources."
                    className="w-full p-3 rounded-md border border-[#DDE3E0] bg-[#F7F8F7] text-sm focus:bg-white focus:border-[#0D5C3E] focus:outline-none resize-none"
                  />
                </div>
              </div>

              {error && (
                <p className="text-sm font-medium text-[#B91C1C]" role="alert">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#F7F8F7] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="h-10 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
                >
                  Submit for Review
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
