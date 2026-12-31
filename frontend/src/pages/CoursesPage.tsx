/**
 * CoursesPage — Phase 4 (Course Explorer)
 *
 * Lists all 26 courses with filtering by year, category, and search.
 * Each card links to the full course detail page (/courses/:slug).
 */

import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Search, BookOpen, ArrowRight, X } from 'lucide-react';
import { PageContainer } from '@/components/common/PageContainer';
import { PageLoader, PageError, EmptyState } from '@/components/common';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import { CATEGORY_COLORS, formatCategory, formatYear, formatInterviewRelevance, INTERVIEW_RELEVANCE_COLORS } from '@/utils/formatters';
import { ALL_COURSES } from '@/data/courses';
import { useCourses } from '@/hooks/useCourses';
import { useCourseProgressList } from '@/hooks/useProgress';
import { PROGRESS_COLORS, PROGRESS_LABELS } from '@/utils/progressUtils';
import type { CourseCategory } from '@/types/course.types';

const AVAILABLE_YEARS = Array.from(
  new Set(ALL_COURSES.map((c) => c.academicYear).filter((y): y is number => y !== undefined)),
).sort((a, b) => a - b);

const YEAR_FILTERS: { label: string; value: number | undefined }[] = [
  { label: 'All Years', value: undefined },
  ...AVAILABLE_YEARS.map((year) => ({ label: `Year ${year}`, value: year })),
];

const CATEGORY_FILTERS: { label: string; value: CourseCategory | undefined }[] = [
  { label: 'All Categories', value: undefined },
  { label: 'Foundation', value: 'foundation' },
  { label: 'Core', value: 'core' },
  { label: 'Advanced', value: 'advanced' },
];

export default function CoursesPage() {
  const [search, setSearch] = useState('');
  const [selectedYear, setSelectedYear] = useState<number | undefined>(undefined);
  const [selectedCategory, setSelectedCategory] = useState<CourseCategory | undefined>(undefined);

  const { courses, loading, error } = useCourses({
    year: selectedYear,
    category: selectedCategory,
    search: search || undefined,
  });
  const { progress: courseProgressList } = useCourseProgressList();
  const progressBySlug = useMemo(
    () => new Map(courseProgressList.map((p) => [p.courseSlug, p])),
    [courseProgressList],
  );

  const hasActiveFilters = !!search || selectedYear !== undefined || selectedCategory !== undefined;

  function clearFilters() {
    setSearch('');
    setSelectedYear(undefined);
    setSelectedCategory(undefined);
  }

  // Group courses by year for display
  const grouped = useMemo(() => {
    const map = new Map<number | undefined, typeof courses>();
    for (const course of courses) {
      const yr = course.academicYear;
      if (!map.has(yr)) map.set(yr, []);
      map.get(yr)!.push(course);
    }
    // Sort year groups: 1, 2, 3, 4, undefined last
    return [...map.entries()].sort(([a], [b]) => {
      if (a === undefined) return 1;
      if (b === undefined) return -1;
      return a - b;
    });
  }, [courses]);

  if (loading) return <PageLoader message="Loading courses…" />;
  if (error) return <PageError message={error} />;

  return (
    <PageContainer
      title="Course Explorer"
      description="Every course in your Software Engineering curriculum — with real context, connections, and purpose."
    >
      {/* ── Filters ──────────────────────────────────────────────────────── */}
      <div className="space-y-3 mb-8">
        {/* Search */}
        <div className="relative">
          <Search
            className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search courses…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full rounded-lg border border-border bg-background pl-9 pr-4 py-2.5 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            aria-label="Search courses"
          />
          {search && (
            <button
              onClick={() => setSearch('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Clear search"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Year + Category filters */}
        <div className="flex flex-wrap gap-2">
          {/* Year pills */}
          {YEAR_FILTERS.map((f) => (
            <button
              key={String(f.value)}
              onClick={() => setSelectedYear(f.value)}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-medium border transition-colors',
                selectedYear === f.value
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
              aria-pressed={selectedYear === f.value}
            >
              {f.label}
            </button>
          ))}

          <span className="w-px bg-border mx-1" aria-hidden="true" />

          {/* Category pills */}
          {CATEGORY_FILTERS.map((f) => (
            <button
              key={String(f.value)}
              onClick={() => setSelectedCategory(f.value)}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-medium border transition-colors',
                selectedCategory === f.value
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
              aria-pressed={selectedCategory === f.value}
            >
              {f.label}
            </button>
          ))}

          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium text-destructive border border-destructive/30 bg-destructive/5 hover:bg-destructive/10 transition-colors"
              aria-label="Clear all filters"
            >
              <X className="h-3 w-3" />
              Clear
            </button>
          )}
        </div>

        {/* Result count */}
        {hasActiveFilters && (
          <p className="text-xs text-muted-foreground" role="status" aria-live="polite">
            {courses.length} {courses.length === 1 ? 'course' : 'courses'} found
          </p>
        )}
      </div>

      {/* ── Empty state ───────────────────────────────────────────────────── */}
      {courses.length === 0 && (
        <EmptyState
          icon={BookOpen}
          title="No courses found"
          description="Try adjusting your search or filters."
          action={
            <Button variant="outline" size="sm" onClick={clearFilters}>
              Clear filters
            </Button>
          }
        />
      )}

      {/* ── Course grid, grouped by year ──────────────────────────────────── */}
      <div className="space-y-10">
        {grouped.map(([year, yearCourses]) => (
          <section key={String(year)} aria-labelledby={`year-${year}-heading`}>
            {/* Year heading (only shown when not filtering by year) */}
            {!selectedYear && (
              <h2
                id={`year-${year}-heading`}
                className="text-sm font-semibold text-muted-foreground uppercase tracking-widest mb-4"
              >
                {year ? formatYear(year) : 'Other Courses'}
              </h2>
            )}

            <ul
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
              role="list"
              aria-label={year ? `${formatYear(year)} courses` : 'Other courses'}
            >
              {yearCourses.map((course) => (
                <li key={course.slug}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="group flex flex-col h-full rounded-xl border border-border bg-card hover:border-brand-200 hover:shadow-sm transition-all"
                    aria-label={`Explore ${course.name}`}
                  >
                    {/* Category accent bar */}
                    <div
                      className={cn(
                        'h-1 rounded-t-xl',
                        course.category === 'foundation' && 'bg-violet-400',
                        course.category === 'core' && 'bg-blue-400',
                        course.category === 'advanced' && 'bg-emerald-400',
                        course.category === 'elective' && 'bg-slate-300',
                        !course.category && 'bg-brand-400',
                      )}
                      aria-hidden="true"
                    />

                    <div className="flex flex-col flex-1 p-5">
                      {/* Badges row */}
                      <div className="flex flex-wrap gap-1.5 mb-3">
                        {course.category && (
                          <span
                            className={cn(
                              'inline-flex rounded-full px-2 py-0.5 text-xs font-medium',
                              CATEGORY_COLORS[course.category],
                            )}
                          >
                            {formatCategory(course.category)}
                          </span>
                        )}
                        {course.interviewRelevanceLevel && (
                          <span
                            className={cn(
                              'inline-flex rounded-full px-2 py-0.5 text-xs font-medium',
                              INTERVIEW_RELEVANCE_COLORS[course.interviewRelevanceLevel],
                            )}
                          >
                            🎯 {formatInterviewRelevance(course.interviewRelevanceLevel)}
                          </span>
                        )}
                        {(() => {
                          const courseProgress = progressBySlug.get(course.slug);
                          if (!courseProgress || courseProgress.status === 'not_started') return null;
                          return (
                            <span
                              className={cn(
                                'inline-flex rounded-full px-2 py-0.5 text-xs font-medium',
                                PROGRESS_COLORS[courseProgress.status],
                              )}
                            >
                              {PROGRESS_LABELS[courseProgress.status]}
                            </span>
                          );
                        })()}
                      </div>

                      {/* Course name */}
                      <h3 className="text-sm font-semibold text-foreground leading-snug mb-2 group-hover:text-brand-700 transition-colors">
                        {course.name}
                      </h3>

                      {/* Short description */}
                      {course.shortDescription && (
                        <p className="text-xs text-muted-foreground leading-relaxed flex-1 mb-4">
                          {course.shortDescription}
                        </p>
                      )}

                      {/* Footer */}
                      <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
                        {course.academicYear && (
                          <span className="text-xs text-muted-foreground">
                            Year {course.academicYear}
                          </span>
                        )}
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 group-hover:text-brand-700 transition-colors ml-auto">
                          Explore
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      {/* Total count footer */}
      {courses.length > 0 && (
        <p className="text-xs text-muted-foreground text-center pt-6" aria-live="polite">
          Showing {courses.length} of {ALL_COURSES.length} courses
        </p>
      )}
    </PageContainer>
  );
}
