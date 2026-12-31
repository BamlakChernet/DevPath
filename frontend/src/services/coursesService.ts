/**
 * Courses service.
 *
 * List operations return CourseSummary records. Full Course records are
 * reserved for getCourse, keeping the list and detail API contracts explicit.
 */

import type { Course, CourseGraph, CourseSummary } from '../types/course.types';
import type { CoursesQueryParams } from '../types/api.types';
import { ALL_COURSES, getCourseBySlug } from '../data/courses';
import { buildCourseGraph } from '../data/courseRelationships';
import { apiClient, USE_STATIC_DATA } from './api';

function hasCompleteUnlostContent(course: Course): boolean {
  return Boolean(
    course.whyItMatters &&
      course.practicalUse &&
      course.industryRelevance &&
      course.interviewRelevance,
  );
}

function toCourseSummary(course: Course): CourseSummary {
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

/**
 * Matches the metadata available to Course Explorer without requiring the
 * full course-detail payload.
 */
export function courseMatchesSearch(course: CourseSummary, search: string): boolean {
  const normalizedSearch = search.trim().toLowerCase();
  if (!normalizedSearch) return true;

  return [course.name, course.shortDescription, ...(course.searchKeywords ?? [])]
    .filter(Boolean)
    .join(' ')
    .toLowerCase()
    .includes(normalizedSearch);
}

export async function getCourses(params?: CoursesQueryParams): Promise<CourseSummary[]> {
  if (USE_STATIC_DATA) {
    let results = ALL_COURSES.map(toCourseSummary);

    if (params?.year) results = results.filter((course) => course.academicYear === params.year);
    if (params?.category) results = results.filter((course) => course.category === params.category);
    const search = params?.search;
    if (search) results = results.filter((course) => courseMatchesSearch(course, search));

    return results;
  }

  const query = new URLSearchParams();
  if (params?.year) query.set('year', String(params.year));
  if (params?.category) query.set('category', params.category);
  if (params?.search) query.set('search', params.search);

  return apiClient.get<CourseSummary[]>('/courses?' + query.toString());
}

/** Returns the complete detail payload for a single course. */
export async function getCourse(slug: string): Promise<Course | undefined> {
  if (USE_STATIC_DATA) {
    return getCourseBySlug(slug);
  }
  return apiClient.get<Course>('/courses/' + slug);
}

export async function getCourseGraph(): Promise<CourseGraph> {
  if (USE_STATIC_DATA) {
    return buildCourseGraph();
  }
  return apiClient.get<CourseGraph>('/courses/graph');
}
