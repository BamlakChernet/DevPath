import { ArrowUpRight, CalendarDays, GitFork, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Badge, Button, Card, CardContent, CardFooter, CardHeader, CardTitle, Progress } from '@/components/ui';
import { cn } from '@/utils/cn';
import {
  formatCategory,
  formatDifficulty,
  formatInterviewRelevance,
  formatYear,
} from '@/utils/formatters';
import type { CourseSummary } from '@/types/course.types';
import type { ProgressStatus, UserCourseProgress } from '@/types/progress.types';

interface CourseCardProps {
  course: CourseSummary;
  relationshipCount?: number;
  progress?: UserCourseProgress;
}

const PROGRESS_LABELS: Record<ProgressStatus, string> = {
  not_started: 'Not Started',
  started: 'Started',
  in_progress: 'In Progress',
  completed: 'Completed',
  needs_review: 'Needs Review',
};

const PROGRESS_BADGE_VARIANTS: Record<
  ProgressStatus,
  'not-started' | 'started' | 'in-progress' | 'completed' | 'needs-review'
> = {
  not_started: 'not-started',
  started: 'started',
  in_progress: 'in-progress',
  completed: 'completed',
  needs_review: 'needs-review',
};

/**
 * Reusable summary card for a course in the explorer and future recommendations.
 */
export function CourseCard({ course, relationshipCount, progress }: CourseCardProps) {
  const isPriorityCourse = course.isPriority === true;

  return (
    <Card
      className={cn(
        'card-hover flex h-full flex-col overflow-hidden',
        isPriorityCourse && 'border-brand-200 shadow-brand-100/60',
      )}
    >
      <CardHeader className="space-y-3 p-5 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {course.academicYear && (
            <Badge variant="outline" className="gap-1">
              <CalendarDays className="h-3 w-3" aria-hidden="true" />
              {formatYear(course.academicYear)}
            </Badge>
          )}
          {course.category && <Badge variant={course.category}>{formatCategory(course.category)}</Badge>}
          {isPriorityCourse && (
            <Badge variant="default" className="gap-1">
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured
            </Badge>
          )}
        </div>

        <CardTitle className="text-xl">
          <Link
            to={'/courses/' + course.slug}
            className="rounded-sm transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
          >
            {course.name}
          </Link>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-4 p-5 pt-0">
        {course.shortDescription && (
          <p className="text-sm leading-relaxed text-muted-foreground">{course.shortDescription}</p>
        )}

        <div className="flex flex-wrap gap-2">
          {course.difficulty && (
            <Badge variant="outline">Level: {formatDifficulty(course.difficulty)}</Badge>
          )}
          {course.interviewRelevanceLevel && (
            <Badge variant={course.interviewRelevanceLevel}>
              Interview: {formatInterviewRelevance(course.interviewRelevanceLevel)}
            </Badge>
          )}
        </div>

        {relationshipCount !== undefined && (
          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
            <GitFork className="h-3.5 w-3.5 text-brand-600" aria-hidden="true" />
            <span>
              {relationshipCount} {relationshipCount === 1 ? 'course connection' : 'course connections'}
            </span>
          </div>
        )}

        {progress && (
          <div className="mt-auto rounded-md bg-muted/60 p-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-foreground">Your progress</span>
              <Badge variant={PROGRESS_BADGE_VARIANTS[progress.status]}>
                {PROGRESS_LABELS[progress.status]}
              </Badge>
            </div>
            <div className="mt-2 flex items-center gap-2">
              <Progress
                value={progress.progressPercentage}
                aria-label={course.name + ' progress: ' + progress.progressPercentage + '%'}
              />
              <span className="min-w-8 text-right text-xs text-muted-foreground">
                {progress.progressPercentage}%
              </span>
            </div>
          </div>
        )}
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button asChild variant="outline" className="w-full">
          <Link to={'/courses/' + course.slug}>
            Explore Course
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}
