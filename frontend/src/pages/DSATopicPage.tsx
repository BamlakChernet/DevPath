/**
 * DSATopicPage — Individual DSA Topic Detail
 *
 * Loads topic data via dsaService.getDSATopic(slug) (API or static mode),
 * displays recommended learning resources, typical problems, prerequisites,
 * linked university courses, and tracks both problems attempted and solved.
 */

import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Clock,
  Code2,
  ExternalLink,
  Lightbulb,
  Minus,
  PlayCircle,
  Plus,
  Target,
} from 'lucide-react';
import { PageContainer, PageError, PageLoader } from '@/components/common';
import { Button, Separator } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { useDSA } from '@/hooks/useDSA';
import { getDSATopic } from '@/services/dsaService';
import { getDSAProgress, resetDSAProgress, updateDSAProgress } from '@/services/progressService';
import { cn } from '@/utils/cn';
import { DIFFICULTY_COLORS, formatDifficulty } from '@/utils/formatters';
import { PROGRESS_COLORS, PROGRESS_LABELS, nextProgressStatus } from '@/utils/progressUtils';
import type { DSATopic } from '@/types/dsa.types';
import type { ProgressStatus, UserDSAProgress } from '@/types/progress.types';

const STATUS_ICON: Record<ProgressStatus, React.ElementType> = {
  not_started: Circle,
  started: PlayCircle,
  in_progress: PlayCircle,
  completed: CheckCircle2,
  needs_review: Clock,
};

const NEXT_LABEL: Record<ProgressStatus, string> = {
  not_started: 'Start Topic',
  started: 'Mark In Progress',
  in_progress: 'Mark Completed',
  completed: 'Mark for Review',
  needs_review: 'Resume Topic',
};

export default function DSATopicPage() {
  const { slug } = useParams<{ slug: string }>();
  const { topics: allTopics } = useDSA();
  const { isAuthenticated, isStaticMode, loading: authLoading } = useAuth();
  const canPersist = isStaticMode || isAuthenticated;

  const [topic, setTopic] = useState<DSATopic | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [progress, setProgress] = useState<UserDSAProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);

  useEffect(() => {
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    setNotFound(false);

    Promise.all([
      getDSATopic(slug).catch(() => undefined),
      canPersist ? getDSAProgress().catch(() => []) : Promise.resolve([]),
    ])
      .then(([topicData, allProgress]) => {
        if (cancelled) return;
        if (!topicData) {
          setTopic(null);
          setNotFound(true);
        } else {
          setTopic(topicData);
          setProgress(allProgress.find((p) => p.dsaTopicSlug === slug) ?? null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug, canPersist]);

  const applyUpdate = useCallback(
    async (payload: Parameters<typeof updateDSAProgress>[1]) => {
      if (!slug || !canPersist) return;
      setUpdating(true);
      try {
        const updated = await updateDSAProgress(slug, payload);
        setProgress(updated);
      } finally {
        setUpdating(false);
      }
    },
    [slug, canPersist],
  );

  const handleReset = useCallback(async () => {
    if (!slug || !canPersist) return;
    setUpdating(true);
    try {
      await resetDSAProgress(slug);
      setProgress(null);
    } finally {
      setUpdating(false);
    }
  }, [slug, canPersist]);

  const handleCycleStatus = useCallback(() => {
    const current: ProgressStatus = progress?.status ?? 'not_started';
    const next = nextProgressStatus(current);
    void applyUpdate({ status: next, needsReview: next === 'needs_review' });
  }, [progress, applyUpdate]);

  const adjustSolved = useCallback(
    (delta: number) => {
      const currentSolved = progress?.problemsSolved ?? 0;
      const currentAttempted = progress?.problemsAttempted ?? 0;
      const nextSolved = Math.max(0, currentSolved + delta);
      const nextAttempted = Math.max(nextSolved, currentAttempted);
      void applyUpdate({
        problemsSolved: nextSolved,
        problemsAttempted: nextAttempted,
        status:
          delta > 0 && (!progress || progress.status === 'not_started')
            ? 'started'
            : progress?.status,
      });
    },
    [progress, applyUpdate],
  );

  const adjustAttempted = useCallback(
    (delta: number) => {
      const currentSolved = progress?.problemsSolved ?? 0;
      const currentAttempted = progress?.problemsAttempted ?? 0;
      const nextAttempted = Math.max(currentSolved, currentAttempted + delta);
      void applyUpdate({
        problemsAttempted: nextAttempted,
        problemsSolved: currentSolved,
        status:
          delta > 0 && (!progress || progress.status === 'not_started')
            ? 'started'
            : progress?.status,
      });
    },
    [progress, applyUpdate],
  );

  if (loading) return <PageLoader message="Loading DSA topic…" />;

  if (notFound || !topic) {
    return (
      <PageContainer
        title="DSA Topic Not Found"
        breadcrumbs={[
          { label: 'DSA', href: '/dsa' },
          { label: slug ?? 'Topic' },
        ]}
      >
        <PageError
          message={`We couldn't find a DSA topic with the slug "${slug}". Check the URL or browse all topics.`}
        />
        <div className="mt-4 text-center">
          <Button asChild variant="outline" size="sm">
            <Link to="/dsa">
              <Code2 className="h-4 w-4" aria-hidden="true" />
              Browse all DSA topics
            </Link>
          </Button>
        </div>
      </PageContainer>
    );
  }

  const status: ProgressStatus = progress?.status ?? 'not_started';
  const StatusIcon = STATUS_ICON[status];
  const currentIdx = allTopics.findIndex((t) => t.slug === topic.slug);
  const prevTopic = currentIdx > 0 ? allTopics[currentIdx - 1] : undefined;
  const nextTopic =
    currentIdx >= 0 && currentIdx < allTopics.length - 1 ? allTopics[currentIdx + 1] : undefined;

  return (
    <div className="space-y-8 pb-16">
      {/* Hero */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="h-1.5 w-full bg-blue-600" aria-hidden="true" />
        <div className="p-6 sm:p-8">
          <Link
            to="/dsa"
            className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All DSA Topics
          </Link>

          <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
            <div className="flex-1 min-w-0">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className="inline-flex rounded-full bg-brand-50 px-2.5 py-0.5 text-xs font-medium text-brand-700">
                  Step {topic.displayOrder} of {allTopics.length || 10}
                </span>
                {topic.difficulty && (
                  <span
                    className={cn(
                      'inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium',
                      DIFFICULTY_COLORS[topic.difficulty],
                    )}
                  >
                    {formatDifficulty(topic.difficulty)}
                  </span>
                )}
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {topic.name}
              </h1>

              {topic.description && (
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {topic.description}
                </p>
              )}
            </div>

            {/* Progress panel */}
            <div className="lg:w-72 flex-shrink-0 rounded-lg border border-border bg-background p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-medium text-foreground">Your Progress</span>
                <span
                  className={cn(
                    'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium',
                    PROGRESS_COLORS[status],
                  )}
                >
                  <StatusIcon className="h-3 w-3" aria-hidden="true" />
                  {PROGRESS_LABELS[status]}
                </span>
              </div>

              {authLoading ? (
                <div className="h-16 w-full animate-pulse rounded-md bg-muted" aria-label="Checking session…" />
              ) : canPersist ? (
                <>
                  {/* Problems attempted counter */}
                  <div className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2">
                    <span className="text-xs text-muted-foreground">Attempted</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustAttempted(-1)}
                        disabled={
                          updating ||
                          (progress?.problemsAttempted ?? 0) <= (progress?.problemsSolved ?? 0)
                        }
                        className="flex h-6 w-6 items-center justify-center rounded border border-border bg-background text-foreground hover:bg-muted disabled:opacity-40"
                        aria-label="Decrease problems attempted"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.5rem] text-center text-sm font-bold text-foreground">
                        {progress?.problemsAttempted ?? 0}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustAttempted(1)}
                        disabled={updating}
                        className="flex h-6 w-6 items-center justify-center rounded border border-border bg-background text-foreground hover:bg-muted disabled:opacity-40"
                        aria-label="Increase problems attempted"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Problems solved counter */}
                  <div className="flex items-center justify-between rounded-md bg-muted/50 px-3 py-2">
                    <span className="text-xs text-muted-foreground">Solved</span>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => adjustSolved(-1)}
                        disabled={updating || (progress?.problemsSolved ?? 0) === 0}
                        className="flex h-6 w-6 items-center justify-center rounded border border-border bg-background text-foreground hover:bg-muted disabled:opacity-40"
                        aria-label="Decrease problems solved"
                      >
                        <Minus className="h-3 w-3" aria-hidden="true" />
                      </button>
                      <span className="min-w-[1.5rem] text-center text-sm font-bold text-foreground">
                        {progress?.problemsSolved ?? 0}
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustSolved(1)}
                        disabled={updating}
                        className="flex h-6 w-6 items-center justify-center rounded border border-border bg-background text-foreground hover:bg-muted disabled:opacity-40"
                        aria-label="Increase problems solved"
                      >
                        <Plus className="h-3 w-3" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  <Button
                    onClick={handleCycleStatus}
                    disabled={updating}
                    size="sm"
                    className="w-full"
                    variant={status === 'completed' ? 'outline' : 'default'}
                  >
                    {updating ? 'Updating…' : NEXT_LABEL[status]}
                  </Button>

                  {status !== 'not_started' && (
                    <button
                      type="button"
                      onClick={() => void handleReset()}
                      disabled={updating}
                      className="w-full text-center text-xs text-muted-foreground hover:text-foreground transition-colors"
                    >
                      Reset to Not Started
                    </button>
                  )}
                </>
              ) : (
                <div className="space-y-2">
                  <Button asChild size="sm" className="w-full">
                    <Link to="/login" state={{ from: `/dsa/${topic.slug}` }}>
                      Sign in to save progress
                    </Link>
                  </Button>
                  <p className="text-center text-[11px] text-muted-foreground">
                    Track problems attempted and solved across sessions
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {topic.whyItMatters && (
            <section className="rounded-xl border border-brand-200 bg-brand-50/50 p-6" aria-labelledby="dsa-why-heading">
              <div className="mb-3 flex items-center gap-2.5">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-600 text-white" aria-hidden="true">
                  <Lightbulb className="h-4 w-4" />
                </span>
                <h2 id="dsa-why-heading" className="text-lg font-bold text-foreground">
                  Why it matters
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-foreground">{topic.whyItMatters}</p>
            </section>
          )}

          {topic.interviewRelevance && (
            <section aria-labelledby="dsa-interview-heading">
              <div className="mb-2 flex items-center gap-2">
                <Target className="h-5 w-5 text-orange-600" aria-hidden="true" />
                <h2 id="dsa-interview-heading" className="text-lg font-bold text-foreground">
                  Interview relevance
                </h2>
              </div>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {topic.interviewRelevance}
              </p>
            </section>
          )}

          <Separator />

          <section aria-labelledby="dsa-problems-heading">
            <h2 id="dsa-problems-heading" className="mb-3 text-lg font-bold text-foreground">
              Typical practice problems
            </h2>
            <p className="mb-4 text-xs text-muted-foreground">
              Practice these classic patterns on your preferred coding platform. Focus on explaining why the approach works.
            </p>
            <ol className="space-y-2.5">
              {topic.typicalProblems.map((problem, idx) => (
                <li
                  key={problem}
                  className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3 text-sm text-foreground"
                >
                  <span
                    className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold text-muted-foreground"
                    aria-hidden="true"
                  >
                    {idx + 1}
                  </span>
                  <span className="font-medium">{problem}</span>
                </li>
              ))}
            </ol>
          </section>

          {topic.resources && topic.resources.length > 0 && (
            <>
              <Separator />
              <section aria-labelledby="dsa-resources-heading">
                <h2 id="dsa-resources-heading" className="mb-3 text-lg font-bold text-foreground">
                  Recommended resources
                </h2>
                <ul className="space-y-2.5" role="list">
                  {topic.resources.map((resource) => (
                    <li key={resource.id}>
                      <a
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-start justify-between gap-3 rounded-xl border border-border bg-card p-4 hover:border-brand-300 hover:shadow-sm transition-all"
                      >
                        <div>
                          <p className="text-sm font-semibold text-foreground group-hover:text-brand-700">
                            {resource.title}
                          </p>
                          {resource.description && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {resource.description}
                            </p>
                          )}
                          {resource.isFree && (
                            <span className="mt-2 inline-flex rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-medium text-emerald-700">
                              Free
                            </span>
                          )}
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground flex-shrink-0 group-hover:text-brand-600" aria-hidden="true" />
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            </>
          )}
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="dsa-prereqs-heading">
            <h2 id="dsa-prereqs-heading" className="mb-3 text-base font-bold text-foreground">
              Prerequisite topics
            </h2>
            {topic.prerequisites && topic.prerequisites.length > 0 ? (
              <ul className="space-y-2" role="list">
                {topic.prerequisites.map((prereq) => (
                  <li key={prereq.slug}>
                    <Link
                      to={`/dsa/${prereq.slug}`}
                      className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground hover:border-brand-300 hover:bg-brand-50/40 transition-colors"
                    >
                      <span>{prereq.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-muted-foreground">
                No prior DSA topics required — this is a great starting point.
              </p>
            )}
          </section>

          {topic.relatedCourses && topic.relatedCourses.length > 0 && (
            <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="dsa-courses-heading">
              <div className="mb-3 flex items-center gap-2">
                <BookOpen className="h-4 w-4 text-brand-600" aria-hidden="true" />
                <h2 id="dsa-courses-heading" className="text-base font-bold text-foreground">
                  Related university courses
                </h2>
              </div>
              <ul className="space-y-2" role="list">
                {topic.relatedCourses.map((course) => (
                  <li key={course.slug}>
                    <Link
                      to={`/courses/${course.slug}`}
                      className="flex items-center justify-between rounded-lg border border-border bg-background px-3 py-2 text-sm text-foreground hover:border-brand-300 hover:bg-brand-50/40 transition-colors"
                    >
                      <span>{course.name}</span>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>

      <Separator />
      <nav
        className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
        aria-label="DSA topic progression navigation"
      >
        {prevTopic ? (
          <Link
            to={`/dsa/${prevTopic.slug}`}
            className="group flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 hover:border-brand-300 transition-colors"
          >
            <ArrowLeft className="h-4 w-4 text-muted-foreground group-hover:text-brand-600" aria-hidden="true" />
            <div>
              <p className="text-[11px] text-muted-foreground">Previous topic</p>
              <p className="text-sm font-semibold text-foreground group-hover:text-brand-700">
                {prevTopic.name}
              </p>
            </div>
          </Link>
        ) : (
          <span />
        )}

        {nextTopic && (
          <Link
            to={`/dsa/${nextTopic.slug}`}
            className="group flex items-center justify-end gap-3 rounded-xl border border-border bg-card px-4 py-3 text-right hover:border-brand-300 transition-colors"
          >
            <div>
              <p className="text-[11px] text-muted-foreground">Next topic</p>
              <p className="text-sm font-semibold text-foreground group-hover:text-brand-700">
                {nextTopic.name}
              </p>
            </div>
            <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-brand-600" aria-hidden="true" />
          </Link>
        )}
      </nav>
    </div>
  );
}
