/**
 * SkillsPage — Student Skills Explorer
 *
 * Browse all 20 Software Engineering core skills, see linked courses and
 * career paths, filter by category or search, and track real 5-state skill
 * progress synced to the backend (or localStorage in static demo mode).
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  CheckCircle2,
  Circle,
  Clock,
  Layers,
  PlayCircle,
  Search,
  X,
} from 'lucide-react';
import { EmptyState, PageContainer, PageError, PageLoader } from '@/components/common';
import { Button, Progress } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { getCareerSlugsForSkill, getCourseSlugsForSkill } from '@/data/careerSkillsMap';
import { getCareerBySlug } from '@/data/careers';
import { getCourseBySlug } from '@/data/courses';
import { useSkills } from '@/hooks/useSkills';
import {
  getSkillProgress,
  nextProgressStatus,
  resetSkillProgress,
  updateSkillProgress,
} from '@/services/progressService';
import { cn } from '@/utils/cn';
import { PROGRESS_COLORS, PROGRESS_LABELS, statusToPercentage } from '@/utils/progressUtils';
import type { ProgressStatus, UserSkillProgress } from '@/types/progress.types';
import type { SkillCategory } from '@/types/skill.types';

const STATUS_ICON: Record<ProgressStatus, React.ElementType> = {
  not_started: Circle,
  started: PlayCircle,
  in_progress: PlayCircle,
  completed: CheckCircle2,
  needs_review: Clock,
};

const NEXT_LABEL: Record<ProgressStatus, string> = {
  not_started: 'Start Skill',
  started: 'Mark In Progress',
  in_progress: 'Mark Completed',
  completed: 'Mark for Review',
  needs_review: 'Resume Skill',
};

const CATEGORY_LABELS: Record<SkillCategory, string> = {
  programming: 'Programming',
  dsa: 'DSA',
  database: 'Database',
  systems: 'Systems',
  web: 'Web',
  cloud: 'Cloud',
  tools: 'Tools',
  testing: 'Testing',
  devops: 'DevOps',
  design: 'Design',
  'soft-skills': 'Soft Skills',
};

export default function SkillsPage() {
  const { isAuthenticated, isStaticMode, loading: authLoading } = useAuth();
  const canPersist = isStaticMode || isAuthenticated;

  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | undefined>(undefined);
  const [search, setSearch] = useState('');
  const { skills, loading, error } = useSkills();
  const [progressList, setProgressList] = useState<UserSkillProgress[]>([]);
  const [updatingSlug, setUpdatingSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!canPersist) {
      setProgressList([]);
      return;
    }
    let cancelled = false;
    getSkillProgress()
      .then((data) => {
        if (!cancelled) setProgressList(data);
      })
      .catch(() => {
        if (!cancelled) setProgressList([]);
      });
    return () => {
      cancelled = true;
    };
  }, [canPersist]);

  const progressMap = useMemo(
    () => new Map(progressList.map((p) => [p.skillSlug, p])),
    [progressList],
  );

  const categories = useMemo(
    () =>
      Array.from(
        new Set(skills.map((s) => s.category).filter((c): c is SkillCategory => Boolean(c))),
      ),
    [skills],
  );

  const filteredSkills = useMemo(() => {
    const q = search.trim().toLowerCase();
    return skills.filter((skill) => {
      if (selectedCategory && skill.category !== selectedCategory) return false;
      if (!q) return true;
      return `${skill.name} ${skill.description ?? ''} ${skill.category ?? ''}`
        .toLowerCase()
        .includes(q);
    });
  }, [skills, selectedCategory, search]);

  const stats = useMemo(() => {
    const completed = progressList.filter((p) => p.status === 'completed').length;
    const active = progressList.filter(
      (p) => p.status === 'started' || p.status === 'in_progress' || p.status === 'needs_review',
    ).length;
    const percentage = skills.length > 0 ? Math.round((completed / skills.length) * 100) : 0;
    return { completed, active, percentage };
  }, [progressList, skills.length]);

  const handleCycle = useCallback(
    async (slug: string) => {
      if (!canPersist) return;
      const current: ProgressStatus = progressMap.get(slug)?.status ?? 'not_started';
      const next = nextProgressStatus(current);
      setUpdatingSlug(slug);
      try {
        const updated = await updateSkillProgress(slug, {
          status: next,
          progressPercentage: statusToPercentage(next),
        });
        setProgressList((prev) => {
          const rest = prev.filter((p) => p.skillSlug !== slug);
          return [...rest, updated];
        });
      } finally {
        setUpdatingSlug(null);
      }
    },
    [canPersist, progressMap],
  );

  const handleReset = useCallback(
    async (slug: string) => {
      if (!canPersist) return;
      setUpdatingSlug(slug);
      try {
        await resetSkillProgress(slug);
        setProgressList((prev) => prev.filter((p) => p.skillSlug !== slug));
      } finally {
        setUpdatingSlug(null);
      }
    },
    [canPersist],
  );

  if (loading) return <PageLoader message="Loading skills…" />;
  if (error) return <PageError message={error} />;

  return (
    <PageContainer
      title="Skills Explorer"
      description="Explore the core technical and professional skills connecting your courses to Software Engineering career paths."
    >
      {/* Progress overview */}
      <div className="mb-6 rounded-xl border border-border bg-card p-5 sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex-1">
            <div className="mb-2 flex flex-wrap items-center gap-3">
              <h2 className="text-base font-bold text-foreground">Your Skill Progress</h2>
              <span className="text-xs text-muted-foreground">
                {stats.completed} of {skills.length} completed
                {stats.active > 0 ? ` · ${stats.active} active` : ''}
              </span>
            </div>
            <Progress
              value={stats.percentage}
              aria-label={`${stats.percentage}% skills completed`}
              className="h-2.5 max-w-md"
            />
          </div>

          {!authLoading && !canPersist && (
            <Button asChild size="sm">
              <Link to="/login" state={{ from: '/skills' }}>
                Sign in to track skills
              </Link>
            </Button>
          )}
        </div>
      </div>

      {/* Search & category filters */}
      <div className="mb-6 space-y-3">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            type="search"
            placeholder="Search skills…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search skills"
            className="w-full rounded-lg border border-border bg-background py-2.5 pl-9 pr-9 text-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
          {search && (
            <button
              type="button"
              onClick={() => setSearch('')}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory(undefined)}
            aria-pressed={selectedCategory === undefined}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              selectedCategory === undefined
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            All Categories
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              aria-pressed={selectedCategory === cat}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                selectedCategory === cat
                  ? 'border-brand-600 bg-brand-600 text-white'
                  : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
              )}
            >
              {CATEGORY_LABELS[cat] ?? cat}
            </button>
          ))}
        </div>
      </div>

      {/* Empty state */}
      {filteredSkills.length === 0 ? (
        <EmptyState
          icon={Layers}
          title="No skills found"
          description="Try adjusting your search or category filter."
          action={
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSearch('');
                setSelectedCategory(undefined);
              }}
            >
              Clear filters
            </Button>
          }
        />
      ) : (
        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3" role="list">
          {filteredSkills.map((skill) => {
            const status: ProgressStatus = progressMap.get(skill.slug)?.status ?? 'not_started';
            const StatusIcon = STATUS_ICON[status];
            const relatedCourses = getCourseSlugsForSkill(skill.slug)
              .map((s) => getCourseBySlug(s))
              .filter((c): c is NonNullable<typeof c> => Boolean(c));
            const relatedCareers = getCareerSlugsForSkill(skill.slug)
              .map((s) => getCareerBySlug(s))
              .filter((c): c is NonNullable<typeof c> => Boolean(c));
            const busy = updatingSlug === skill.slug;

            return (
              <li
                key={skill.slug}
                className="flex h-full flex-col rounded-xl border border-border bg-card p-5"
              >
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  {skill.category && (
                    <span className="inline-flex rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {CATEGORY_LABELS[skill.category] ?? skill.category}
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

                <h3 className="text-base font-bold text-foreground">{skill.name}</h3>
                {skill.description && (
                  <p className="mt-1.5 flex-1 text-xs leading-relaxed text-muted-foreground">
                    {skill.description}
                  </p>
                )}

                {/* Related courses */}
                {relatedCourses.length > 0 && (
                  <div className="mt-4 pt-3 border-t border-border">
                    <p className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold text-foreground">
                      <BookOpen className="h-3 w-3 text-brand-600" aria-hidden="true" />
                      Related courses
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {relatedCourses.map((course) => (
                        <Link
                          key={course.slug}
                          to={`/courses/${course.slug}`}
                          className="inline-flex items-center gap-0.5 rounded-md border border-border bg-background px-2 py-0.5 text-[11px] text-foreground hover:border-brand-300 hover:text-brand-700 transition-colors"
                        >
                          {course.name}
                          <ArrowRight className="h-2.5 w-2.5" aria-hidden="true" />
                        </Link>
                      ))}
                    </div>
                  </div>
                )}

                {/* Related careers */}
                {relatedCareers.length > 0 && (
                  <div className="mt-3">
                    <p className="mb-1.5 flex items-center gap-1 text-[11px] font-semibold text-foreground">
                      <Briefcase className="h-3 w-3 text-muted-foreground" aria-hidden="true" />
                      Used in careers
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {relatedCareers.slice(0, 3).map((career) => (
                        <Link
                          key={career.slug}
                          to={`/careers/${career.slug}`}
                          className="rounded-md bg-brand-50 px-2 py-0.5 text-[11px] font-medium text-brand-700 hover:bg-brand-100 transition-colors"
                        >
                          {career.name}
                        </Link>
                      ))}
                      {relatedCareers.length > 3 && (
                        <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] text-muted-foreground">
                          +{relatedCareers.length - 3} more
                        </span>
                      )}
                    </div>
                  </div>
                )}

                {/* Progress action */}
                {canPersist && (
                  <div className="mt-4 pt-3 border-t border-border flex items-center gap-2">
                    <Button
                      size="sm"
                      className="flex-1"
                      variant={status === 'completed' ? 'outline' : 'default'}
                      disabled={busy}
                      onClick={() => void handleCycle(skill.slug)}
                    >
                      {busy ? 'Updating…' : NEXT_LABEL[status]}
                    </Button>
                    {status !== 'not_started' && (
                      <Button
                        size="sm"
                        variant="ghost"
                        disabled={busy}
                        onClick={() => void handleReset(skill.slug)}
                        aria-label={`Reset ${skill.name} progress`}
                      >
                        Reset
                      </Button>
                    )}
                  </div>
                )}
              </li>
            );
          })}
        </ul>
      )}

      <p className="mt-6 text-center text-xs text-muted-foreground">
        Showing {filteredSkills.length} of {skills.length} core skills
      </p>
    </PageContainer>
  );
}
