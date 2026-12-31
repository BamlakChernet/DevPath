/**
 * CourseHero — Section 1
 * Course name, metadata, description, and progress action.
 */

import { Link } from 'react-router-dom';
import { BookOpen, ArrowLeft, CheckCircle2, PlayCircle, Clock, Circle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/utils/cn';
import {
  formatCategory,
  formatYear,
  formatInterviewRelevance,
  INTERVIEW_RELEVANCE_COLORS,
  CATEGORY_COLORS,
} from '@/utils/formatters';
import { PROGRESS_LABELS, PROGRESS_COLORS, statusToPercentage } from '@/utils/progressUtils';
import { useAuth } from '@/context/AuthContext';
import type { Course } from '@/types/course.types';
import type { ProgressStatus, UserCourseProgress } from '@/types/progress.types';

interface CourseHeroProps {
  course: Course;
  progress: UserCourseProgress | null;
  updating: boolean;
  onCycleProgress: () => void;
  onSetStatus?: (status: ProgressStatus) => void;
}

const STATUS_ICONS = {
  not_started: Circle,
  started: PlayCircle,
  in_progress: PlayCircle,
  completed: CheckCircle2,
  needs_review: Clock,
};

const NEXT_ACTION_LABEL: Record<string, string> = {
  not_started: 'Start Course',
  started: 'Mark In Progress',
  in_progress: 'Mark as Complete',
  completed: 'Mark for Review',
  needs_review: 'Resume Course',
};

export function CourseHero({ course, progress, updating, onCycleProgress, onSetStatus }: CourseHeroProps) {
  const { isAuthenticated, isStaticMode, loading: authLoading } = useAuth();
  const canTrack = isStaticMode || isAuthenticated;
  const status = progress?.status ?? 'not_started';
  const percentage = progress?.progressPercentage ?? statusToPercentage(status);
  const StatusIcon = STATUS_ICONS[status];
  const progressColorClass = PROGRESS_COLORS[status];
  const nextActionLabel = NEXT_ACTION_LABEL[status];

  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Top accent bar — color coded by category */}
      <div
        className={cn(
          'h-1.5 w-full',
          course.category === 'foundation' && 'bg-violet-500',
          course.category === 'core' && 'bg-blue-500',
          course.category === 'advanced' && 'bg-emerald-500',
          course.category === 'elective' && 'bg-slate-400',
          !course.category && 'bg-brand-600',
        )}
        aria-hidden="true"
      />

      <div className="p-6 sm:p-8">
        {/* Back link */}
        <div className="mb-5">
          <Link
            to="/courses"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Courses
          </Link>
        </div>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          {/* Left — course info */}
          <div className="flex-1 min-w-0">
            {/* Metadata badges */}
            <div className="flex flex-wrap items-center gap-2 mb-3">
              {course.academicYear && (
                <Badge variant="outline" className="text-xs">
                  {formatYear(course.academicYear)}
                </Badge>
              )}
              {course.category && (
                <span
                  className={cn(
                    'inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium',
                    CATEGORY_COLORS[course.category],
                  )}
                >
                  {formatCategory(course.category)}
                </span>
              )}
              {course.interviewRelevanceLevel && (
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium',
                    INTERVIEW_RELEVANCE_COLORS[course.interviewRelevanceLevel],
                  )}
                >
                  <span aria-hidden="true">🎯</span>
                  Interview: {formatInterviewRelevance(course.interviewRelevanceLevel)}
                </span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl mb-3">
              {course.name}
            </h1>

            {/* Description */}
            {course.description && (
              <p className="text-muted-foreground leading-relaxed max-w-2xl text-base">
                {course.description}
              </p>
            )}
          </div>

          {/* Right — progress card */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="rounded-lg border border-border bg-background p-5">
              <div className="flex items-center justify-between mb-3">
                <p className="text-sm font-medium text-foreground">Your Progress</p>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
                    progressColorClass,
                  )}
                >
                  <StatusIcon className="h-3 w-3" aria-hidden="true" />
                  {PROGRESS_LABELS[status]}
                </span>
              </div>

              <div className="mb-4">
                <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                  <span>Completion</span>
                  <span>{percentage}%</span>
                </div>
                <Progress
                  value={percentage}
                  aria-label={`${percentage}% complete`}
                  className="h-2"
                />
              </div>

              {authLoading ? (
                <div className="h-9 w-full animate-pulse rounded-md bg-muted" aria-label="Checking session…" />
              ) : canTrack ? (
                <>
                  <Button
                    onClick={onCycleProgress}
                    disabled={updating}
                    className="w-full"
                    size="sm"
                    variant={status === 'completed' ? 'outline' : 'default'}
                  >
                    <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                    {updating ? 'Updating…' : nextActionLabel}
                  </Button>

                  {status !== 'not_started' && onSetStatus && (
                    <button
                      type="button"
                      onClick={() => onSetStatus('not_started')}
                      disabled={updating}
                      className="mt-2.5 w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors disabled:opacity-50"
                    >
                      Reset to Not Started
                    </button>
                  )}
                </>
              ) : (
                <div className="space-y-2">
                  <Button asChild className="w-full" size="sm">
                    <Link to="/login" state={{ from: `/courses/${course.slug}` }}>
                      Sign in to save progress
                    </Link>
                  </Button>
                  <p className="text-center text-[11px] text-muted-foreground">
                    Progress syncs to your account
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
