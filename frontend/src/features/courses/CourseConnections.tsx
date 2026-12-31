/**
 * CourseConnections — Section 6
 * How this course connects to others — prerequisites, leads-to, related.
 * Does NOT build the full roadmap (that's Phase 6).
 */

import { Link } from 'react-router-dom';
import { ArrowRight, ArrowLeft, GitBranch } from 'lucide-react';
import { cn } from '@/utils/cn';
import { CATEGORY_COLORS, formatCategory, formatYear } from '@/utils/formatters';
import type { CourseSummary } from '@/types/course.types';
import type { CourseRelationshipGroups } from '@/hooks/useCourseDetail';

interface CourseConnectionsProps {
  relationships: CourseRelationshipGroups;
  courseName: string;
  courseSlug?: string;
}

interface ConnectionGroupProps {
  label: string;
  description: string;
  courses: CourseSummary[];
  icon: React.ReactNode;
  accentClass: string;
}

function ConnectionGroup({ label, description, courses, icon, accentClass }: ConnectionGroupProps) {
  if (courses.length === 0) return null;

  return (
    <div>
      <div className="flex items-center gap-2 mb-2">
        <span className={cn('flex h-6 w-6 items-center justify-center rounded-md', accentClass)} aria-hidden="true">
          {icon}
        </span>
        <div>
          <p className="text-sm font-semibold text-foreground">{label}</p>
          <p className="text-xs text-muted-foreground">{description}</p>
        </div>
      </div>

      <ul className="space-y-2 pl-8" role="list">
        {courses.map((course) => (
          <li key={course.slug}>
            <Link
              to={`/courses/${course.slug}`}
              className="group flex items-center justify-between rounded-lg border border-border bg-background px-4 py-2.5 hover:border-brand-300 hover:bg-brand-50/40 transition-colors"
              aria-label={`Go to ${course.name}`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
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
                <span className="text-sm font-medium text-foreground truncate group-hover:text-brand-700 transition-colors">
                  {course.name}
                </span>
                {course.academicYear && (
                  <span className="hidden md:inline text-xs text-muted-foreground flex-shrink-0">
                    {formatYear(course.academicYear)}
                  </span>
                )}
              </div>
              <ArrowRight
                className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground/50 group-hover:text-brand-600 transition-colors ml-2"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function CourseConnections({ relationships, courseName, courseSlug }: CourseConnectionsProps) {
  const hasAny =
    relationships.prerequisites.length > 0 ||
    relationships.buildsOn.length > 0 ||
    relationships.leadsTo.length > 0 ||
    relationships.relatedTo.length > 0;

  return (
    <section aria-labelledby="connections-heading">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            id="connections-heading"
            className="text-xl font-bold tracking-tight text-foreground"
          >
            Course connections
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            What to know before, and what this unlocks after
          </p>
        </div>
        <Link
          to={courseSlug ? `/roadmap?course=${courseSlug}` : '/roadmap'}
          className="hidden sm:inline-flex items-center gap-1.5 text-xs text-brand-600 hover:text-brand-700 font-medium transition-colors"
          aria-label="View full curriculum roadmap"
        >
          <GitBranch className="h-3.5 w-3.5" aria-hidden="true" />
          Full roadmap
        </Link>
      </div>

      {!hasAny ? (
        <div className="rounded-lg border border-dashed border-border bg-muted/20 px-6 py-8 text-center">
          <p className="text-sm text-muted-foreground">
            Course relationship data for <strong>{courseName}</strong> is being developed.
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-border bg-card divide-y divide-border">
          <div className="p-5 sm:p-6 space-y-5">
            <ConnectionGroup
              label="Prerequisites"
              description="Know these before starting"
              courses={relationships.prerequisites}
              icon={<ArrowLeft className="h-3.5 w-3.5 text-violet-700" />}
              accentClass="bg-violet-100"
            />
            <ConnectionGroup
              label="Builds on"
              description="These courses deepen your foundation"
              courses={relationships.buildsOn}
              icon={<ArrowLeft className="h-3.5 w-3.5 text-blue-700" />}
              accentClass="bg-blue-100"
            />
            <ConnectionGroup
              label="Leads to"
              description="Where this course takes you next"
              courses={relationships.leadsTo}
              icon={<ArrowRight className="h-3.5 w-3.5 text-emerald-700" />}
              accentClass="bg-emerald-100"
            />
            <ConnectionGroup
              label="Related courses"
              description="Conceptually connected"
              courses={relationships.relatedTo}
              icon={<GitBranch className="h-3.5 w-3.5 text-slate-600" />}
              accentClass="bg-slate-100"
            />
          </div>
        </div>
      )}
    </section>
  );
}
