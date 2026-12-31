/**
 * useCourseDetail — fetches a single course with its relationships and
 * the user's current progress for that course.
 *
 * Combines data from:
 *   - coursesService (course detail)
 *   - courseRelationships data (prerequisites, leads-to, related)
 *   - progressService (localStorage progress)
 *   - ALL_COURSES lookup (resolve related course summaries)
 */

import { useState, useEffect, useCallback } from 'react';
import type { Course, CourseSummary } from '../types/course.types';
import type { ProgressStatus, UserCourseProgress } from '../types/progress.types';
import { getCourse } from '../services/coursesService';
import { getCourseProgress, updateCourseProgress, resetCourseProgress, nextProgressStatus } from '../services/progressService';
import { getRelationshipsForCourse } from '../data/courseRelationships';
import { getCourseBySlug } from '../data/courses';
import { statusToPercentage } from '../utils/progressUtils';
import { useAuth } from '../context/AuthContext';

export interface CourseRelationshipGroups {
  prerequisites: CourseSummary[];
  buildsOn: CourseSummary[];
  leadsTo: CourseSummary[];
  relatedTo: CourseSummary[];
}

export interface UseCourseDetailResult {
  course: Course | null;
  relationships: CourseRelationshipGroups;
  progress: UserCourseProgress | null;
  loading: boolean;
  error: string | null;
  updating: boolean;
  cycleProgress: () => Promise<void>;
  setStatus: (status: ProgressStatus) => Promise<void>;
  refetch: () => void;
}

export function useCourseDetail(slug: string | undefined): UseCourseDetailResult {
  const [course, setCourse] = useState<Course | null>(null);
  const [relationships, setRelationships] = useState<CourseRelationshipGroups>({
    prerequisites: [],
    buildsOn: [],
    leadsTo: [],
    relatedTo: [],
  });
  const [progress, setProgress] = useState<UserCourseProgress | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [updating, setUpdating] = useState(false);
  const [tick, setTick] = useState(0);
  const { isAuthenticated, isStaticMode } = useAuth();
  const canPersist = isStaticMode || isAuthenticated;

  const refetch = useCallback(() => setTick((t) => t + 1), []);

  useEffect(() => {
    if (!slug) {
      setLoading(false);
      setError('No course slug provided.');
      return;
    }

    let cancelled = false;
    setLoading(true);
    setError(null);

    Promise.all([
      getCourse(slug),
      canPersist ? getCourseProgress().catch(() => []) : Promise.resolve([]),
    ])
      .then(([courseData, allProgress]) => {
        if (cancelled) return;

        if (!courseData) {
          setError('Course not found.');
          setCourse(null);
          return;
        }

        setCourse(courseData);

        // Resolve relationship groups from the edge data
        const { incoming, outgoing } = getRelationshipsForCourse(slug);

        const toSummary = (s: string): CourseSummary | null => {
          const c = getCourseBySlug(s);
          if (!c) return null;
          return {
            id: c.id,
            slug: c.slug,
            name: c.name,
            shortDescription: c.shortDescription,
            academicYear: c.academicYear,
            category: c.category,
            difficulty: c.difficulty,
            interviewRelevanceLevel: c.interviewRelevanceLevel,
          };
        };

        const prerequisites = incoming
          .filter((e) => e.type === 'prerequisite')
          .map((e) => toSummary(e.from))
          .filter((c): c is CourseSummary => c !== null);

        const buildsOn = incoming
          .filter((e) => e.type === 'builds_on')
          .map((e) => toSummary(e.from))
          .filter((c): c is CourseSummary => c !== null);

        const leadsTo = outgoing
          .filter((e) => e.type === 'leads_to' || e.type === 'builds_on')
          .map((e) => toSummary(e.to))
          .filter((c): c is CourseSummary => c !== null);

        const relatedTo = [
          ...incoming.filter((e) => e.type === 'related_to').map((e) => e.from),
          ...outgoing.filter((e) => e.type === 'related_to').map((e) => e.to),
        ]
          .map(toSummary)
          .filter((c): c is CourseSummary => c !== null);

        setRelationships({ prerequisites, buildsOn, leadsTo, relatedTo });

        // Find this course's progress
        const courseProgress = allProgress.find((p) => p.courseSlug === slug) ?? null;
        setProgress(courseProgress);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load course.');
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => { cancelled = true; };
  }, [slug, tick, canPersist]);

  const cycleProgress = useCallback(async () => {
    if (!slug || !canPersist) return;
    const currentStatus: ProgressStatus = progress?.status ?? 'not_started';
    const nextStatus = nextProgressStatus(currentStatus);
    setUpdating(true);
    try {
      const updated = await updateCourseProgress(slug, {
        status: nextStatus,
        progressPercentage: statusToPercentage(nextStatus),
      });
      setProgress(updated);
    } catch {
      // ignore — error state handled by auth expiration listener
    } finally {
      setUpdating(false);
    }
  }, [slug, progress, canPersist]);

  const setStatus = useCallback(async (status: ProgressStatus) => {
    if (!slug || !canPersist) return;
    setUpdating(true);
    try {
      if (status === 'not_started') {
        await resetCourseProgress(slug);
        setProgress(null);
      } else {
        const updated = await updateCourseProgress(slug, {
          status,
          progressPercentage: statusToPercentage(status),
        });
        setProgress(updated);
      }
    } catch {
      // ignore — error state handled by auth expiration listener
    } finally {
      setUpdating(false);
    }
  }, [slug, canPersist]);

  return { course, relationships, progress, loading, error, updating, cycleProgress, setStatus, refetch };
}
