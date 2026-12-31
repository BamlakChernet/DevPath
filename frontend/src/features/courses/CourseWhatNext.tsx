/**
 * CourseWhatNext — Section 11
 * Signature DevPath feature: "What should I do next?"
 * Uses existing recommendedNext slugs from course data.
 */

import { Link } from 'react-router-dom';
import { ArrowRight, Compass } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';
import { CATEGORY_COLORS, formatCategory, formatYear } from '@/utils/formatters';
import { getCourseBySlug } from '@/data/courses';

interface CourseWhatNextProps {
  recommendedNext: string[];
  currentCourseName: string;
  currentCourseSlug?: string;
}

export function CourseWhatNext({ recommendedNext, currentCourseName, currentCourseSlug }: CourseWhatNextProps) {
  // Resolve slugs to course summaries, filter out any that don't resolve
  const nextCourses = recommendedNext
    .map((slug) => getCourseBySlug(slug))
    .filter((c): c is NonNullable<typeof c> => c !== null && c !== undefined)
    .slice(0, 3);

  if (nextCourses.length === 0) return null;

  return (
    <section aria-labelledby="what-next-heading">
      <div className="rounded-xl border-2 border-brand-200 bg-gradient-to-br from-brand-50 to-violet-50/40 p-6 sm:p-8">
        <div className="flex items-start gap-4 mb-6">
          <div
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white"
            aria-hidden="true"
          >
            <Compass className="h-5 w-5" />
          </div>
          <div>
            <h2
              id="what-next-heading"
              className="text-xl font-bold tracking-tight text-foreground"
            >
              What's next?
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              After {currentCourseName}, here's where your journey continues
            </p>
          </div>
        </div>

        <ul className="space-y-3" role="list" aria-label="Recommended next courses">
          {nextCourses.map((course, idx) => (
            <li key={course.slug}>
              <Link
                to={`/courses/${course.slug}`}
                className="group flex items-center gap-4 rounded-xl border border-brand-200/60 bg-white/80 p-4 hover:border-brand-300 hover:shadow-sm transition-all"
                aria-label={`Continue to ${course.name}`}
              >
                {/* Step number */}
                <span
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700"
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>

                {/* Course info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-semibold text-foreground group-hover:text-brand-700 transition-colors truncate">
                      {course.name}
                    </p>
                    {course.category && (
                      <span
                        className={cn(
                          'hidden sm:inline-flex flex-shrink-0 rounded-full px-2 py-0.5 text-xs font-medium',
                          CATEGORY_COLORS[course.category],
                        )}
                      >
                        {formatCategory(course.category)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center gap-2">
                    {course.academicYear && (
                      <p className="text-xs text-muted-foreground">
                        {formatYear(course.academicYear)}
                      </p>
                    )}
                    {course.shortDescription && (
                      <p className="text-xs text-muted-foreground hidden md:block truncate">
                        — {course.shortDescription}
                      </p>
                    )}
                  </div>
                </div>

                <ArrowRight
                  className="h-4 w-4 flex-shrink-0 text-muted-foreground/40 group-hover:text-brand-600 transition-colors ml-1"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>

        {/* CTA to roadmap for the full picture */}
        <div className="mt-5 pt-4 border-t border-brand-200/60">
          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link to={currentCourseSlug ? `/roadmap?course=${currentCourseSlug}` : '/roadmap'}>
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              View full curriculum roadmap
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
