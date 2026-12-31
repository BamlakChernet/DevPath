/**
 * Courses service — business logic layer.
 *
 * In the MVP, this returns static seed data that mirrors the frontend data.
 * When the database is wired up, swap the static imports for model calls.
 *
 * The shape of returned data must always match the types in src/types/shared.types.ts.
 */

import { NotFoundError } from '../middleware/error.middleware';
import type {
  Course,
  CourseSummary,
  CourseGraph,
  CourseRelationshipsResult,
  CoursesQueryParams,
} from '../types/shared.types';

// ── Static seed data (mirrors frontend/src/data/) ────────────────────────────
// In production, replace these imports with database model calls.
import { STATIC_COURSES, STATIC_COURSE_EDGES } from '../data/static-courses';

export async function getCourses(params?: CoursesQueryParams): Promise<CourseSummary[]> {
  let results: CourseSummary[] = STATIC_COURSES.map(toSummary);

  if (params?.year !== undefined) {
    results = results.filter((c) => c.academicYear === params.year);
  }
  if (params?.category) {
    results = results.filter((c) => c.category === params.category);
  }
  if (params?.search) {
    const q = params.search.toLowerCase();
    results = results.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        (c.shortDescription?.toLowerCase().includes(q) ?? false),
    );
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
      fromCourse: fromCourse ? toSummary(fromCourse) : { slug: e.from, name: e.from, id: e.from, shortDescription: '' },
      toCourse: toCourse ? toSummary(toCourse) : { slug: e.to, name: e.to, id: e.to, shortDescription: '' },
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
