/**
 * Progress service.
 *
 * MVP: stores progress in a simple in-memory map keyed by session_id.
 * This is sufficient for the hackathon demo — data is not persisted across restarts.
 *
 * When auth + DB are ready: replace the in-memory store with database queries.
 * The interface (function signatures + return types) must not change.
 */

import type {
  UserCourseProgress,
  UserSkillProgress,
  UserDSAProgress,
  ProgressSummary,
  ProgressStatus,
  UpdateProgressPayload,
} from '../types/shared.types';

// In-memory store: sessionId → entity slug → progress record
const courseProgressStore = new Map<string, Map<string, UserCourseProgress>>();
const skillProgressStore = new Map<string, Map<string, UserSkillProgress>>();
const dsaProgressStore = new Map<string, Map<string, UserDSAProgress>>();

const DEFAULT_SESSION = 'default';

function sessionKey(sessionId?: string): string {
  return sessionId ?? DEFAULT_SESSION;
}

function getOrCreate<T>(store: Map<string, Map<string, T>>, key: string): Map<string, T> {
  if (!store.has(key)) store.set(key, new Map());
  return store.get(key)!;
}

// ── Course Progress ───────────────────────────────────────────────────────────

export async function getCourseProgress(sessionId?: string): Promise<UserCourseProgress[]> {
  const map = getOrCreate(courseProgressStore, sessionKey(sessionId));
  return Array.from(map.values());
}

export async function updateCourseProgress(
  slug: string,
  payload: UpdateProgressPayload,
  sessionId?: string,
): Promise<UserCourseProgress> {
  const map = getOrCreate(courseProgressStore, sessionKey(sessionId));
  const existing = map.get(slug);
  const now = new Date().toISOString();

  const updated: UserCourseProgress = {
    courseId: slug,
    courseSlug: slug,
    status: (payload['status'] as ProgressStatus) ?? existing?.status ?? 'not_started',
    progressPercentage: (payload['progressPercentage'] as number) ?? existing?.progressPercentage ?? 0,
    notes: (payload['notes'] as string) ?? existing?.notes,
    startedAt: existing?.startedAt ?? (payload['status'] !== 'not_started' ? now : undefined),
    completedAt: payload['status'] === 'completed' ? now : existing?.completedAt,
    updatedAt: now,
  };

  map.set(slug, updated);
  return updated;
}

// ── Skill Progress ────────────────────────────────────────────────────────────

export async function updateSkillProgress(
  slug: string,
  payload: UpdateProgressPayload,
  sessionId?: string,
): Promise<UserSkillProgress> {
  const map = getOrCreate(skillProgressStore, sessionKey(sessionId));
  const existing = map.get(slug);
  const now = new Date().toISOString();

  const updated: UserSkillProgress = {
    skillId: slug,
    skillSlug: slug,
    status: (payload['status'] as ProgressStatus) ?? existing?.status ?? 'not_started',
    progressPercentage: (payload['progressPercentage'] as number) ?? existing?.progressPercentage ?? 0,
    updatedAt: now,
  };

  map.set(slug, updated);
  return updated;
}

// ── DSA Progress ──────────────────────────────────────────────────────────────

export async function getDSAProgress(sessionId?: string): Promise<UserDSAProgress[]> {
  const map = getOrCreate(dsaProgressStore, sessionKey(sessionId));
  return Array.from(map.values());
}

export async function updateDSAProgress(
  slug: string,
  payload: UpdateProgressPayload,
  sessionId?: string,
): Promise<UserDSAProgress> {
  const map = getOrCreate(dsaProgressStore, sessionKey(sessionId));
  const existing = map.get(slug);
  const now = new Date().toISOString();

  const updated: UserDSAProgress = {
    dsaTopicId: slug,
    dsaTopicSlug: slug,
    status: (payload['status'] as ProgressStatus) ?? existing?.status ?? 'not_started',
    problemsAttempted: (payload['problemsAttempted'] as number) ?? existing?.problemsAttempted ?? 0,
    problemsSolved: (payload['problemsSolved'] as number) ?? existing?.problemsSolved ?? 0,
    needsReview: (payload['needsReview'] as boolean) ?? existing?.needsReview ?? false,
    lastPracticedAt: now,
    updatedAt: now,
  };

  map.set(slug, updated);
  return updated;
}

// ── Summary ───────────────────────────────────────────────────────────────────

export async function getProgressSummary(sessionId?: string): Promise<ProgressSummary> {
  const TOTAL_COURSES = 26;
  const TOTAL_SKILLS = 20;
  const TOTAL_DSA = 10;

  const key = sessionKey(sessionId);
  const courseMap = getOrCreate(courseProgressStore, key);
  const skillMap = getOrCreate(skillProgressStore, key);
  const dsaMap = getOrCreate(dsaProgressStore, key);

  const courseValues = Array.from(courseMap.values());
  const skillValues = Array.from(skillMap.values());
  const dsaValues = Array.from(dsaMap.values());

  const completedCourses = courseValues.filter((p) => p.status === 'completed').length;
  const inProgressCourses = courseValues.filter((p) => p.status === 'in_progress').length;
  const startedCourses = courseValues.filter((p) => p.status === 'started').length;
  const acquiredSkills = skillValues.filter((p) => p.status === 'completed').length;
  const completedDSA = dsaValues.filter((p) => p.status === 'completed').length;
  const inProgressDSA = dsaValues.filter((p) => p.status === 'in_progress').length;

  const coursePercentage = Math.round((completedCourses / TOTAL_COURSES) * 100);
  const skillPercentage = Math.round((acquiredSkills / TOTAL_SKILLS) * 100);
  const dsaPercentage = Math.round((completedDSA / TOTAL_DSA) * 100);
  const overall = Math.round((coursePercentage + skillPercentage + dsaPercentage) / 3);

  return {
    overall,
    courses: {
      total: TOTAL_COURSES,
      completed: completedCourses,
      inProgress: inProgressCourses,
      started: startedCourses,
      notStarted: TOTAL_COURSES - completedCourses - inProgressCourses - startedCourses,
      percentage: coursePercentage,
    },
    skills: {
      total: TOTAL_SKILLS,
      acquired: acquiredSkills,
      percentage: skillPercentage,
    },
    dsa: {
      total: TOTAL_DSA,
      completed: completedDSA,
      inProgress: inProgressDSA,
      percentage: dsaPercentage,
    },
  };
}
