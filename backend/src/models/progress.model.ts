import { query } from '../config/db';
import type {
  ProgressStatus,
  UserCourseProgress,
  UserDSAProgress,
  UserSkillProgress,
} from '../types/shared.types';

interface CourseProgressRow {
  course_slug: string;
  status: ProgressStatus;
  progress_percentage: number;
  notes: string | null;
  started_at: Date | null;
  completed_at: Date | null;
  updated_at: Date;
}

interface DSAProgressRow {
  dsa_topic_slug: string;
  status: ProgressStatus;
  problems_attempted: number;
  problems_solved: number;
  needs_review: boolean;
  last_practiced_at: Date | null;
  updated_at: Date;
}

interface SkillProgressRow {
  skill_slug: string;
  status: ProgressStatus;
  progress_percentage: number;
  updated_at: Date;
}

function mapCourseProgress(row: CourseProgressRow): UserCourseProgress {
  return {
    courseId: row.course_slug,
    courseSlug: row.course_slug,
    status: row.status,
    progressPercentage: row.progress_percentage,
    ...(row.notes !== null ? { notes: row.notes } : {}),
    ...(row.started_at ? { startedAt: row.started_at.toISOString() } : {}),
    ...(row.completed_at ? { completedAt: row.completed_at.toISOString() } : {}),
    updatedAt: row.updated_at.toISOString(),
  };
}

function mapDSAProgress(row: DSAProgressRow): UserDSAProgress {
  return {
    dsaTopicId: row.dsa_topic_slug,
    dsaTopicSlug: row.dsa_topic_slug,
    status: row.status,
    problemsAttempted: row.problems_attempted,
    problemsSolved: row.problems_solved,
    needsReview: row.needs_review,
    ...(row.last_practiced_at ? { lastPracticedAt: row.last_practiced_at.toISOString() } : {}),
    updatedAt: row.updated_at.toISOString(),
  };
}

function mapSkillProgress(row: SkillProgressRow): UserSkillProgress {
  return {
    skillId: row.skill_slug,
    skillSlug: row.skill_slug,
    status: row.status,
    progressPercentage: row.progress_percentage,
    updatedAt: row.updated_at.toISOString(),
  };
}

// ── Course Progress ───────────────────────────────────────────────────────────

export async function getCourseProgressByUser(userId: string): Promise<UserCourseProgress[]> {
  const rows = await query<CourseProgressRow>(
    `SELECT course_slug, status, progress_percentage, notes, started_at, completed_at, updated_at
     FROM course_progress
     WHERE user_id = $1
     ORDER BY updated_at DESC`,
    [userId],
  );
  return rows.map(mapCourseProgress);
}

export async function getSingleCourseProgress(
  userId: string,
  courseSlug: string,
): Promise<UserCourseProgress | null> {
  const rows = await query<CourseProgressRow>(
    `SELECT course_slug, status, progress_percentage, notes, started_at, completed_at, updated_at
     FROM course_progress
     WHERE user_id = $1 AND course_slug = $2
     LIMIT 1`,
    [userId, courseSlug],
  );
  return rows[0] ? mapCourseProgress(rows[0]) : null;
}

export async function upsertCourseProgress(input: {
  userId: string;
  courseSlug: string;
  status: ProgressStatus;
  progressPercentage: number;
  notes: string | null;
  startedAt: string | null;
  completedAt: string | null;
}): Promise<UserCourseProgress> {
  const rows = await query<CourseProgressRow>(
    `INSERT INTO course_progress (
       user_id, course_slug, status, progress_percentage, notes, started_at, completed_at
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     ON CONFLICT (user_id, course_slug) DO UPDATE SET
       status = EXCLUDED.status,
       progress_percentage = EXCLUDED.progress_percentage,
       notes = EXCLUDED.notes,
       started_at = EXCLUDED.started_at,
       completed_at = EXCLUDED.completed_at,
       updated_at = NOW()
     RETURNING course_slug, status, progress_percentage, notes, started_at, completed_at, updated_at`,
    [
      input.userId,
      input.courseSlug,
      input.status,
      input.progressPercentage,
      input.notes,
      input.startedAt,
      input.completedAt,
    ],
  );
  return mapCourseProgress(rows[0]);
}

export async function deleteCourseProgress(userId: string, courseSlug: string): Promise<boolean> {
  const rows = await query<{ course_slug: string }>(
    `DELETE FROM course_progress
     WHERE user_id = $1 AND course_slug = $2
     RETURNING course_slug`,
    [userId, courseSlug],
  );
  return rows.length > 0;
}

// ── DSA Progress ──────────────────────────────────────────────────────────────

export async function getDSAProgressByUser(userId: string): Promise<UserDSAProgress[]> {
  const rows = await query<DSAProgressRow>(
    `SELECT dsa_topic_slug, status, problems_attempted, problems_solved, needs_review, last_practiced_at, updated_at
     FROM dsa_progress
     WHERE user_id = $1
     ORDER BY updated_at DESC`,
    [userId],
  );
  return rows.map(mapDSAProgress);
}

export async function getSingleDSAProgress(
  userId: string,
  topicSlug: string,
): Promise<UserDSAProgress | null> {
  const rows = await query<DSAProgressRow>(
    `SELECT dsa_topic_slug, status, problems_attempted, problems_solved, needs_review, last_practiced_at, updated_at
     FROM dsa_progress
     WHERE user_id = $1 AND dsa_topic_slug = $2
     LIMIT 1`,
    [userId, topicSlug],
  );
  return rows[0] ? mapDSAProgress(rows[0]) : null;
}

export async function upsertDSAProgress(input: {
  userId: string;
  topicSlug: string;
  status: ProgressStatus;
  problemsAttempted: number;
  problemsSolved: number;
  needsReview: boolean;
  lastPracticedAt: string;
}): Promise<UserDSAProgress> {
  const rows = await query<DSAProgressRow>(
    `INSERT INTO dsa_progress (
       user_id, dsa_topic_slug, status, problems_attempted, problems_solved, needs_review, last_practiced_at
     )
     VALUES ($1, $2, $3, $4, $5, $6, $7)
     ON CONFLICT (user_id, dsa_topic_slug) DO UPDATE SET
       status = EXCLUDED.status,
       problems_attempted = EXCLUDED.problems_attempted,
       problems_solved = EXCLUDED.problems_solved,
       needs_review = EXCLUDED.needs_review,
       last_practiced_at = EXCLUDED.last_practiced_at,
       updated_at = NOW()
     RETURNING dsa_topic_slug, status, problems_attempted, problems_solved, needs_review, last_practiced_at, updated_at`,
    [
      input.userId,
      input.topicSlug,
      input.status,
      input.problemsAttempted,
      input.problemsSolved,
      input.needsReview,
      input.lastPracticedAt,
    ],
  );
  return mapDSAProgress(rows[0]);
}

export async function deleteDSAProgress(userId: string, topicSlug: string): Promise<boolean> {
  const rows = await query<{ dsa_topic_slug: string }>(
    `DELETE FROM dsa_progress
     WHERE user_id = $1 AND dsa_topic_slug = $2
     RETURNING dsa_topic_slug`,
    [userId, topicSlug],
  );
  return rows.length > 0;
}

// ── Skill Progress ────────────────────────────────────────────────────────────

export async function getSkillProgressByUser(userId: string): Promise<UserSkillProgress[]> {
  const rows = await query<SkillProgressRow>(
    `SELECT skill_slug, status, progress_percentage, updated_at
     FROM skill_progress
     WHERE user_id = $1
     ORDER BY updated_at DESC`,
    [userId],
  );
  return rows.map(mapSkillProgress);
}

export async function upsertSkillProgress(input: {
  userId: string;
  skillSlug: string;
  status: ProgressStatus;
  progressPercentage: number;
}): Promise<UserSkillProgress> {
  const rows = await query<SkillProgressRow>(
    `INSERT INTO skill_progress (user_id, skill_slug, status, progress_percentage)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (user_id, skill_slug) DO UPDATE SET
       status = EXCLUDED.status,
       progress_percentage = EXCLUDED.progress_percentage,
       updated_at = NOW()
     RETURNING skill_slug, status, progress_percentage, updated_at`,
    [input.userId, input.skillSlug, input.status, input.progressPercentage],
  );
  return mapSkillProgress(rows[0]);
}

export async function deleteSkillProgress(userId: string, skillSlug: string): Promise<boolean> {
  const rows = await query<{ skill_slug: string }>(
    `DELETE FROM skill_progress
     WHERE user_id = $1 AND skill_slug = $2
     RETURNING skill_slug`,
    [userId, skillSlug],
  );
  return rows.length > 0;
}
