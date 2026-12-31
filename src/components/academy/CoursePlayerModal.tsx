import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  CheckCircle2,
  Download,
  FileText,
  Lock,
  PlayCircle,
  Star,
  X,
} from 'lucide-react';
import {
  PROMO_CODES,
  type AcademyCourse,
  type CourseReview,
} from '../../data/academyData';
import { PAYMENT_LINKS } from '../../data/membershipData';
import { useCurrency } from '../../context/CurrencyContext';

interface CoursePlayerModalProps {
  course: AcademyCourse | null;
  enrolled: boolean;
  completedLessons: string[];
  quizPassed: boolean;
  learnerName: string;
  customReviews: CourseReview[];
  restrictAffiliateBalances?: boolean;
  onClose: () => void;
  onLearnerNameChange: (name: string) => void;
  onEnroll: (course: AcademyCourse, paymentReference?: string, paidAmount?: number) => void;
  onToggleLessonComplete: (courseId: string, lessonId: string) => void;
  onPassQuiz: (courseId: string) => void;
  onAddReview: (courseId: string, review: CourseReview) => void;
}

export function CoursePlayerModal({
  course,
  enrolled,
  completedLessons,
  quizPassed,
  learnerName,
  customReviews,
  restrictAffiliateBalances = true,
  onClose,
  onLearnerNameChange,
  onEnroll,
  onToggleLessonComplete,
  onPassQuiz,
  onAddReview,
}: CoursePlayerModalProps) {
  const { formatPrice } = useCurrency();
  const [tab, setTab] = useState<'content' | 'quiz' | 'reviews' | 'certificate'>('content');
  const [activeLessonId, setActiveLessonId] = useState<string>('');
  const [promoInput, setPromoInput] = useState('');
  const [appliedPromo, setAppliedPromo] = useState<{ code: string; percent: number } | null>(null);
  const [promoError, setPromoError] = useState('');
  const [paystackRef, setPaystackRef] = useState('');
  const [checkoutError, setCheckoutError] = useState('');
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizMessage, setQuizMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [reviewAuthor, setReviewAuthor] = useState(learnerName);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewText, setReviewText] = useState('');

  useEffect(() => {
    if (!course) return;
    setTab('content');
    setActiveLessonId(course.lessons[0]?.id ?? '');
    setPromoInput('');
    setAppliedPromo(null);
    setPromoError('');
    setPaystackRef('');
    setCheckoutError('');
    setQuizAnswers({});
    setQuizMessage(null);
    setReviewAuthor(learnerName);
    setReviewText('');
    setReviewRating(5);
  }, [course?.id, learnerName]);

  useEffect(() => {
    if (!course) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [course, onClose]);

  if (!course) return null;

  const allReviews = [...customReviews, ...course.reviews];
  const avgRating =
    allReviews.length > 0
      ? (allReviews.reduce((sum, r) => sum + r.rating, 0) / allReviews.length).toFixed(1)
      : null;

  const totalSteps = course.lessons.length + 1;
  const doneSteps = completedLessons.length + (quizPassed ? 1 : 0);
  const progressPct = Math.min(100, Math.round((doneSteps / Math.max(1, totalSteps)) * 100));
  const certificateUnlocked =
    enrolled && completedLessons.length >= course.lessons.length && quizPassed;

  const finalPrice =
    course.accessType === 'free'
      ? 0
      : appliedPromo
        ? Number((course.price * (1 - appliedPromo.percent / 100)).toFixed(2))
        : course.price;

  const activeLesson =
    course.lessons.find((l) => l.id === activeLessonId) ?? course.lessons[0] ?? null;

  const handleApplyPromo = () => {
    const code = promoInput.trim().toUpperCase();
    const match = PROMO_CODES[code];
    if (!match) {
      setPromoError('Invalid promo code. Try GROW20, AFRICA15, or ACADEMY10.');
      setAppliedPromo(null);
      return;
    }
    setPromoError('');
    setAppliedPromo({ code, percent: match.discountPercent });
  };

  const handleConfirmPaidEnrollment = (e: FormEvent) => {
    e.preventDefault();
    const name = learnerName.trim();
    if (name.length < 2) {
      setCheckoutError('Enter your full name (used on your completion certificate).');
      return;
    }
    if (paystackRef.trim().length < 4) {
      setCheckoutError(
        'Complete payment via Paystack first, then enter your Paystack payment reference or receipt email to unlock course access.'
      );
      return;
    }
    setCheckoutError('');
    onEnroll(course, paystackRef.trim(), finalPrice);
  };

  const handleDownloadResource = (fileName: string, body: string) => {
    const blob = new Blob([body], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleQuizSubmit = (e: FormEvent) => {
    e.preventDefault();
    let correct = 0;
    for (const q of course.quiz) {
      if (quizAnswers[q.id] === q.correctIndex) correct += 1;
    }
    if (correct === course.quiz.length) {
      onPassQuiz(course.id);
      setQuizMessage({
        ok: true,
        text: `Passed (${correct}/${course.quiz.length}). Complete all lessons to download your certificate.`,
      });
    } else {
      setQuizMessage({
        ok: false,
        text: `Scored ${correct}/${course.quiz.length}. Review the lesson notes and try again to unlock your certificate.`,
      });
    }
  };

  const handleReviewSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!reviewText.trim()) return;
    onAddReview(course.id, {
      id: `rev-u-${Date.now()}`,
      author: reviewAuthor.trim() || 'GIGWORK Learner',
      rating: reviewRating,
      comment: reviewText.trim(),
      date: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
    });
    setReviewText('');
  };

  const certId = `GW-CERT-${course.id.slice(-4).toUpperCase()}-2026`;
  const issueDate = new Date().toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  });

  const handleDownloadCertificate = () => {
    const safeName = (learnerName.trim() || 'Valued Learner').replace(/[<>&]/g, '');
    const safeTitle = course.title.replace(/[<>&]/g, '');
    const safeInstructor = course.instructor.name.replace(/[<>&]/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1120" height="760" viewBox="0 0 1120 760">
      <rect width="1120" height="760" fill="#F7F8F7"/>
      <rect x="28" y="28" width="1064" height="704" fill="#FFFFFF" stroke="#0D5C3E" stroke-width="4"/>
      <rect x="44" y="44" width="1032" height="672" fill="none" stroke="#DDE3E0" stroke-width="1.5"/>
      <text x="560" y="135" text-anchor="middle" font-family="Georgia, serif" font-size="22" font-weight="700" fill="#0D5C3E" letter-spacing="4">GIGWORK SITE DIGITAL ACADEMY</text>
      <text x="560" y="200" text-anchor="middle" font-family="Georgia, serif" font-size="46" font-weight="700" fill="#111916">Certificate of Completion</text>
      <text x="560" y="275" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#48544F">This certifies that</text>
      <text x="560" y="340" text-anchor="middle" font-family="Georgia, serif" font-size="42" font-weight="700" fill="#0D5C3E">${safeName}</text>
      <line x1="280" y1="362" x2="840" y2="362" stroke="#DDE3E0" stroke-width="2"/>
      <text x="560" y="420" text-anchor="middle" font-family="Arial, sans-serif" font-size="18" fill="#48544F">has successfully completed all lessons and assessments for</text>
      <text x="560" y="476" text-anchor="middle" font-family="Arial, sans-serif" font-size="28" font-weight="700" fill="#111916">${safeTitle}</text>
      <text x="230" y="595" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" font-weight="700" fill="#111916">${safeInstructor}</text>
      <line x1="120" y1="608" x2="340" y2="608" stroke="#48544F" stroke-width="1"/>
      <text x="230" y="632" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" fill="#66736D">Course Instructor</text>
      <text x="560" y="595" text-anchor="middle" font-family="Arial, sans-serif" font-size="15" font-weight="700" fill="#111916">${issueDate}</text>
      <line x1="460" y1="608" x2="660" y2="608" stroke="#48544F" stroke-width="1"/>
      <text x="560" y="632" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" fill="#66736D">Date Issued</text>
      <text x="890" y="595" text-anchor="middle" font-family="Courier New, monospace" font-size="15" font-weight="700" fill="#0D5C3E">${certId}</text>
      <line x1="780" y1="608" x2="1000" y2="608" stroke="#48544F" stroke-width="1"/>
      <text x="890" y="632" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" fill="#66736D">Certificate ID</text>
      <text x="560" y="690" text-anchor="middle" font-family="Arial, sans-serif" font-size="13" fill="#66736D">Learn. Grow. Develop. Succeed. · gigworksite.com</text>
    </svg>`;
    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${course.id}-certificate.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1A16]/70 backdrop-blur-[2px] p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-5xl max-h-[92vh] flex flex-col rounded-lg bg-white border border-[#DDE3E0] shadow-xl overflow-hidden">
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-[#DDE3E0] flex items-start justify-between gap-4 shrink-0 bg-white">
          <div className="min-w-0">
            <div className="flex items-center gap-2 text-xs text-[#66736D] flex-wrap">
              <span className="font-medium text-[#0D5C3E]">{course.category}</span>
              <span aria-hidden="true">·</span>
              <span>
                {course.accessType === 'free' ? 'Free Course' : formatPrice(finalPrice)}
              </span>
              <span aria-hidden="true">·</span>
              <span>{course.level}</span>
              <span aria-hidden="true">·</span>
              <span>{course.durationLabel}</span>
              {avgRating && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 text-[#111916] font-medium">
                    <Star className="w-3.5 h-3.5 fill-[#D97706] text-[#D97706]" />
                    {avgRating} ({allReviews.length})
                  </span>
                </>
              )}
            </div>
            <h2
              id="course-modal-title"
              className="mt-1 font-display text-xl sm:text-2xl font-semibold text-[#111916] truncate"
            >
              {course.title}
            </h2>
          </div>

          <button
            type="button"
            aria-label="Close course player"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-md border border-[#DDE3E0] text-[#48544F] hover:text-[#111916] shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-6">
          {!enrolled ? (
            /* Pre-Enrolment View: Objectives, Instructor, Syllabus & Free or Paystack Checkout */
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-sm sm:text-base text-[#48544F] leading-relaxed">
                  {course.summary}
                </p>

                <div>
                  <h3 className="font-display text-base font-semibold text-[#111916] mb-2.5">
                    Learning objectives
                  </h3>
                  <ul className="space-y-2 text-sm text-[#48544F] list-disc pl-5">
                    {course.objectives.map((obj) => (
                      <li key={obj} className="leading-relaxed">
                        {obj}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-display text-base font-semibold text-[#111916] mb-2.5">
                    Course syllabus ({course.lessons.length} lessons + assessment)
                  </h3>
                  <div className="border border-[#DDE3E0] rounded-lg divide-y divide-[#EFF2F0]">
                    {course.lessons.map((lesson) => (
                      <div
                        key={lesson.id}
                        className="px-4 py-3 flex items-center justify-between gap-3 text-sm"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          {lesson.type === 'video' ? (
                            <PlayCircle className="w-4 h-4 text-[#0D5C3E] shrink-0" />
                          ) : lesson.type === 'reading' ? (
                            <BookOpen className="w-4 h-4 text-[#0D5C3E] shrink-0" />
                          ) : (
                            <FileText className="w-4 h-4 text-[#0D5C3E] shrink-0" />
                          )}
                          <span className="text-[#111916] truncate">{lesson.title}</span>
                        </div>
                        <span className="text-xs font-mono text-[#66736D] shrink-0 tabular-nums">
                          {lesson.duration}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-[#DDE3E0] space-y-1">
                  <p className="text-xs font-medium text-[#0D5C3E]">Instructor</p>
                  <p className="font-display text-base font-semibold text-[#111916]">
                    {course.instructor.name} ·{' '}
                    <span className="font-sans font-normal text-sm text-[#48544F]">
                      {course.instructor.title}
                    </span>
                  </p>
                  <p className="text-xs text-[#66736D]">
                    {course.instructor.bio} ({course.instructor.location})
                  </p>
                </div>
              </div>

              {/* Enrolment / Paystack Payment Gate */}
              <div className="lg:col-span-5 rounded-lg border border-[#DDE3E0] bg-[#F7F8F7] p-5 sm:p-6 space-y-5">
                {course.accessType === 'free' ? (
                  <>
                    <div>
                      <p className="font-mono text-3xl font-medium text-[#0D5C3E]">Free</p>
                      <p className="text-xs text-[#66736D] mt-1">
                        Instant access to video lessons, reading guides, assessment, and completion
                        certificate.
                      </p>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#111916] mb-1.5">
                        Your full name (for your certificate)
                      </label>
                      <input
                        type="text"
                        value={learnerName}
                        onChange={(e) => onLearnerNameChange(e.target.value)}
                        placeholder="e.g. Brian Kiprop"
                        className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-white text-sm focus:border-[#0D5C3E] focus:outline-none"
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => onEnroll(course)}
                      className="w-full h-11 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
                    >
                      Enrol Free &amp; Start Learning
                    </button>
                  </>
                ) : (
                  <form onSubmit={handleConfirmPaidEnrollment} className="space-y-4">
                    <div>
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-3xl font-medium text-[#0D5C3E] tabular-nums">
                          {formatPrice(finalPrice)}
                        </span>
                        {(course.originalPrice || appliedPromo) && (
                          <span className="font-mono text-sm text-[#66736D] line-through tabular-nums">
                            {formatPrice(course.originalPrice ?? course.price)}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#66736D] mt-1 flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5 text-[#B45309] shrink-0" />
                        Paid access requires Paystack confirmation before lessons unlock.
                      </p>
                    </div>

                    {/* Promo Code Input */}
                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-[#111916]">
                        Promotional discount code
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={promoInput}
                          onChange={(e) => setPromoInput(e.target.value)}
                          placeholder="GROW20"
                          className="flex-1 h-9 px-3 rounded-md border border-[#DDE3E0] bg-white text-xs font-mono uppercase focus:border-[#0D5C3E] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={handleApplyPromo}
                          className="h-9 px-3 rounded-md border border-[#DDE3E0] bg-white text-xs font-medium text-[#111916] hover:bg-[#EFF2F0] cursor-pointer"
                        >
                          Apply
                        </button>
                      </div>
                      {promoError && <p className="text-xs text-[#B91C1C]">{promoError}</p>}
                      {appliedPromo && (
                        <p className="text-xs font-medium text-[#0D5C3E]">
                          {appliedPromo.code} applied ({appliedPromo.percent}% off).
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#111916] mb-1.5">
                        Full name (printed on certificate)
                      </label>
                      <input
                        type="text"
                        value={learnerName}
                        onChange={(e) => onLearnerNameChange(e.target.value)}
                        placeholder="e.g. Zainab Musa"
                        className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-white text-sm focus:border-[#0D5C3E] focus:outline-none"
                      />
                    </div>

                    {restrictAffiliateBalances && (
                      <p className="flex items-start gap-2 rounded-md border border-[#FCD34D] bg-[#FFFBEB] px-3 py-2 text-xs text-[#92400E]">
                        <Lock className="w-3.5 h-3.5 shrink-0 mt-0.5 text-[#B45309]" aria-hidden="true" />
                        <span>
                          Affiliate commission balances are restricted and cannot be used to pay for
                          paid courses.
                        </span>
                      </p>
                    )}

                    <a
                      href={PAYMENT_LINKS.paystack}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-11 rounded-md bg-[#111916] text-white text-sm font-medium hover:bg-[#0D5C3E] transition-colors inline-flex items-center justify-center gap-2"
                    >
                      Pay {formatPrice(finalPrice)} via Paystack
                      <ArrowUpRight className="w-4 h-4" />
                    </a>

                    <div>
                      <label className="block text-xs font-medium text-[#111916] mb-1.5">
                        Paystack payment reference or receipt email
                      </label>
                      <input
                        type="text"
                        value={paystackRef}
                        onChange={(e) => setPaystackRef(e.target.value)}
                        placeholder="e.g. PST-49201 or receipt@email.com"
                        className="w-full h-10 px-3 rounded-md border border-[#DDE3E0] bg-white text-sm focus:border-[#0D5C3E] focus:outline-none"
                      />
                    </div>

                    {checkoutError && (
                      <p className="text-xs font-medium text-[#B91C1C]" role="alert">
                        {checkoutError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="w-full h-10 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
                    >
                      Confirm Payment &amp; Unlock Course
                    </button>
                  </form>
                )}
              </div>
            </div>
          ) : (
            /* Enrolled Learning Experience */
            <div className="space-y-5">
              {/* Progress Bar & Tabs */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#DDE3E0]">
                <div className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg overflow-x-auto w-fit max-w-full">
                  {(
                    [
                      ['content', 'Lessons'],
                      ['quiz', quizPassed ? 'Assessment (Passed)' : 'Assessment'],
                      ['reviews', `Reviews (${allReviews.length})`],
                      ['certificate', certificateUnlocked ? 'Certificate Ready' : 'Certificate'],
                    ] as const
                  ).map(([id, label]) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setTab(id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-md whitespace-nowrap cursor-pointer ${
                        tab === id ? 'bg-white text-[#111916] shadow-xs' : 'text-[#48544F]'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 min-w-[200px]">
                  <div className="flex-1 h-2 bg-[#EFF2F0] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#0D5C3E] transition-all duration-300"
                      style={{ width: `${progressPct}%` }}
                    />
                  </div>
                  <span className="font-mono text-xs font-medium text-[#0D5C3E] tabular-nums">
                    {progressPct}%
                  </span>
                </div>
              </div>

              {tab === 'content' && activeLesson && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-4 border border-[#DDE3E0] rounded-lg divide-y divide-[#EFF2F0] h-fit">
                    {course.lessons.map((lesson) => {
                      const done = completedLessons.includes(lesson.id);
                      const isCurrent = lesson.id === activeLesson.id;
                      return (
                        <button
                          key={lesson.id}
                          type="button"
                          onClick={() => setActiveLessonId(lesson.id)}
                          className={`w-full text-left p-3.5 text-xs flex items-start justify-between gap-2 cursor-pointer ${
                            isCurrent ? 'bg-[#F4F9F7]' : 'hover:bg-[#F7F8F7]'
                          }`}
                        >
                          <div className="space-y-0.5 min-w-0">
                            <p className="font-medium text-[#111916]">{lesson.title}</p>
                            <p className="text-[#66736D] capitalize">
                              {lesson.type} · {lesson.duration}
                            </p>
                          </div>
                          {done && (
                            <CheckCircle2 className="w-4 h-4 text-[#0D5C3E] shrink-0 mt-0.5" />
                          )}
                        </button>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-8 space-y-5">
                    {activeLesson.type === 'video' && (
                      <div className="rounded-lg bg-[#0F1A16] text-white p-8 flex flex-col items-center justify-center text-center gap-3 min-h-[200px]">
                        <PlayCircle className="w-10 h-10 text-[#7FC3A8]" />
                        <p className="font-display text-lg font-semibold">{activeLesson.title}</p>
                        <p className="text-xs text-[#C9D4CF] max-w-md">{activeLesson.summary}</p>
                      </div>
                    )}

                    <div className="space-y-2">
                      <p className="text-xs font-medium text-[#0D5C3E] capitalize">
                        {activeLesson.type} · {activeLesson.duration}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#111916]">
                        {activeLesson.title}
                      </h3>
                      <p className="text-sm text-[#48544F] leading-relaxed">
                        {activeLesson.content}
                      </p>
                    </div>

                    {activeLesson.resourceFileName && activeLesson.resourceBody && (
                      <button
                        type="button"
                        onClick={() =>
                          handleDownloadResource(
                            activeLesson.resourceFileName!,
                            activeLesson.resourceBody!
                          )
                        }
                        className="inline-flex items-center gap-2 h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#F7F8F7] cursor-pointer"
                      >
                        <Download className="w-4 h-4 text-[#0D5C3E]" />
                        Download {activeLesson.resourceFileName}
                      </button>
                    )}

                    <div className="pt-4 border-t border-[#DDE3E0] flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={() => onToggleLessonComplete(course.id, activeLesson.id)}
                        className={`inline-flex items-center gap-2 h-10 px-5 rounded-md text-sm font-medium cursor-pointer ${
                          completedLessons.includes(activeLesson.id)
                            ? 'bg-[#E6F0EC] text-[#0D5C3E]'
                            : 'bg-[#0D5C3E] text-white hover:bg-[#09452E]'
                        }`}
                      >
                        <CheckCircle2 className="w-4 h-4" />
                        {completedLessons.includes(activeLesson.id)
                          ? 'Lesson Completed'
                          : 'Mark Lesson Complete'}
                      </button>

                      <button
                        type="button"
                        onClick={() => setTab('quiz')}
                        className="text-sm font-medium text-[#0D5C3E] hover:underline cursor-pointer"
                      >
                        Go to Assessment &rarr;
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {tab === 'quiz' && (
                <form onSubmit={handleQuizSubmit} className="space-y-6 max-w-2xl">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#111916]">
                      Course Knowledge Assessment
                    </h3>
                    <p className="text-sm text-[#48544F] mt-1">
                      Answer all questions accurately to complete your assessment and qualify for
                      your downloadable certificate.
                    </p>
                  </div>

                  {course.quiz.map((q, idx) => (
                    <fieldset key={q.id} className="space-y-2.5 border border-[#DDE3E0] rounded-lg p-4">
                      <legend className="text-sm font-medium text-[#111916] px-1">
                        {idx + 1}. {q.question}
                      </legend>
                      <div className="space-y-2">
                        {q.options.map((opt, optIdx) => (
                          <label
                            key={opt}
                            className="flex items-start gap-2.5 text-sm text-[#48544F] cursor-pointer"
                          >
                            <input
                              type="radio"
                              name={q.id}
                              checked={quizAnswers[q.id] === optIdx}
                              onChange={() =>
                                setQuizAnswers((prev) => ({ ...prev, [q.id]: optIdx }))
                              }
                              className="mt-1 accent-[#0D5C3E]"
                            />
                            <span>{opt}</span>
                          </label>
                        ))}
                      </div>
                    </fieldset>
                  ))}

                  {quizMessage && (
                    <p
                      role="status"
                      className={`text-sm font-medium ${
                        quizMessage.ok ? 'text-[#0D5C3E]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {quizMessage.text}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="h-10 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
                  >
                    Submit Assessment
                  </button>
                </form>
              )}

              {tab === 'reviews' && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                  <div className="lg:col-span-7 space-y-4">
                    <h3 className="font-display text-lg font-semibold text-[#111916]">
                      Student Reviews ({allReviews.length})
                    </h3>
                    {allReviews.length === 0 ? (
                      <p className="text-sm text-[#66736D]">
                        Be the first learner to review this course.
                      </p>
                    ) : (
                      <div className="divide-y divide-[#EFF2F0] border border-[#DDE3E0] rounded-lg">
                        {allReviews.map((rev) => (
                          <div key={rev.id} className="p-4 space-y-1.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-[#111916]">{rev.author}</span>
                              <span className="text-[#66736D]">{rev.date}</span>
                            </div>
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-3.5 h-3.5 ${
                                    i < rev.rating
                                      ? 'fill-[#D97706] text-[#D97706]'
                                      : 'text-[#DDE3E0]'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-[#48544F] leading-relaxed">{rev.comment}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <form
                    onSubmit={handleReviewSubmit}
                    className="lg:col-span-5 rounded-lg border border-[#DDE3E0] bg-[#F7F8F7] p-5 space-y-4 h-fit"
                  >
                    <h4 className="font-display text-base font-semibold text-[#111916]">
                      Leave a rating &amp; review
                    </h4>
                    <div>
                      <label className="block text-xs font-medium text-[#111916] mb-1">
                        Your name
                      </label>
                      <input
                        type="text"
                        value={reviewAuthor}
                        onChange={(e) => setReviewAuthor(e.target.value)}
                        placeholder="Your name"
                        className="w-full h-9 px-3 rounded-md border border-[#DDE3E0] bg-white text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#111916] mb-1">
                        Rating
                      </label>
                      <div className="flex gap-1">
                        {[1, 2, 3, 4, 5].map((num) => (
                          <button
                            key={num}
                            type="button"
                            onClick={() => setReviewRating(num)}
                            className="p-1 cursor-pointer"
                            aria-label={`Rate ${num} stars`}
                          >
                            <Star
                              className={`w-5 h-5 ${
                                num <= reviewRating
                                  ? 'fill-[#D97706] text-[#D97706]'
                                  : 'text-[#CBD5E1]'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#111916] mb-1">
                        Review
                      </label>
                      <textarea
                        rows={3}
                        value={reviewText}
                        onChange={(e) => setReviewText(e.target.value)}
                        placeholder="What practical skills did you gain?"
                        className="w-full p-3 rounded-md border border-[#DDE3E0] bg-white text-sm resize-none"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full h-10 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
                    >
                      Post Review
                    </button>
                  </form>
                </div>
              )}

              {tab === 'certificate' && (
                <div className="space-y-5">
                  {certificateUnlocked ? (
                    <>
                      <div className="rounded-lg border-2 border-[#0D5C3E] bg-[#F7F8F7] p-8 text-center space-y-3">
                        <Award className="w-10 h-10 text-[#0D5C3E] mx-auto" />
                        <p className="text-xs font-semibold tracking-widest uppercase text-[#0D5C3E]">
                          GIGWORK SITE Digital Academy
                        </p>
                        <h3 className="font-display text-3xl font-semibold text-[#111916]">
                          Certificate of Completion
                        </h3>
                        <p className="text-sm text-[#48544F]">Awarded to</p>
                        <p className="font-display text-2xl font-bold text-[#0D5C3E]">
                          {learnerName.trim() || 'Valued Learner'}
                        </p>
                        <p className="text-sm text-[#48544F]">
                          for successfully completing <span className="font-semibold text-[#111916]">{course.title}</span>
                        </p>
                        <p className="text-xs font-mono text-[#66736D] pt-2">
                          Instructor: {course.instructor.name} · Issued {issueDate} · ID: {certId}
                        </p>
                      </div>

                      <div className="flex justify-center">
                        <button
                          type="button"
                          onClick={handleDownloadCertificate}
                          className="inline-flex items-center gap-2 h-11 px-6 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
                        >
                          <Download className="w-4 h-4" />
                          Download Certificate
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-lg border border-[#DDE3E0] bg-[#F7F8F7] p-8 text-center space-y-2">
                      <Lock className="w-7 h-7 text-[#66736D] mx-auto" />
                      <h3 className="font-display text-lg font-semibold text-[#111916]">
                        Complete all lessons and pass the assessment
                      </h3>
                      <p className="text-sm text-[#48544F]">
                        Current progress: {completedLessons.length} of {course.lessons.length}{' '}
                        lessons done · Assessment {quizPassed ? 'passed' : 'pending'}.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
