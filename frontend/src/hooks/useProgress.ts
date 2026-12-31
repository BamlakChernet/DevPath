/**
 * useProgress hook — manages progress state with localStorage persistence.
 * TODO Phase 9: Add context integration and real-time summary updates.
 */

import { useState, useCallback, useEffect } from 'react';
import type { ProgressStatus, UserCourseProgress, UpdateCourseProgressPayload } from '../types/progress.types';
import {
  getCourseProgress,
  updateCourseProgress,
  updateDSAProgress,
  nextProgressStatus,
} from '../services/progressService';
import type { UpdateDSAProgressPayload } from '../types/progress.types';
import { useAuth } from '../context/AuthContext';

interface UseCourseProgressListResult {
  progress: UserCourseProgress[];
  loading: boolean;
  error: string | null;
}

/**
 * Loads existing course progress for display-only surfaces such as Course Explorer.
 * It does not create progress records for courses without user data.
 */
export function useCourseProgressList(): UseCourseProgressListResult {
  const [progress, setProgress] = useState<UserCourseProgress[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { isAuthenticated, isStaticMode } = useAuth();
  const canPersist = isStaticMode || isAuthenticated;

  useEffect(() => {
    if (!canPersist) {
      setProgress([]);
      setError(null);
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);

    getCourseProgress()
      .then((data) => {
        if (!cancelled) setProgress(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load course progress');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, [canPersist]);

  return { progress, loading, error };
}

export function useCourseProgress() {
  const [updating, setUpdating] = useState(false);

  const markCourseProgress = useCallback(
    async (slug: string, payload: UpdateCourseProgressPayload): Promise<UserCourseProgress | null> => {
      setUpdating(true);
      try {
        return await updateCourseProgress(slug, payload);
      } catch {
        return null;
      } finally {
        setUpdating(false);
      }
    },
    [],
  );

  const cycleCourseStatus = useCallback(
    async (slug: string, currentStatus: ProgressStatus): Promise<UserCourseProgress | null> => {
      const nextStatus = nextProgressStatus(currentStatus);
      return markCourseProgress(slug, { status: nextStatus });
    },
    [markCourseProgress],
  );

  return { markCourseProgress, cycleCourseStatus, updating };
}

export function useDSAProgress() {
  const [updating, setUpdating] = useState(false);

  const markDSAProgress = useCallback(
    async (slug: string, payload: UpdateDSAProgressPayload) => {
      setUpdating(true);
      try {
        return await updateDSAProgress(slug, payload);
      } catch {
        return null;
      } finally {
        setUpdating(false);
      }
    },
    [],
  );

  return { markDSAProgress, updating };
}
