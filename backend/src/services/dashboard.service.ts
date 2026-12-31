/**
 * Dashboard service — computes real authenticated student statistics and
 * prerequisite-based recommendations from PostgreSQL progress + curriculum graph.
 */

import { STATIC_COURSES, STATIC_COURSE_EDGES } from '../data/static-courses';
import { STATIC_DSA_TOPICS } from '../data/static-dsa';
import { getCourseProgressByUser, getDSAProgressByUser, getSkillProgressByUser } from '../models/progress.model';
import { getProgressSummary } from './progress.service';
import type {
  Course,
  CourseSummary,
  DashboardResponse,
  DashboardYearBreakdown,
  DSATopicSummary,
} from '../types/shared.types';

function toCourseSummary(course: Course): CourseSummary {
  return {
    id: course.id,
    slug: course.slug,
    name: course.name,
    shortDescription: course.shortDescription,
    academicYear: course.academicYear,
    category: course.category,
    difficulty: course.difficulty,
    interviewRelevanceLevel: course.interviewRelevanceLevel,
  };
}

function getPrerequisitesForCourse(slug: string): string[] {
  return STATIC_COURSE_EDGES
    .filter((e) => e.to === slug && e.type === 'prerequisite')
    .map((e) => e.from);
}

export async function getDashboardData(userId: string): Promise<DashboardResponse> {
  const [summary, courseProgress, dsaProgress, skillProgress] = await Promise.all([
    getProgressSummary(userId),
    getCourseProgressByUser(userId),
    getDSAProgressByUser(userId),
    getSkillProgressByUser(userId),
  ]);

  const progressBySlug = new Map(courseProgress.map((p) => [p.courseSlug, p]));
  const completedSet = new Set(
    courseProgress.filter((p) => p.status === 'completed').map((p) => p.courseSlug),
  );

  const needsReviewCount = courseProgress.filter((p) => p.status === 'needs_review').length;
  const totalProblemsSolved = dsaProgress.reduce((sum, p) => sum + p.problemsSolved, 0);

  // Real progress per academic year
  const years = Array.from(
    new Set(STATIC_COURSES.map((c) => c.academicYear).filter((y): y is number => y !== undefined)),
  ).sort((a, b) => a - b);

  const yearBreakdown: DashboardYearBreakdown[] = years.map((yr) => {
    const courses = STATIC_COURSES.filter((c) => c.academicYear === yr);
    const completed = courses.filter((c) => completedSet.has(c.slug)).length;
    const active = courses.filter((c) => {
      const st = progressBySlug.get(c.slug)?.status;
      return st === 'started' || st === 'in_progress' || st === 'needs_review';
    }).length;
    const percentage = courses.length > 0 ? Math.round((completed / courses.length) * 100) : 0;
    return { year: yr, total: courses.length, completed, active, percentage };
  });

  // Prerequisite-based suggested next courses
  const notCompleted = STATIC_COURSES.filter((c) => !completedSet.has(c.slug));
  const ready = notCompleted.filter((course) => {
    const status = progressBySlug.get(course.slug)?.status ?? 'not_started';
    if (status === 'in_progress' || status === 'started' || status === 'needs_review') {
      return false;
    }
    const prereqs = getPrerequisitesForCourse(course.slug);
    return prereqs.length > 0 && prereqs.every((p) => completedSet.has(p));
  });

  let suggestedCourses: CourseSummary[];
  if (ready.length > 0) {
    suggestedCourses = ready.slice(0, 3).map(toCourseSummary);
  } else {
    const starters = ['fundamentals-of-programming', 'database', 'data-structures-algorithms']
      .map((slug) => STATIC_COURSES.find((c) => c.slug === slug))
      .filter((c): c is Course => Boolean(c) && !completedSet.has(c!.slug));

    suggestedCourses = (starters.length > 0 ? starters : notCompleted.slice(0, 3)).map(
      toCourseSummary,
    );
  }

  // Next uncompleted DSA topic in learning order
  const orderedDSA = [...STATIC_DSA_TOPICS].sort((a, b) => a.displayOrder - b.displayOrder);
  const dsaStatusMap = new Map(dsaProgress.map((p) => [p.dsaTopicSlug, p.status]));
  const nextTopicRaw = orderedDSA.find((t) => dsaStatusMap.get(t.slug) !== 'completed') ?? orderedDSA[0];

  const nextDSATopic: DSATopicSummary | null = nextTopicRaw
    ? {
        id: nextTopicRaw.id,
        slug: nextTopicRaw.slug,
        name: nextTopicRaw.name,
        difficulty: nextTopicRaw.difficulty,
        displayOrder: nextTopicRaw.displayOrder,
      }
    : null;

  return {
    summary,
    courseProgress,
    dsaProgress,
    skillProgress,
    needsReviewCount,
    totalProblemsSolved,
    yearBreakdown,
    suggestedCourses,
    nextDSATopic,
  };
}
