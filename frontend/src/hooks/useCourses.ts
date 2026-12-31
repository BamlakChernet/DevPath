/**
 * Hooks for retrieving course summaries and the relationship graph.
 */

import { useEffect, useState } from 'react';
import type { CourseGraph, CourseSummary } from '../types/course.types';
import type { CoursesQueryParams } from '../types/api.types';
import { getCourseGraph, getCourses } from '../services/coursesService';

interface UseCoursesResult {
  courses: CourseSummary[];
  loading: boolean;
  error: string | null;
}

export function useCourses(params?: CoursesQueryParams): UseCoursesResult {
  const [courses, setCourses] = useState<CourseSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getCourses(params)
      .then((data) => {
        if (!cancelled) setCourses(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load courses');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.year, params?.category, params?.search]);

  return { courses, loading, error };
}

interface UseCourseGraphResult {
  graph: CourseGraph | null;
  loading: boolean;
  error: string | null;
}

/** Fetches the course relationship graph once for explorer metadata and Phase 5 reuse. */
export function useCourseGraph(): UseCourseGraphResult {
  const [graph, setGraph] = useState<CourseGraph | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    getCourseGraph()
      .then((data) => {
        if (!cancelled) setGraph(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load course connections');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return { graph, loading, error };
}
