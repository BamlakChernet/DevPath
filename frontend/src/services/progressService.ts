/**
 * Progress service.
 *
 * In demo mode, progress is stored in localStorage.
 * The shape is identical to what the API would return, making the
 * backend integration a drop-in replacement.
 *
 * localStorage keys:
 *   unlost:progress:courses    → Record<slug, UserCourseProgress>
 *   unlost:progress:skills     → Record<slug, UserSkillProgress>
 *   unlost:progress:dsa        → Record<slug, UserDSAProgress>
 */

import type {
  UserCourseProgress,
  UserDSAProgress,
  UserSkillProgress,
  ProgressSummary,
  UpdateCourseProgressPayload,
  UpdateDSAProgressPayload,
  ProgressStatus,
} from '../types/progress.types';
import { apiClient, USE_STATIC_DATA } from './api';
import { ALL_COURSES } from '../data/courses';
import { ALL_DSA_TOPICS } from '../data/dsaTopics';
import { ALL_SKILLS } from '../data/skills';
import { statusToPercentage, nextProgressStatus as cycleProgressStatus } from '../utils/progressUtils';

// ── localStorage helpers ──────────────────────────────────────────────────────

const STORAGE_KEYS = {
  courses: 'unlost:progress:courses',
  skills: 'unlost:progress:skills',
  dsa: 'unlost:progress:dsa',
} as const;

function loadFromStorage<T>(key: string): Record<string, T> {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as Record<string, T>) : {};
  } catch {
    return {};
  }
}

function saveToStorage<T>(key: string, data: Record<string, T>): void {
  localStorage.setItem(key, JSON.stringify(data));
}

// ── Course Progress ───────────────────────────────────────────────────────────

export async function getCourseProgress(): Promise<UserCourseProgress[]> {
  if (!USE_STATIC_DATA) {
    return apiClient.get<UserCourseProgress[]>('/progress/courses');
  }
  const stored = loadFromStorage<UserCourseProgress>(STORAGE_KEYS.courses);
  return Object.values(stored);
}

export async function updateCourseProgress(
  slug: string,
  payload: UpdateCourseProgressPayload,
): Promise<UserCourseProgress> {
  if (!USE_STATIC_DATA) {
    return apiClient.patch<UserCourseProgress>(`/progress/courses/${slug}`, payload);
  }

  const stored = loadFromStorage<UserCourseProgress>(STORAGE_KEYS.courses);
  const existing = stored[slug];
  const now = new Date().toISOString();

  const nextStatus = payload.status ?? existing?.status ?? 'not_started';
  const nextPercentage =
    payload.progressPercentage ??
    (payload.status !== undefined
      ? statusToPercentage(nextStatus)
      : existing?.progressPercentage ?? statusToPercentage(nextStatus));

  const updated: UserCourseProgress = {
    courseId: slug,
    courseSlug: slug,
    status: nextStatus,
    progressPercentage: nextPercentage,
    notes: payload.notes ?? existing?.notes,
    startedAt: existing?.startedAt ?? (nextStatus !== 'not_started' ? now : undefined),
    completedAt:
      nextStatus === 'completed' ? now : existing?.completedAt,
    updatedAt: now,
  };

  stored[slug] = updated;
  saveToStorage(STORAGE_KEYS.courses, stored);
  return updated;
}

export async function getSkillProgress(): Promise<UserSkillProgress[]> {
  if (!USE_STATIC_DATA) {
    return apiClient.get<UserSkillProgress[]>('/progress/skills');
  }
  const stored = loadFromStorage<UserSkillProgress>(STORAGE_KEYS.skills);
  return Object.values(stored);
}

/**
 * Cycle through progress states (reuses single source of truth in progressUtils):
 * not_started → started → in_progress → completed → needs_review → in_progress
 */
export function nextProgressStatus(current: ProgressStatus): ProgressStatus {
  return cycleProgressStatus(current);
}

// ── DSA Progress ──────────────────────────────────────────────────────────────

export async function getDSAProgress(): Promise<UserDSAProgress[]> {
  if (!USE_STATIC_DATA) {
    return apiClient.get<UserDSAProgress[]>('/progress/dsa');
  }
  const stored = loadFromStorage<UserDSAProgress>(STORAGE_KEYS.dsa);
  return Object.values(stored);
}

export async function updateDSAProgress(
  slug: string,
  payload: UpdateDSAProgressPayload,
): Promise<UserDSAProgress> {
  if (!USE_STATIC_DATA) {
    return apiClient.patch<UserDSAProgress>(`/progress/dsa/${slug}`, payload);
  }

  const stored = loadFromStorage<UserDSAProgress>(STORAGE_KEYS.dsa);
  const existing = stored[slug];
  const now = new Date().toISOString();

  const updated: UserDSAProgress = {
    dsaTopicId: slug,
    dsaTopicSlug: slug,
    status: payload.status ?? existing?.status ?? 'not_started',
    problemsAttempted: payload.problemsAttempted ?? existing?.problemsAttempted ?? 0,
    problemsSolved: payload.problemsSolved ?? existing?.problemsSolved ?? 0,
    needsReview: payload.needsReview ?? existing?.needsReview ?? false,
    lastPracticedAt: now,
    updatedAt: now,
  };

  stored[slug] = updated;
  saveToStorage(STORAGE_KEYS.dsa, stored);
  return updated;
}

// ── Progress Summary ──────────────────────────────────────────────────────────

export async function getProgressSummary(): Promise<ProgressSummary> {
  if (!USE_STATIC_DATA) {
    return apiClient.get<ProgressSummary>('/progress');
  }

  const courseProgress = loadFromStorage<UserCourseProgress>(STORAGE_KEYS.courses);
  const skillProgress = loadFromStorage<UserSkillProgress>(STORAGE_KEYS.skills);
  const dsaProgress = loadFromStorage<UserDSAProgress>(STORAGE_KEYS.dsa);

  const totalCourses = ALL_COURSES.length;
  const completedCourses = Object.values(courseProgress).filter((p) => p.status === 'completed').length;
  const inProgressCourses = Object.values(courseProgress).filter((p) => p.status === 'in_progress').length;
  const startedCourses = Object.values(courseProgress).filter((p) => p.status === 'started').length;
  const needsReviewCourses = Object.values(courseProgress).filter((p) => p.status === 'needs_review').length;

  const totalSkills = ALL_SKILLS.length;
  const acquiredSkills = Object.values(skillProgress).filter((p) => p.status === 'completed').length;

  const totalDSA = ALL_DSA_TOPICS.length;
  const completedDSA = Object.values(dsaProgress).filter((p) => p.status === 'completed').length;
  const inProgressDSA = Object.values(dsaProgress).filter((p) => p.status === 'in_progress').length;

  const coursePercentage = totalCourses > 0 ? Math.round((completedCourses / totalCourses) * 100) : 0;
  const skillPercentage = totalSkills > 0 ? Math.round((acquiredSkills / totalSkills) * 100) : 0;
  const dsaPercentage = totalDSA > 0 ? Math.round((completedDSA / totalDSA) * 100) : 0;

  const overall = Math.round((coursePercentage + skillPercentage + dsaPercentage) / 3);

  return {
    overall,
    courses: {
      total: totalCourses,
      completed: completedCourses,
      inProgress: inProgressCourses,
      started: startedCourses,
      needsReview: needsReviewCourses,
      notStarted: Math.max(0, totalCourses - completedCourses - inProgressCourses - startedCourses - needsReviewCourses),
      percentage: coursePercentage,
    },
    skills: {
      total: totalSkills,
      acquired: acquiredSkills,
      percentage: skillPercentage,
    },
    dsa: {
      total: totalDSA,
      completed: completedDSA,
      inProgress: inProgressDSA,
      percentage: dsaPercentage,
    },
  };
}
