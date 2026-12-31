/**
 * DashboardPage — Real Student Progress Dashboard
 *
 * - In backend API mode (VITE_USE_STATIC_DATA=false): loads authenticated
 *   student stats and recommendations from GET /api/v1/dashboard (PostgreSQL).
 * - In static demo mode (VITE_USE_STATIC_DATA=true): computes the same real
 *   statistics from localStorage with zero fake data.
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Layers,
  LogIn,
  Map as MapIcon,
} from 'lucide-react';
import { PageContainer, PageError, PageLoader } from '@/components/common';
import { Button, Progress } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { ALL_COURSES, getCourseBySlug } from '@/data/courses';
import { getPrerequisites } from '@/data/courseRelationships';
import { getDSATopicsOrdered } from '@/data/dsaTopics';
import { getDashboardData, type DashboardResponse } from '@/services/dashboardService';
import {
  getCourseProgress,
  getDSAProgress,
  getProgressSummary,
} from '@/services/progressService';
import { cn } from '@/utils/cn';
import { formatDate, formatYear } from '@/utils/formatters';
import { PROGRESS_COLORS, PROGRESS_LABELS } from '@/utils/progressUtils';
import type { Course } from '@/types/course.types';
import type { ProgressSummary, UserCourseProgress, UserDSAProgress } from '@/types/progress.types';

export default function DashboardPage() {
  const { user, isAuthenticated, isStaticMode, loading: authLoading } = useAuth();

  const [apiDashboard, setApiDashboard] = useState<DashboardResponse | null>(null);
  const [summary, setSummary] = useState<ProgressSummary | null>(null);
  const [courseProgress, setCourseProgress] = useState<UserCourseProgress[]>([]);
  const [dsaProgress, setDsaProgress] = useState<UserDSAProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (authLoading) return;

    if (!isStaticMode && !isAuthenticated) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    if (!isStaticMode && isAuthenticated) {
      getDashboardData()
        .then((data) => {
          if (cancelled) return;
          setApiDashboard(data);
          setSummary(data.summary);
          setCourseProgress(data.courseProgress);
          setDsaProgress(data.dsaProgress);
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : 'Failed to load dashboard data.');
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    } else {
      Promise.all([getProgressSummary(), getCourseProgress(), getDSAProgress()])
        .then(([sum, cp, dp]) => {
          if (cancelled) return;
          setSummary(sum);
          setCourseProgress(cp);
          setDsaProgress(dp);
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : 'Failed to load dashboard data.');
          }
        })
        .finally(() => {
          if (!cancelled) setLoading(false);
        });
    }

    return () => {
      cancelled = true;
    };
  }, [isStaticMode, isAuthenticated, authLoading]);

  const dsaTopics = useMemo(() => getDSATopicsOrdered(), []);

  const progressBySlug = useMemo(
    () => new Map(courseProgress.map((p) => [p.courseSlug, p])),
    [courseProgress],
  );

  const hasActivity = useMemo(
    () =>
      courseProgress.some((p) => p.status !== 'not_started') ||
      dsaProgress.some((p) => p.status !== 'not_started' || p.problemsSolved > 0) ||
      summary !== null && summary.skills.acquired > 0,
    [courseProgress, dsaProgress, summary],
  );

  const activeCourses = useMemo(
    () =>
      courseProgress
        .filter((p) => p.status !== 'not_started')
        .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()),
    [courseProgress],
  );

  const needsReviewCount = useMemo(
    () =>
      apiDashboard
        ? apiDashboard.needsReviewCount
        : courseProgress.filter((p) => p.status === 'needs_review').length,
    [apiDashboard, courseProgress],
  );

  const totalProblemsSolved = useMemo(
    () =>
      apiDashboard
        ? apiDashboard.totalProblemsSolved
        : dsaProgress.reduce((sum, p) => sum + p.problemsSolved, 0),
    [apiDashboard, dsaProgress],
  );

  const yearBreakdown = useMemo(() => {
    if (apiDashboard) return apiDashboard.yearBreakdown;
    const years = Array.from(
      new Set(ALL_COURSES.map((c) => c.academicYear).filter((y): y is number => y !== undefined)),
    ).sort((a, b) => a - b);

    return years.map((yr) => {
      const courses = ALL_COURSES.filter((c) => c.academicYear === yr);
      const completed = courses.filter(
        (c) => progressBySlug.get(c.slug)?.status === 'completed',
      ).length;
      const active = courses.filter((c) => {
        const st = progressBySlug.get(c.slug)?.status;
        return st === 'started' || st === 'in_progress' || st === 'needs_review';
      }).length;
      const percentage = courses.length > 0 ? Math.round((completed / courses.length) * 100) : 0;
      return { year: yr, total: courses.length, completed, active, percentage };
    });
  }, [apiDashboard, progressBySlug]);

  const suggestedCourses = useMemo(() => {
    if (apiDashboard) return apiDashboard.suggestedCourses;

    const completedSet = new Set(
      courseProgress.filter((p) => p.status === 'completed').map((p) => p.courseSlug),
    );
    const notCompleted = ALL_COURSES.filter((c) => !completedSet.has(c.slug));

    const ready = notCompleted.filter((course) => {
      const status = progressBySlug.get(course.slug)?.status ?? 'not_started';
      if (status === 'in_progress' || status === 'started' || status === 'needs_review') {
        return false;
      }
      const prereqs = getPrerequisites(course.slug);
      return prereqs.length > 0 && prereqs.every((p) => completedSet.has(p));
    });

    if (ready.length > 0) return ready.slice(0, 3);

    const starters = ['fundamentals-of-programming', 'database', 'data-structures-algorithms']
      .map((slug) => getCourseBySlug(slug))
      .filter((c): c is Course => !!c && !completedSet.has(c.slug));

    return starters.length > 0 ? starters : notCompleted.slice(0, 3);
  }, [apiDashboard, courseProgress, progressBySlug]);

  const nextDSATopic = useMemo(() => {
    if (apiDashboard) return apiDashboard.nextDSATopic;
    const dsaMap = new Map(dsaProgress.map((p) => [p.dsaTopicSlug, p.status]));
    return dsaTopics.find((t) => dsaMap.get(t.slug) !== 'completed') ?? dsaTopics[0];
  }, [apiDashboard, dsaProgress, dsaTopics]);

  if (authLoading || loading) return <PageLoader message="Loading your dashboard…" />;

  // Friendly sign-in wall when backend API mode is active and user is logged out
  if (!isStaticMode && !isAuthenticated) {
    return (
      <PageContainer
        title="Your Dashboard"
        description="Sign in to track your course progress, DSA topics, and personalized next steps."
      >
        <div className="mx-auto max-w-lg rounded-xl border border-border bg-card p-8 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50 text-brand-600" aria-hidden="true">
            <LogIn className="h-6 w-6" />
          </div>
          <h2 className="text-lg font-bold text-foreground">Sign in to view your progress</h2>
          <p className="text-sm text-muted-foreground">
            Your course completion, review items, and DSA problems solved are securely stored in your DevPath account.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Button asChild>
              <Link to="/login" state={{ from: '/dashboard' }}>Sign In</Link>
            </Button>
            <Button asChild variant="outline">
              <Link to="/register">Create Account</Link>
            </Button>
          </div>
        </div>
      </PageContainer>
    );
  }

  if (error || !summary) return <PageError message={error ?? 'Failed to load dashboard.'} />;

  return (
    <PageContainer
      title={user ? `Welcome back, ${user.name.split(' ')[0]}` : 'Your Dashboard'}
      description={
        isStaticMode
          ? 'Track your progress across university courses, skills, and DSA preparation — saved on this device.'
          : 'Your progress across university courses, skills, and DSA preparation — synced to your account.'
      }
    >
      {/* Getting started banner when no activity yet */}
      {!hasActivity && (
        <div className="mb-8 rounded-xl border border-brand-200 bg-gradient-to-br from-brand-50 to-violet-50/40 p-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3">
              <span
                className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white"
                aria-hidden="true"
              >
                <Compass className="h-5 w-5" />
              </span>
              <div>
                <h2 className="text-base font-bold text-foreground">
                  No progress tracked yet
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  Open any course or DSA topic and update your status — your progress will appear here automatically.
                </p>
              </div>
            </div>
            <div className="flex flex-wrap gap-2 flex-shrink-0">
              <Button asChild size="sm">
                <Link to="/courses">
                  <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                  Explore Courses
                </Link>
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/onboarding">Quick Start</Link>
              </Button>
            </div>
          </div>
        </div>
      )}

      {/* Top stats grid — matches unified overall = avg(courses%, skills%, dsa%) */}
      <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">Courses Completed</span>
            <CheckCircle2 className="h-4 w-4 text-green-600" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-foreground">
            {summary.courses.completed}
            <span className="text-sm font-normal text-muted-foreground">
              {' '}
              / {summary.courses.total}
            </span>
          </p>
          <Progress value={summary.courses.percentage} aria-label="Course completion percentage" className="mt-3 h-2" />
          <p className="mt-1.5 text-xs text-muted-foreground">
            {summary.courses.percentage}% · {summary.courses.inProgress + summary.courses.started} active
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">Skills Progress</span>
            <Layers className="h-4 w-4 text-violet-600" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-foreground">
            {summary.skills.acquired}
            <span className="text-sm font-normal text-muted-foreground">
              {' '}
              / {summary.skills.total}
            </span>
          </p>
          <Progress value={summary.skills.percentage} aria-label="Skill completion percentage" className="mt-3 h-2" />
          <p className="mt-1.5 text-xs text-muted-foreground">
            <Link to="/skills" className="hover:text-brand-600 hover:underline">
              {summary.skills.percentage}% · Open Skills Explorer
            </Link>
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">Needs Review</span>
            <Clock className="h-4 w-4 text-pink-600" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-foreground">{needsReviewCount}</p>
          <p className="mt-3 text-xs text-muted-foreground">
            {needsReviewCount === 0
              ? 'No courses flagged for review'
              : `${needsReviewCount} course${needsReviewCount === 1 ? '' : 's'} marked to revisit`}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-card p-5">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-muted-foreground">DSA Progress</span>
            <Code2 className="h-4 w-4 text-brand-600" aria-hidden="true" />
          </div>
          <p className="text-2xl font-bold text-foreground">
            {summary.dsa.completed}
            <span className="text-sm font-normal text-muted-foreground">
              {' '}
              / {summary.dsa.total}
            </span>
          </p>
          <Progress value={summary.dsa.percentage} aria-label="DSA completion percentage" className="mt-3 h-2" />
          <p className="mt-1.5 text-xs text-muted-foreground">
            {totalProblemsSolved} problem{totalProblemsSolved === 1 ? '' : 's'} solved · {summary.overall}% overall
          </p>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* Progress by academic year */}
          <section className="rounded-xl border border-border bg-card p-6" aria-labelledby="year-progress-heading">
            <div className="mb-4 flex items-center justify-between">
              <h2 id="year-progress-heading" className="text-lg font-bold text-foreground">
                Progress by academic year
              </h2>
              <Link
                to="/roadmap"
                className="inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
              >
                View roadmap
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
            <div className="space-y-4">
              {yearBreakdown.map((item) => (
                <div key={item.year}>
                  <div className="mb-1.5 flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{formatYear(item.year)}</span>
                    <span className="text-xs text-muted-foreground">
                      {item.completed} / {item.total} completed
                      {item.active > 0 ? ` · ${item.active} active` : ''}
                    </span>
                  </div>
                  <Progress
                    value={item.percentage}
                    aria-label={`${formatYear(item.year)} ${item.percentage}% completed`}
                    className="h-2.5"
                  />
                </div>
              ))}
            </div>
          </section>

          {/* Recently updated courses */}
          <section className="rounded-xl border border-border bg-card p-6" aria-labelledby="recent-courses-heading">
            <h2 id="recent-courses-heading" className="mb-4 text-lg font-bold text-foreground">
              Tracked courses
            </h2>

            {activeCourses.length === 0 ? (
              <div className="rounded-lg border border-dashed border-border bg-muted/20 p-6 text-center">
                <p className="text-sm text-muted-foreground">
                  You haven&apos;t started tracking any courses yet.
                </p>
                <Button asChild variant="outline" size="sm" className="mt-3">
                  <Link to="/courses">Browse courses</Link>
                </Button>
              </div>
            ) : (
              <ul className="space-y-2.5" role="list">
                {activeCourses.map((item) => {
                  const course = getCourseBySlug(item.courseSlug);
                  if (!course) return null;
                  return (
                    <li key={item.courseSlug}>
                      <Link
                        to={`/courses/${course.slug}`}
                        className="group flex flex-col gap-2 rounded-lg border border-border bg-background px-4 py-3 hover:border-brand-300 hover:bg-brand-50/30 transition-colors sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-foreground group-hover:text-brand-700 truncate">
                            {course.name}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {course.academicYear ? `Year ${course.academicYear} · ` : ''}
                            Updated {formatDate(item.updatedAt)}
                          </p>
                        </div>
                        <div className="flex items-center gap-3 flex-shrink-0">
                          <span className="text-xs font-medium text-muted-foreground">
                            {item.progressPercentage}%
                          </span>
                          <span
                            className={cn(
                              'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                              PROGRESS_COLORS[item.status],
                            )}
                          >
                            {PROGRESS_LABELS[item.status]}
                          </span>
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            )}
          </section>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <section className="rounded-xl border border-brand-200 bg-brand-50/50 p-5" aria-labelledby="next-steps-heading">
            <h2 id="next-steps-heading" className="mb-1 text-base font-bold text-foreground">
              Suggested next steps
            </h2>
            <p className="mb-4 text-xs text-muted-foreground">
              Based on your current progress and course prerequisites.
            </p>

            <ul className="space-y-2.5" role="list">
              {suggestedCourses.map((course) => (
                <li key={course.slug}>
                  <Link
                    to={`/courses/${course.slug}`}
                    className="group flex items-center justify-between rounded-lg border border-brand-200/70 bg-white px-3.5 py-2.5 hover:border-brand-400 transition-colors"
                  >
                    <div className="min-w-0 pr-2">
                      <p className="text-sm font-semibold text-foreground group-hover:text-brand-700 truncate">
                        {course.name}
                      </p>
                      {course.academicYear && (
                        <p className="text-[11px] text-muted-foreground">
                          Year {course.academicYear}
                        </p>
                      )}
                    </div>
                    <ArrowRight className="h-3.5 w-3.5 flex-shrink-0 text-muted-foreground group-hover:text-brand-600" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>

            {nextDSATopic && (
              <div className="mt-4 pt-4 border-t border-brand-200/70">
                <p className="mb-2 text-xs font-medium text-muted-foreground">Next DSA topic</p>
                <Link
                  to={`/dsa/${nextDSATopic.slug}`}
                  className="group flex items-center justify-between rounded-lg border border-blue-200 bg-blue-50 px-3.5 py-2.5 hover:border-blue-400 transition-colors"
                >
                  <span className="text-sm font-semibold text-foreground group-hover:text-blue-700">
                    {nextDSATopic.displayOrder}. {nextDSATopic.name}
                  </span>
                  <Code2 className="h-4 w-4 text-blue-600 flex-shrink-0" aria-hidden="true" />
                </Link>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-border bg-card p-5 space-y-2.5" aria-labelledby="quick-links-heading">
            <h2 id="quick-links-heading" className="mb-2 text-sm font-bold text-foreground">
              Explore DevPath
            </h2>
            <Button asChild variant="outline" size="sm" className="w-full justify-start">
              <Link to="/roadmap">
                <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                Curriculum Roadmap
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="w-full justify-start">
              <Link to="/careers">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                Career Paths
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="w-full justify-start">
              <Link to="/skills">
                <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                Skills Explorer
              </Link>
            </Button>
            <Button asChild variant="outline" size="sm" className="w-full justify-start">
              <Link to="/dsa">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                DSA &amp; LeetCode Guide
              </Link>
            </Button>
          </section>
        </div>
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        {isStaticMode
          ? 'Progress is stored locally on this device.'
          : 'Progress is saved securely to your DevPath account.'}
      </p>
    </PageContainer>
  );
}
