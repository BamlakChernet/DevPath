/**
 * DSAPage — DSA & LeetCode Journey
 *
 * Presents the 10 existing DSA topics in learning order with real
 * localStorage progress tracking and beginner-friendly LeetCode guidance.
 */

import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Circle,
  Clock,
  Code2,
  Lightbulb,
  PlayCircle,
} from 'lucide-react';
import { PageContainer, PageError, PageLoader } from '@/components/common';
import { Button, Progress } from '@/components/ui';
import { getDSATopicsOrdered } from '@/data/dsaTopics';
import { getDSAProgress } from '@/services/progressService';
import { useAuth } from '@/context/AuthContext';
import { cn } from '@/utils/cn';
import { DIFFICULTY_COLORS, formatDifficulty } from '@/utils/formatters';
import { PROGRESS_COLORS, PROGRESS_LABELS } from '@/utils/progressUtils';
import type { DSADifficulty } from '@/types/dsa.types';
import type { ProgressStatus, UserDSAProgress } from '@/types/progress.types';

const STATUS_ICON: Record<ProgressStatus, React.ElementType> = {
  not_started: Circle,
  started: PlayCircle,
  in_progress: PlayCircle,
  completed: CheckCircle2,
  needs_review: Clock,
};

const DIFFICULTY_FILTERS: { label: string; value: DSADifficulty | undefined }[] = [
  { label: 'All Levels', value: undefined },
  { label: 'Beginner', value: 'beginner' },
  { label: 'Intermediate', value: 'intermediate' },
  { label: 'Advanced', value: 'advanced' },
];

const LEETCODE_TIPS = [
  {
    title: 'What LeetCode is & when to start',
    body: 'LeetCode is a practice platform for algorithmic problem solving. Start after you are comfortable with loops, functions, arrays, and strings from Fundamentals of Programming.',
  },
  {
    title: 'Easy vs Medium vs Hard',
    body: 'Begin with Easy problems to build confidence and recognize patterns. Move to Medium once you can explain your approach clearly. Treat Hard problems as optional stretch practice.',
  },
  {
    title: 'How to approach a problem',
    body: 'Read the problem carefully, check input constraints, solve one example by hand, write a simple working solution first, then look for ways to optimize time and space.',
  },
  {
    title: 'Understanding over problem count',
    body: 'Use hints when stuck after ~20–30 minutes, study solutions to learn the pattern, and revisit problems you struggled with instead of chasing huge problem counts.',
  },
];

export default function DSAPage() {
  const topics = useMemo(() => getDSATopicsOrdered(), []);
  const [progressList, setProgressList] = useState<UserDSAProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [difficultyFilter, setDifficultyFilter] = useState<DSADifficulty | undefined>(undefined);
  const [guideOpen, setGuideOpen] = useState(true);
  const { isAuthenticated, isStaticMode } = useAuth();
  const canPersist = isStaticMode || isAuthenticated;

  useEffect(() => {
    if (!canPersist) {
      setProgressList([]);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    getDSAProgress()
      .then((data) => {
        if (!cancelled) setProgressList(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load DSA progress.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [canPersist]);

  const progressBySlug = useMemo(
    () => new Map(progressList.map((p) => [p.dsaTopicSlug, p])),
    [progressList],
  );

  const stats = useMemo(() => {
    const completed = progressList.filter((p) => p.status === 'completed').length;
    const inProgress = progressList.filter(
      (p) => p.status === 'in_progress' || p.status === 'started',
    ).length;
    const totalSolved = progressList.reduce((sum, p) => sum + p.problemsSolved, 0);
    const percentage = topics.length > 0 ? Math.round((completed / topics.length) * 100) : 0;
    return { completed, inProgress, totalSolved, percentage };
  }, [progressList, topics.length]);

  const filteredTopics = useMemo(
    () =>
      difficultyFilter ? topics.filter((t) => t.difficulty === difficultyFilter) : topics,
    [topics, difficultyFilter],
  );

  const nextRecommendedTopic = useMemo(
    () =>
      topics.find((t) => {
        const status = progressBySlug.get(t.slug)?.status ?? 'not_started';
        return status !== 'completed';
      }) ?? topics[0],
    [topics, progressBySlug],
  );

  if (loading) return <PageLoader message="Loading DSA journey…" />;
  if (error) return <PageError message={error} />;

  return (
    <PageContainer
      title="DSA & LeetCode Journey"
      description="A guided progression through Data Structures & Algorithms — connecting your university coursework to practical problem solving and technical interviews."
    >
      {/* Progress summary card */}
      <div className="mb-6 rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <h2 className="text-base font-bold text-foreground">Your DSA Progress</h2>
              <span className="text-xs text-muted-foreground">
                {stats.completed} of {topics.length} topics completed
                {stats.inProgress > 0 ? ` · ${stats.inProgress} active` : ''}
                {stats.totalSolved > 0 ? ` · ${stats.totalSolved} problems solved` : ''}
              </span>
            </div>
            <Progress value={stats.percentage} aria-label={`${stats.percentage}% DSA topics completed`} className="h-2.5 max-w-md" />
          </div>

          <div className="flex flex-wrap gap-2">
            {nextRecommendedTopic && (
              <Button asChild size="sm">
                <Link to={`/dsa/${nextRecommendedTopic.slug}`}>
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {stats.completed === 0 && stats.inProgress === 0
                    ? `Start: ${nextRecommendedTopic.name}`
                    : `Continue: ${nextRecommendedTopic.name}`}
                </Link>
              </Button>
            )}
            <Button asChild variant="outline" size="sm">
              <Link to="/courses/data-structures-algorithms">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                DSA Course
              </Link>
            </Button>
          </div>
        </div>
      </div>

      {/* Beginner LeetCode onboarding card */}
      <section className="mb-8 rounded-xl border border-blue-200 bg-blue-50/50 overflow-hidden" aria-labelledby="leetcode-guide-heading">
        <button
          type="button"
          onClick={() => setGuideOpen((o) => !o)}
          aria-expanded={guideOpen}
          className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-blue-50 transition-colors"
        >
          <div className="flex items-center gap-3">
            <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white" aria-hidden="true">
              <Lightbulb className="h-4 w-4" />
            </span>
            <div>
              <h2 id="leetcode-guide-heading" className="text-sm font-bold text-foreground sm:text-base">
                New to LeetCode? Start here
              </h2>
              <p className="text-xs text-muted-foreground">
                Focus on understanding patterns and consistency — not problem counts.
              </p>
            </div>
          </div>
          {guideOpen ? (
            <ChevronUp className="h-4 w-4 text-muted-foreground flex-shrink-0" aria-hidden="true" />
          ) : (
            <ChevronDown className="h-4 w-4 text-muted-foreground flex-shrink-0" aria-hidden="true" />
          )}
        </button>

        {guideOpen && (
          <div className="border-t border-blue-200/70 px-5 py-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {LEETCODE_TIPS.map((tip) => (
                <div key={tip.title} className="rounded-lg border border-blue-200/60 bg-white/80 p-4">
                  <h3 className="text-sm font-semibold text-foreground">{tip.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">{tip.body}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-xs text-muted-foreground">
              Note: Not every software engineering job requires heavy LeetCode interviews. It is a common preparation tool for many coding rounds, alongside strong projects and fundamentals.
            </p>
          </div>
        )}
      </section>

      {/* Difficulty filter bar */}
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {DIFFICULTY_FILTERS.map((f) => (
          <button
            key={f.label}
            type="button"
            onClick={() => setDifficultyFilter(f.value)}
            aria-pressed={difficultyFilter === f.value}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              difficultyFilter === f.value
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            {f.label}
          </button>
        ))}

        <span className="ml-auto text-xs text-muted-foreground">
          Showing {filteredTopics.length} of {topics.length} topics in recommended order
        </span>
      </div>

      {/* Ordered topic list */}
      <ol className="space-y-3" aria-label="DSA topic progression">
        {filteredTopics.map((topic) => {
          const progress = progressBySlug.get(topic.slug);
          const status: ProgressStatus = progress?.status ?? 'not_started';
          const StatusIcon = STATUS_ICON[status];

          return (
            <li key={topic.slug}>
              <Link
                to={`/dsa/${topic.slug}`}
                className="group flex flex-col gap-4 rounded-xl border border-border bg-card p-5 transition-all hover:border-brand-300 hover:shadow-sm sm:flex-row sm:items-start"
              >
                {/* Step number */}
                <span
                  className={cn(
                    'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full text-sm font-bold',
                    status === 'completed'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-brand-50 text-brand-700',
                  )}
                  aria-hidden="true"
                >
                  {topic.displayOrder}
                </span>

                {/* Body */}
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-base font-bold text-foreground group-hover:text-brand-700 transition-colors">
                      {topic.name}
                    </h3>
                    {topic.difficulty && (
                      <span
                        className={cn(
                          'inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium',
                          DIFFICULTY_COLORS[topic.difficulty],
                        )}
                      >
                        {formatDifficulty(topic.difficulty)}
                      </span>
                    )}
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-medium',
                        PROGRESS_COLORS[status],
                      )}
                    >
                      <StatusIcon className="h-3 w-3" aria-hidden="true" />
                      {PROGRESS_LABELS[status]}
                    </span>
                  </div>

                  {topic.description && (
                    <p className="text-sm leading-relaxed text-muted-foreground">
                      {topic.description}
                    </p>
                  )}

                  {/* Meta line */}
                  <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-muted-foreground">
                    <span>{topic.typicalProblems.length} example problems</span>
                    {topic.prerequisites && topic.prerequisites.length > 0 && (
                      <span>
                        Builds on: {topic.prerequisites.map((p) => p.name).join(', ')}
                      </span>
                    )}
                    {progress && progress.problemsSolved > 0 && (
                      <span className="font-medium text-foreground">
                        {progress.problemsSolved} solved
                      </span>
                    )}
                  </div>
                </div>

                {/* Action */}
                <div className="flex items-center gap-1 text-xs font-medium text-brand-600 group-hover:text-brand-700 sm:self-center flex-shrink-0">
                  Study topic
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </div>
              </Link>
            </li>
          );
        })}
      </ol>
    </PageContainer>
  );
}
