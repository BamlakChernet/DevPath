/**
 * Courses service — business logic layer.
 * Serves synced static curriculum seed data (26 courses, 48 typed edges).
 */

import { NotFoundError } from '../middleware/error.middleware';
import type {
  Course,
  CourseSummary,
  CourseGraph,
  CourseRelationshipsResult,
  CoursesQueryParams,
} from '../types/shared.types';
import { STATIC_COURSES, STATIC_COURSE_EDGES } from '../data/static-courses';

function hasCompleteUnlostContent(course: Course): boolean {
  return Boolean(
    course.whyItMatters &&
      course.practicalUse &&
      course.industryRelevance &&
      course.interviewRelevance,
  );
}

export async function getCourses(params?: CoursesQueryParams): Promise<CourseSummary[]> {
  let results: CourseSummary[] = STATIC_COURSES.map(toSummary);

  if (params?.year !== undefined && !Number.isNaN(params.year)) {
    results = results.filter((c) => c.academicYear === params.year);
  }
  if (params?.category) {
    results = results.filter((c) => c.category === params.category);
  }
  if (params?.search) {
    const q = params.search.trim().toLowerCase();
    if (q) {
      results = results.filter((c) =>
        [c.name, c.shortDescription, ...(c.searchKeywords ?? [])]
          .filter(Boolean)
          .join(' ')
          .toLowerCase()
          .includes(q),
      );
    }
  }

  return results;
}

export async function getCourse(slug: string): Promise<Course> {
  const course = STATIC_COURSES.find((c) => c.slug === slug);
  if (!course) throw new NotFoundError(`Course not found: ${slug}`);
  return course;
}

export async function getCourseRelationships(slug: string): Promise<CourseRelationshipsResult> {
  const course = STATIC_COURSES.find((c) => c.slug === slug);
  if (!course) throw new NotFoundError(`Course not found: ${slug}`);

  const relationships = STATIC_COURSE_EDGES.filter(
    (e) => e.from === slug || e.to === slug,
  ).map((e) => {
    const fromCourse = STATIC_COURSES.find((c) => c.slug === e.from);
    const toCourse = STATIC_COURSES.find((c) => c.slug === e.to);
    return {
      fromCourse: fromCourse
        ? toSummary(fromCourse)
        : { slug: e.from, name: e.from, id: e.from, shortDescription: '' },
      toCourse: toCourse
        ? toSummary(toCourse)
        : { slug: e.to, name: e.to, id: e.to, shortDescription: '' },
      relationshipType: e.type,
      weight: e.weight,
    };
  });

  return { course: toSummary(course), relationships };
}

export async function getCourseGraph(): Promise<CourseGraph> {
  const nodes = STATIC_COURSES.map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    category: c.category,
    academicYear: c.academicYear,
  }));

  return { nodes, edges: STATIC_COURSE_EDGES };
}

function toSummary(course: Course): CourseSummary {
  const searchKeywords = Array.from(new Set([...course.concepts, ...course.skillsBuilt]));
  return {
    id: course.id,
    slug: course.slug,
    name: course.name,
    shortDescription: course.shortDescription,
    academicYear: course.academicYear,
    category: course.category,
    difficulty: course.difficulty,
    interviewRelevanceLevel: course.interviewRelevanceLevel,
    ...(searchKeywords.length > 0 ? { searchKeywords } : {}),
    isPriority: hasCompleteUnlostContent(course),
  };
}
