/**
 * CareerDetailPage — Individual SE Career Path
 *
 * Uses careersService.getCareer(slug) (backend API or static mode) and shows
 * required skills, connected courses, technologies, and interview topics.
 */

import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Brain,
  Briefcase,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Monitor,
  Server,
  Smartphone,
  Target,
  Wrench,
} from 'lucide-react';
import { PageContainer, PageError, PageLoader } from '@/components/common';
import { Button, Separator } from '@/components/ui';
import { ALL_CAREERS } from '@/data/careers';
import { getCourseBySlug } from '@/data/courses';
import { getCourseSlugsForCareer } from '@/data/courseCareerMap';
import { getSkillSlugsForCareer, type CareerSkillImportance } from '@/data/careerSkillsMap';
import { getSkillBySlug } from '@/data/skills';
import { useCourseProgressList } from '@/hooks/useProgress';
import { getCareer } from '@/services/careersService';
import { cn } from '@/utils/cn';
import { CATEGORY_COLORS, formatCategory, formatDemandLevel, formatYear } from '@/utils/formatters';
import { PROGRESS_COLORS, PROGRESS_LABELS } from '@/utils/progressUtils';
import type { Career, DemandLevel } from '@/types/career.types';
import type { Course } from '@/types/course.types';

const CAREER_ICONS: Record<string, LucideIcon> = {
  code: Code2,
  monitor: Monitor,
  server: Server,
  layers: Layers,
  smartphone: Smartphone,
  cpu: Cpu,
  cloud: Cloud,
  brain: Brain,
};

const DEMAND_BADGE_STYLES: Record<DemandLevel, string> = {
  high: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  low: 'bg-slate-50 text-slate-600 border-slate-200',
};

const IMPORTANCE_STYLES: Record<CareerSkillImportance, string> = {
  essential: 'bg-brand-50 text-brand-700 border-brand-200',
  important: 'bg-blue-50 text-blue-700 border-blue-200',
  'nice-to-have': 'bg-slate-50 text-slate-600 border-slate-200',
};

const IMPORTANCE_LABELS: Record<CareerSkillImportance, string> = {
  essential: 'Essential',
  important: 'Important',
  'nice-to-have': 'Nice to have',
};

export default function CareerDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { progress: courseProgress } = useCourseProgressList();

  const [career, setCareer] = useState<Career | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (!slug) {
      setNotFound(true);
      setLoading(false);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setNotFound(false);

    getCareer(slug)
      .then((data) => {
        if (cancelled) return;
        if (!data) {
          setCareer(null);
          setNotFound(true);
        } else {
          setCareer(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCareer(null);
          setNotFound(true);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const progressBySlug = useMemo(
    () => new Map(courseProgress.map((p) => [p.courseSlug, p.status])),
    [courseProgress],
  );

  const requiredSkills = useMemo(() => {
    if (!career) return [];
    if (career.requiredSkills && career.requiredSkills.length > 0) {
      return career.requiredSkills;
    }
    return getSkillSlugsForCareer(career.slug)
      .map((ref) => {
        const skill = getSkillBySlug(ref.skillSlug);
        return skill ? { skill, importance: ref.importance } : null;
      })
      .filter((entry): entry is NonNullable<typeof entry> => entry !== null);
  }, [career]);

  const relatedCourses = useMemo(() => {
    if (!career) return [];
    if (career.recommendedCourses && career.recommendedCourses.length > 0) {
      return career.recommendedCourses.map((rc) => rc.course);
    }
    return getCourseSlugsForCareer(career.slug)
      .map((s) => getCourseBySlug(s))
      .filter((c): c is Course => Boolean(c))
      .sort((a, b) => (a.academicYear ?? 99) - (b.academicYear ?? 99));
  }, [career]);

  const coursesByYear = useMemo(() => {
    const map = new Map<number, typeof relatedCourses>();
    for (const c of relatedCourses) {
      const yr = c.academicYear ?? 0;
      if (!map.has(yr)) map.set(yr, []);
      map.get(yr)!.push(c);
    }
    return [...map.entries()].sort(([a], [b]) => a - b);
  }, [relatedCourses]);

  if (loading) return <PageLoader message="Loading career path…" />;

  if (notFound || !career) {
    return (
      <PageContainer
        title="Career Not Found"
        breadcrumbs={[
          { label: 'Careers', href: '/careers' },
          { label: slug ?? 'Career' },
        ]}
      >
        <PageError
          message={`We couldn't find a career path with the slug "${slug}". Check the URL or browse all career paths.`}
        />
        <div className="mt-4 text-center">
          <Button asChild variant="outline" size="sm">
            <Link to="/careers">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Browse all career paths
            </Link>
          </Button>
        </div>
      </PageContainer>
    );
  }

  const Icon: LucideIcon = (career.icon ? CAREER_ICONS[career.icon] : undefined) ?? Code2;
  const mentionsDSA = career.interviewTopics.some((t) => t.toLowerCase().includes('dsa'));
  const otherCareers = ALL_CAREERS.filter((c) => c.slug !== career.slug).slice(0, 3);

  return (
    <div className="space-y-8 pb-16">
      {/* Hero */}
      <div className="rounded-xl border border-border bg-card overflow-hidden">
        <div className="h-1.5 w-full bg-brand-600" aria-hidden="true" />
        <div className="p-6 sm:p-8">
          <Link
            to="/careers"
            className="mb-5 inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            All Career Paths
          </Link>

          <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
            <div
              className="flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-brand-50 text-brand-600"
              aria-hidden="true"
            >
              <Icon className="h-7 w-7" />
            </div>

            <div className="flex-1 min-w-0">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                {career.demandLevel && (
                  <span
                    className={cn(
                      'inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium',
                      DEMAND_BADGE_STYLES[career.demandLevel],
                    )}
                  >
                    {formatDemandLevel(career.demandLevel)}
                  </span>
                )}
                <span className="inline-flex rounded-full bg-muted px-2.5 py-0.5 text-xs font-medium text-muted-foreground">
                  {requiredSkills.length} key skills · {relatedCourses.length} connected course{relatedCourses.length === 1 ? '' : 's'}
                </span>
              </div>

              <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                {career.name}
              </h1>

              {career.description && (
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                  {career.description}
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main layout */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-8 lg:col-span-2">
          {/* Required skills */}
          {requiredSkills.length > 0 && (
            <section aria-labelledby="career-skills-heading">
              <div className="mb-4 flex items-center justify-between gap-4">
                <div>
                  <h2 id="career-skills-heading" className="text-xl font-bold tracking-tight text-foreground">
                    Key skills for this role
                  </h2>
                  <p className="mt-0.5 text-sm text-muted-foreground">
                    Track your progress on each skill in the Skills Explorer
                  </p>
                </div>
                <Link
                  to="/skills"
                  className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
                >
                  Open Skills Explorer
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="list">
                {requiredSkills.map(({ skill, importance }) => (
                  <li key={skill.slug}>
                    <Link
                      to="/skills"
                      className="flex h-full flex-col rounded-xl border border-border bg-card p-4 hover:border-brand-300 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1.5">
                        <span className="text-sm font-semibold text-foreground">{skill.name}</span>
                        <span
                          className={cn(
                            'rounded-full border px-2 py-0.5 text-[10px] font-medium flex-shrink-0',
                            IMPORTANCE_STYLES[importance],
                          )}
                        >
                          {IMPORTANCE_LABELS[importance]}
                        </span>
                      </div>
                      {skill.description && (
                        <p className="text-xs leading-relaxed text-muted-foreground">
                          {skill.description}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* University courses */}
          <section aria-labelledby="career-courses-heading">
            <div className="mb-4 flex items-center justify-between gap-4">
              <div>
                <h2
                  id="career-courses-heading"
                  className="text-xl font-bold tracking-tight text-foreground"
                >
                  Courses that support this path
                </h2>
                <p className="mt-0.5 text-sm text-muted-foreground">
                  University courses mapped to {career.name} as general educational guidance
                </p>
              </div>
              <Link
                to="/roadmap"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
              >
                View roadmap
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>

            {coursesByYear.length === 0 ? (
              <div className="rounded-xl border border-dashed border-border bg-muted/20 p-6 text-sm text-muted-foreground">
                Course mappings for this career path are still being expanded. Browse the{' '}
                <Link to="/courses" className="font-medium text-brand-600 hover:underline">
                  Course Explorer
                </Link>{' '}
                to view the full curriculum.
              </div>
            ) : (
              <div className="space-y-6">
                {coursesByYear.map(([yr, courses]) => (
                  <div key={yr}>
                    <h3 className="mb-2.5 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
                      {yr ? formatYear(yr) : 'Curriculum'}
                    </h3>
                    <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="list">
                      {courses.map((course) => {
                        const status = progressBySlug.get(course.slug) ?? 'not_started';
                        return (
                          <li key={course.slug}>
                            <Link
                              to={`/courses/${course.slug}`}
                              className="group flex h-full flex-col rounded-xl border border-border bg-card p-4 transition-all hover:border-brand-300 hover:shadow-sm"
                            >
                              <div className="mb-2 flex flex-wrap items-center gap-1.5">
                                {course.category && (
                                  <span
                                    className={cn(
                                      'inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium',
                                      CATEGORY_COLORS[course.category],
                                    )}
                                  >
                                    {formatCategory(course.category)}
                                  </span>
                                )}
                                {status !== 'not_started' && (
                                  <span
                                    className={cn(
                                      'inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium',
                                      PROGRESS_COLORS[status],
                                    )}
                                  >
                                    {PROGRESS_LABELS[status]}
                                  </span>
                                )}
                              </div>
                              <p className="text-sm font-semibold text-foreground group-hover:text-brand-700 transition-colors">
                                {course.name}
                              </p>
                              {course.shortDescription && (
                                <p className="mt-1 flex-1 text-xs text-muted-foreground line-clamp-2">
                                  {course.shortDescription}
                                </p>
                              )}
                              <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-brand-600">
                                Open course
                                <ArrowRight className="h-3 w-3" aria-hidden="true" />
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="rounded-lg border border-border bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
            Note: Skills, technologies, interview topics, and course mappings are general Software Engineering guidance — not official university requirements or employer guarantees.
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="career-tech-heading">
            <div className="mb-3 flex items-center gap-2">
              <Wrench className="h-4 w-4 text-brand-600" aria-hidden="true" />
              <h2 id="career-tech-heading" className="text-base font-bold text-foreground">
                Commonly used technologies
              </h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {career.technologies.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-border bg-background px-3 py-1 text-xs font-medium text-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </section>

          <section className="rounded-xl border border-border bg-card p-5" aria-labelledby="career-interview-heading">
            <div className="mb-3 flex items-center gap-2">
              <Target className="h-4 w-4 text-orange-600" aria-hidden="true" />
              <h2 id="career-interview-heading" className="text-base font-bold text-foreground">
                Interview topics
              </h2>
            </div>
            <ul className="space-y-2" role="list">
              {career.interviewTopics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-center gap-2 rounded-lg bg-muted/50 px-3 py-2 text-sm text-foreground"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-600 flex-shrink-0" aria-hidden="true" />
                  {topic}
                </li>
              ))}
            </ul>

            {mentionsDSA && (
              <div className="mt-4 pt-4 border-t border-border">
                <Button asChild size="sm" className="w-full">
                  <Link to="/dsa">
                    <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                    Open DSA &amp; LeetCode Guide
                  </Link>
                </Button>
              </div>
            )}
          </section>

          <section className="rounded-xl border border-brand-200 bg-brand-50/60 p-5 space-y-3">
            <h2 className="text-sm font-bold text-foreground">Keep navigating</h2>
            <p className="text-xs leading-relaxed text-muted-foreground">
              Track your courses, skills, and DSA progress together on your dashboard.
            </p>
            <Button asChild variant="outline" size="sm" className="w-full justify-start">
              <Link to="/dashboard">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                View your progress dashboard
              </Link>
            </Button>
          </section>
        </div>
      </div>

      {otherCareers.length > 0 && (
        <>
          <Separator />
          <section aria-labelledby="other-careers-heading">
            <h2 id="other-careers-heading" className="mb-4 text-lg font-bold text-foreground">
              Explore other career paths
            </h2>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {otherCareers.map((other) => (
                <Link
                  key={other.slug}
                  to={`/careers/${other.slug}`}
                  className="group flex items-center justify-between rounded-xl border border-border bg-card px-4 py-3.5 hover:border-brand-300 transition-colors"
                >
                  <span className="text-sm font-semibold text-foreground group-hover:text-brand-700">
                    {other.name}
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-brand-600" aria-hidden="true" />
                </Link>
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  );
}
