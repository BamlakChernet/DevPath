/**
 * Progress service — PostgreSQL-backed per authenticated user.
 *
 * All operations require an authenticated userId and validate entity slugs
 * against the DevPath curriculum definitions.
 */

import { NotFoundError } from '../middleware/error.middleware';
import { STATIC_COURSES } from '../data/static-courses';
import { STATIC_DSA_TOPICS } from '../data/static-dsa';
import { STATIC_SKILLS } from '../data/static-skills';
import {
  deleteCourseProgress as deleteCourseProgressRow,
  deleteDSAProgress as deleteDSAProgressRow,
  deleteSkillProgress as deleteSkillProgressRow,
  getCourseProgressByUser,
  getDSAProgressByUser,
  getSingleCourseProgress,
  getSingleDSAProgress,
  getSkillProgressByUser,
  upsertCourseProgress,
  upsertDSAProgress,
  upsertSkillProgress,
} from '../models/progress.model';
import { statusToPercentage } from '../utils/progress';
import type {
  ProgressStatus,
  ProgressSummary,
  UserCourseProgress,
  UserDSAProgress,
  UserSkillProgress,
} from '../types/shared.types';

const VALID_COURSE_SLUGS = new Set(STATIC_COURSES.map((c) => c.slug));
const VALID_DSA_SLUGS = new Set(STATIC_DSA_TOPICS.map((t) => t.slug));
const VALID_SKILL_SLUGS = new Set(STATIC_SKILLS.map((s) => s.slug));

export interface UpdateCourseProgressInput {
  status?: ProgressStatus;
  progressPercentage?: number;
  notes?: string | null;
}

export interface UpdateSkillProgressInput {
  status?: ProgressStatus;
  progressPercentage?: number;
}

export interface UpdateDSAProgressInput {
  status?: ProgressStatus;
  problemsAttempted?: number;
  problemsSolved?: number;
  needsReview?: boolean;
}

// ── Course Progress ───────────────────────────────────────────────────────────

export async function getCourseProgress(userId: string): Promise<UserCourseProgress[]> {
  return getCourseProgressByUser(userId);
}

export async function updateCourseProgress(
  userId: string,
  slug: string,
  payload: UpdateCourseProgressInput,
): Promise<UserCourseProgress> {
  if (!VALID_COURSE_SLUGS.has(slug)) {
    throw new NotFoundError(`Course not found: ${slug}`);
  }

  const existing = await getSingleCourseProgress(userId, slug);
  const now = new Date().toISOString();

  const nextStatus: ProgressStatus = payload.status ?? existing?.status ?? 'not_started';
  const nextPercentage =
    payload.progressPercentage ??
    (payload.status !== undefined
      ? statusToPercentage(nextStatus)
      : existing?.progressPercentage ?? statusToPercentage(nextStatus));

  const nextNotes =
    payload.notes === undefined ? (existing?.notes ?? null) : payload.notes;

  const startedAt =
    nextStatus === 'not_started'
      ? null
      : (existing?.startedAt ?? now);

  const completedAt =
    nextStatus === 'completed'
      ? now
      : nextStatus === 'not_started'
        ? null
        : (existing?.completedAt ?? null);

  return upsertCourseProgress({
    userId,
    courseSlug: slug,
    status: nextStatus,
    progressPercentage: nextPercentage,
    notes: nextNotes,
    startedAt,
    completedAt,
  });
}

export async function resetCourseProgress(
  userId: string,
  slug: string,
): Promise<{ reset: boolean; courseSlug: string }> {
  if (!VALID_COURSE_SLUGS.has(slug)) {
    throw new NotFoundError(`Course not found: ${slug}`);
  }
  const reset = await deleteCourseProgressRow(userId, slug);
  return { reset, courseSlug: slug };
}

// ── Skill Progress ────────────────────────────────────────────────────────────

export async function getSkillProgress(userId: string): Promise<UserSkillProgress[]> {
  return getSkillProgressByUser(userId);
}

export async function updateSkillProgress(
  userId: string,
  slug: string,
  payload: UpdateSkillProgressInput,
): Promise<UserSkillProgress> {
  if (!VALID_SKILL_SLUGS.has(slug)) {
    throw new NotFoundError(`Skill not found: ${slug}`);
  }

  const existingList = await getSkillProgressByUser(userId);
  const existing = existingList.find((s) => s.skillSlug === slug) ?? null;

  const nextStatus: ProgressStatus = payload.status ?? existing?.status ?? 'not_started';
  const nextPercentage =
    payload.progressPercentage ??
    (payload.status !== undefined
      ? statusToPercentage(nextStatus)
      : existing?.progressPercentage ?? statusToPercentage(nextStatus));

  return upsertSkillProgress({
    userId,
    skillSlug: slug,
    status: nextStatus,
    progressPercentage: nextPercentage,
  });
}

export async function resetSkillProgress(
  userId: string,
  slug: string,
): Promise<{ reset: boolean; skillSlug: string }> {
  if (!VALID_SKILL_SLUGS.has(slug)) {
    throw new NotFoundError(`Skill not found: ${slug}`);
  }
  const reset = await deleteSkillProgressRow(userId, slug);
  return { reset, skillSlug: slug };
}

// ── DSA Progress ──────────────────────────────────────────────────────────────

export async function getDSAProgress(userId: string): Promise<UserDSAProgress[]> {
  return getDSAProgressByUser(userId);
}

export async function updateDSAProgress(
  userId: string,
  slug: string,
  payload: UpdateDSAProgressInput,
): Promise<UserDSAProgress> {
  if (!VALID_DSA_SLUGS.has(slug)) {
    throw new NotFoundError(`DSA topic not found: ${slug}`);
  }

  const existing = await getSingleDSAProgress(userId, slug);
  const now = new Date().toISOString();

  const nextStatus: ProgressStatus = payload.status ?? existing?.status ?? 'not_started';
  const nextSolved = payload.problemsSolved ?? existing?.problemsSolved ?? 0;
  const nextAttempted = Math.max(
    nextSolved,
    payload.problemsAttempted ?? existing?.problemsAttempted ?? 0,
  );
  const nextNeedsReview =
    payload.needsReview ?? (payload.status !== undefined ? nextStatus === 'needs_review' : (existing?.needsReview ?? false));

  return upsertDSAProgress({
    userId,
    topicSlug: slug,
    status: nextStatus,
    problemsAttempted: nextAttempted,
    problemsSolved: nextSolved,
    needsReview: nextNeedsReview,
    lastPracticedAt: now,
  });
}

export async function resetDSAProgress(
  userId: string,
  slug: string,
): Promise<{ reset: boolean; dsaTopicSlug: string }> {
  if (!VALID_DSA_SLUGS.has(slug)) {
    throw new NotFoundError(`DSA topic not found: ${slug}`);
  }
  const reset = await deleteDSAProgressRow(userId, slug);
  return { reset, dsaTopicSlug: slug };
}

// ── Summary ───────────────────────────────────────────────────────────────────

export async function getProgressSummary(userId: string): Promise<ProgressSummary> {
  const totalCourses = STATIC_COURSES.length;
  const totalSkills = STATIC_SKILLS.length;
  const totalDSA = STATIC_DSA_TOPICS.length;

  const [courseValues, skillValues, dsaValues] = await Promise.all([
    getCourseProgressByUser(userId),
    getSkillProgressByUser(userId),
    getDSAProgressByUser(userId),
  ]);

  const completedCourses = courseValues.filter((p) => p.status === 'completed').length;
  const inProgressCourses = courseValues.filter((p) => p.status === 'in_progress').length;
  const startedCourses = courseValues.filter((p) => p.status === 'started').length;
  const needsReviewCourses = courseValues.filter((p) => p.status === 'needs_review').length;

  const acquiredSkills = skillValues.filter((p) => p.status === 'completed').length;

  const completedDSA = dsaValues.filter((p) => p.status === 'completed').length;
  const inProgressDSA = dsaValues.filter((p) => p.status === 'in_progress').length;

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
      notStarted: Math.max(
        0,
        totalCourses - completedCourses - inProgressCourses - startedCourses - needsReviewCourses,
      ),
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
