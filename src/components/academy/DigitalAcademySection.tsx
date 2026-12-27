import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Search,
  Star,
  Tag,
} from 'lucide-react';
import {
  ACADEMY_CATEGORIES,
  COURSE_BUNDLES,
  type AcademyCategory,
  type AcademyCourse,
  type CourseReview,
} from '../../data/academyData';
import { PAYMENT_LINKS } from '../../data/membershipData';
import { useCurrency } from '../../context/CurrencyContext';

interface DigitalAcademySectionProps {
  courses: AcademyCourse[];
  enrolledIds: string[];
  completedLessonsMap: Record<string, string[]>;
  quizPassedMap: Record<string, boolean>;
  customReviewsMap: Record<string, CourseReview[]>;
  onOpenCourse: (course: AcademyCourse) => void;
  onOpenInstructorModal: () => void;
}

export function DigitalAcademySection({
  courses,
  enrolledIds,
  completedLessonsMap,
  quizPassedMap,
  customReviewsMap,
  onOpenCourse,
  onOpenInstructorModal,
}: DigitalAcademySectionProps) {
  const { formatPrice, formatTextPrices } = useCurrency();
  const [view, setView] = useState<'catalog' | 'dashboard' | 'bundles'>('catalog');
  const [category, setCategory] = useState<'all' | AcademyCategory>('all');
  const [query, setQuery] = useState('');

  const visibleCourses = useMemo(() => {
    const q = query.trim().toLowerCase();
    return courses.filter((course) => {
      if (course.status && course.status !== 'approved') return false;
      if (category !== 'all' && course.category !== category) return false;
      if (!q) return true;
      return (
        course.title.toLowerCase().includes(q) ||
        course.category.toLowerCase().includes(q) ||
        course.instructor.name.toLowerCase().includes(q) ||
        course.summary.toLowerCase().includes(q)
      );
    });
  }, [courses, category, query]);

  const freeCourses = visibleCourses.filter((c) => c.accessType === 'free');
  const paidCourses = visibleCourses.filter((c) => c.accessType === 'paid');
  const enrolledCourses = courses.filter((c) => enrolledIds.includes(c.id));

  const getProgress = (course: AcademyCourse) => {
    const doneLessons = completedLessonsMap[course.id]?.length ?? 0;
    const quizDone = quizPassedMap[course.id] ? 1 : 0;
    const pct = Math.min(100, Math.round(((doneLessons + quizDone) / (course.lessons.length + 1)) * 100));
    const certified = doneLessons >= course.lessons.length && Boolean(quizPassedMap[course.id]);
    return { doneLessons, quizDone, pct, certified };
  };

  const renderCourseCard = (course: AcademyCourse) => {
    const isEnrolled = enrolledIds.includes(course.id);
    const allReviews = [...(customReviewsMap[course.id] ?? []), ...course.reviews];
    const avg =
      allReviews.length > 0
        ? (allReviews.reduce((s, r) => s + r.rating, 0) / allReviews.length).toFixed(1)
        : null;
    const { pct, certified } = getProgress(course);

    return (
      <article
        key={course.id}
        className="rounded-lg border border-[#DDE3E0] bg-white p-5 flex flex-col justify-between hover:border-[#0D5C3E]/50 transition-colors"
      >
        <div className="space-y-2.5">
          <div className="flex items-center justify-between gap-2 text-xs text-[#66736D]">
            <span className="truncate font-medium text-[#0D5C3E]">{course.category}</span>
            <span className="font-mono tabular-nums shrink-0 text-[#111916]">
              {course.accessType === 'free'
                ? 'Free'
                : formatPrice(course.price, { compactWhole: true })}
            </span>
          </div>

          <h4 className="font-display text-lg font-semibold text-[#111916] leading-snug">
            {course.title}
          </h4>

          <p className="text-sm text-[#48544F] leading-relaxed line-clamp-3">{course.summary}</p>

          <div className="pt-1 flex items-center gap-2 text-xs text-[#66736D] flex-wrap">
            <span>{course.instructor.name}</span>
            <span aria-hidden="true">·</span>
            <span>{course.level}</span>
            <span aria-hidden="true">·</span>
            <span>{course.durationLabel}</span>
            {avg && (
              <>
                <span aria-hidden="true">·</span>
                <span className="inline-flex items-center gap-1 text-[#111916] font-medium">
                  <Star className="w-3 h-3 fill-[#D97706] text-[#D97706]" />
                  {avg}
                </span>
              </>
            )}
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#EFF2F0] space-y-3">
          {isEnrolled && (
            <div className="flex items-center gap-2.5">
              <div className="flex-1 h-1.5 bg-[#EFF2F0] rounded-full overflow-hidden">
                <div className="h-full bg-[#0D5C3E]" style={{ width: `${pct}%` }} />
              </div>
              <span className="font-mono text-[11px] text-[#0D5C3E] tabular-nums">
                {certified ? 'Certified' : `${pct}%`}
              </span>
            </div>
          )}

          <div className="flex items-center justify-between gap-2">
            {course.originalPrice && course.accessType === 'paid' && !isEnrolled ? (
              <span className="text-xs text-[#66736D]">
                Was{' '}
                <span className="line-through font-mono">
                  {formatPrice(course.originalPrice, { compactWhole: true })}
                </span>{' '}
                · Promo code <span className="font-mono font-medium text-[#0D5C3E]">GROW20</span>
              </span>
            ) : (
              <span className="text-xs text-[#66736D]">
                {course.lessons.length} lessons · Certificate
              </span>
            )}

            <button
              type="button"
              onClick={() => onOpenCourse(course)}
              className="inline-flex items-center gap-1 text-sm font-medium text-[#0D5C3E] hover:text-[#09452E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              {isEnrolled
                ? 'Resume'
                : course.accessType === 'free'
                  ? 'Start Free'
                  : `View · ${formatPrice(course.price, { compactWhole: true })}`}
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <section
      id="academy"
      className="py-20 sm:py-24 bg-[#F7F8F7] border-t border-b border-[#DDE3E0] scroll-mt-16"
    >
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 space-y-10">
        {/* Academy Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DDE3E0]">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#0D5C3E]">
              GIGWORK SITE Digital Academy
            </p>
            <h2 className="mt-2 font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111916] [text-wrap:balance]">
              Learn. Grow. Develop. Succeed.
            </h2>
            <p className="mt-3 text-base text-[#48544F] leading-relaxed">
              Affordable learning opportunities, practical skills, and a better future. Explore free
              and paid courses across 12 professional development, career, digital, and life-skills
              categories with certificates upon completion.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenInstructorModal}
              className="h-10 px-4 rounded-md border border-[#DDE3E0] bg-white text-sm font-medium text-[#111916] hover:bg-[#EFF2F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              Teach on Academy
            </button>
          </div>
        </div>

        {/* Mode Switcher + Search/Filter Toolbar */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Digital Academy views"
            className="flex items-center gap-1 p-1 bg-[#EFF2F0] rounded-lg overflow-x-auto w-fit max-w-full"
          >
            <button
              type="button"
              role="tab"
              aria-selected={view === 'catalog'}
              onClick={() => setView('catalog')}
              className={`px-3.5 py-2 text-sm font-medium rounded-md whitespace-nowrap cursor-pointer ${
                view === 'catalog' ? 'bg-white text-[#111916] shadow-xs' : 'text-[#48544F]'
              }`}
            >
              Course Catalog
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'dashboard'}
              onClick={() => setView('dashboard')}
              className={`px-3.5 py-2 text-sm font-medium rounded-md whitespace-nowrap cursor-pointer ${
                view === 'dashboard' ? 'bg-white text-[#111916] shadow-xs' : 'text-[#48544F]'
              }`}
            >
              My Learning ({enrolledCourses.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={view === 'bundles'}
              onClick={() => setView('bundles')}
              className={`px-3.5 py-2 text-sm font-medium rounded-md whitespace-nowrap cursor-pointer ${
                view === 'bundles' ? 'bg-white text-[#111916] shadow-xs' : 'text-[#48544F]'
              }`}
            >
              Bundles &amp; Offers
            </button>
          </div>

          {view === 'catalog' && (
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <div className="relative flex-1 sm:w-60">
                <Search className="w-4 h-4 text-[#66736D] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search courses or instructor"
                  aria-label="Search academy courses"
                  className="w-full h-10 pl-9 pr-3 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916] focus:border-[#0D5C3E] focus:outline-none"
                />
              </div>

              <select
                value={category}
                aria-label="Filter by course category"
                onChange={(e) => setCategory(e.target.value as 'all' | AcademyCategory)}
                className="h-10 px-3 rounded-md border border-[#DDE3E0] bg-white text-sm text-[#111916] focus:border-[#0D5C3E] focus:outline-none"
              >
                <option value="all">All 12 Categories</option>
                {ACADEMY_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* View 1: Separate Free Courses & Paid Courses Sections */}
        {view === 'catalog' && (
          <div className="space-y-12">
            {/* Free Courses Section */}
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#DDE3E0]">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#111916]">
                    Free Courses ({freeCourses.length})
                  </h3>
                  <p className="text-sm text-[#48544F] mt-0.5">
                    Open immediately with zero payment required. Includes lessons, assessments, and
                    certificates.
                  </p>
                </div>
              </div>

              {freeCourses.length === 0 ? (
                <p className="text-sm text-[#66736D] py-6">
                  No free courses match your current search or category filter.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {freeCourses.map(renderCourseCard)}
                </div>
              )}
            </div>

            {/* Paid Courses Section */}
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 pb-3 border-b border-[#DDE3E0]">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#111916]">
                    Paid Courses ({paidCourses.length})
                  </h3>
                  <p className="text-sm text-[#48544F] mt-0.5">
                    Specialist tracks unlocked via secure Paystack checkout. Use code{' '}
                    <span className="font-mono font-medium text-[#0D5C3E]">GROW20</span> for 20%
                    off.
                  </p>
                </div>
              </div>

              {paidCourses.length === 0 ? (
                <p className="text-sm text-[#66736D] py-6">
                  No paid courses match your current search or category filter.
                </p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {paidCourses.map(renderCourseCard)}
                </div>
              )}
            </div>
          </div>
        )}

        {/* View 2: Personalised Student Dashboard */}
        {view === 'dashboard' && (
          <div className="space-y-6">
            {enrolledCourses.length === 0 ? (
              <div className="rounded-lg border border-[#DDE3E0] bg-white p-10 text-center space-y-3">
                <BookOpen className="w-8 h-8 text-[#0D5C3E] mx-auto" />
                <h3 className="font-display text-xl font-semibold text-[#111916]">
                  Your learning dashboard is ready
                </h3>
                <p className="text-sm text-[#48544F] max-w-md mx-auto">
                  Enrol in any Free or Paid course from the catalog to track lesson progress, take
                  assessments, and earn downloadable certificates.
                </p>
                <button
                  type="button"
                  onClick={() => setView('catalog')}
                  className="mt-2 h-10 px-5 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer"
                >
                  Browse Courses
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-3 border border-[#DDE3E0] rounded-lg bg-white divide-y sm:divide-y-0 sm:divide-x divide-[#DDE3E0]">
                  <div className="p-5">
                    <p className="text-xs text-[#66736D]">Enrolled courses</p>
                    <p className="mt-1 font-mono text-2xl font-medium text-[#111916] tabular-nums">
                      {enrolledCourses.length}
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#66736D]">Certificates earned</p>
                    <p className="mt-1 font-mono text-2xl font-medium text-[#0D5C3E] tabular-nums">
                      {enrolledCourses.filter((c) => getProgress(c).certified).length}
                    </p>
                  </div>
                  <div className="p-5">
                    <p className="text-xs text-[#66736D]">Average completion</p>
                    <p className="mt-1 font-mono text-2xl font-medium text-[#111916] tabular-nums">
                      {Math.round(
                        enrolledCourses.reduce((s, c) => s + getProgress(c).pct, 0) /
                          enrolledCourses.length
                      )}
                      %
                    </p>
                  </div>
                </div>

                <div className="border border-[#DDE3E0] rounded-lg bg-white divide-y divide-[#DDE3E0]">
                  {enrolledCourses.map((course) => {
                    const { doneLessons, pct, certified } = getProgress(course);
                    return (
                      <div
                        key={course.id}
                        className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1.5 flex-1">
                          <div className="flex items-center gap-2 text-xs text-[#66736D]">
                            <span className="text-[#0D5C3E] font-medium">{course.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {doneLessons}/{course.lessons.length} lessons completed
                            </span>
                          </div>
                          <h4 className="font-display text-lg font-semibold text-[#111916]">
                            {course.title}
                          </h4>
                          <div className="flex items-center gap-3 max-w-sm">
                            <div className="flex-1 h-2 bg-[#EFF2F0] rounded-full overflow-hidden">
                              <div className="h-full bg-[#0D5C3E]" style={{ width: `${pct}%` }} />
                            </div>
                            <span className="font-mono text-xs text-[#0D5C3E] tabular-nums">
                              {pct}%
                            </span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => onOpenCourse(course)}
                          className="inline-flex items-center justify-center gap-1.5 h-10 px-4 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] cursor-pointer whitespace-nowrap shrink-0"
                        >
                          {certified && <Award className="w-4 h-4" />}
                          {certified ? 'View Certificate' : 'Continue Course'}
                        </button>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        )}

        {/* View 3: Bundles & Promotional Discounts */}
        {view === 'bundles' && (
          <div className="space-y-6">
            <div className="rounded-lg border border-[#0D5C3E]/30 bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-3">
                <Tag className="w-5 h-5 text-[#0D5C3E] shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-semibold text-[#111916]">Active promo codes</p>
                  <p className="text-xs text-[#48544F] mt-0.5">
                    Apply <span className="font-mono font-semibold text-[#0D5C3E]">GROW20</span>{' '}
                    (20% off),{' '}
                    <span className="font-mono font-semibold text-[#0D5C3E]">AFRICA15</span> (15%
                    off), or{' '}
                    <span className="font-mono font-semibold text-[#0D5C3E]">ACADEMY10</span> (10%
                    off) on any paid course checkout.
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {COURSE_BUNDLES.map((bundle) => {
                const included = bundle.courseIds
                  .map((id) => courses.find((c) => c.id === id))
                  .filter(Boolean) as AcademyCourse[];
                return (
                  <div
                    key={bundle.id}
                    className="rounded-lg border border-[#DDE3E0] bg-white p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-3">
                      <p className="text-xs font-medium text-[#0D5C3E]">
                        {formatTextPrices(bundle.savingsLabel)}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-[#111916]">
                        {bundle.title}
                      </h3>
                      <p className="text-sm text-[#48544F] leading-relaxed">{bundle.subtitle}</p>
                      <div className="flex items-baseline gap-2.5 pt-1">
                        <span className="font-mono text-2xl font-medium text-[#111916] tabular-nums">
                          {formatPrice(bundle.bundlePrice, { compactWhole: true })}
                        </span>
                        <span className="font-mono text-xs text-[#66736D] line-through tabular-nums">
                          {formatPrice(bundle.regularPrice, { compactWhole: true })}
                        </span>
                      </div>
                      <ul className="pt-3 border-t border-[#EFF2F0] space-y-1.5 text-xs text-[#48544F] list-disc pl-4">
                        {included.map((c) => (
                          <li key={c.id}>{c.title}</li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={PAYMENT_LINKS.paystack}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-10 rounded-md bg-[#0D5C3E] text-white text-sm font-medium hover:bg-[#09452E] inline-flex items-center justify-center gap-1.5 transition-colors"
                    >
                      Buy Bundle on Paystack
                      <ArrowUpRight className="w-4 h-4" />
                    </a>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
