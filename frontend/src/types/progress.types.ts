// ─────────────────────────────────────────────
// Progress Types
// ─────────────────────────────────────────────

/**
 * The 5 progress states used across all entity types in DevPath.
 * Do not reduce to a boolean — the granularity is intentional.
 */
export type ProgressStatus =
  | 'not_started'
  | 'started'
  | 'in_progress'
  | 'completed'
  | 'needs_review';

export interface UserCourseProgress {
  courseId: string;
  courseSlug: string;
  status: ProgressStatus;
  progressPercentage: number; // 0-100
  notes?: string;
  startedAt?: string;
  completedAt?: string;
  updatedAt: string;
}

export interface UserSkillProgress {
  skillId: string;
  skillSlug: string;
  status: ProgressStatus;
  progressPercentage: number;
  updatedAt: string;
}

export interface UserDSAProgress {
  dsaTopicId: string;
  dsaTopicSlug: string;
  status: ProgressStatus;
  problemsAttempted: number;
  problemsSolved: number;
  needsReview: boolean;
  lastPracticedAt?: string;
  updatedAt: string;
}

/**
 * Aggregated progress summary for the dashboard.
 */
export interface ProgressSummary {
  overall: number; // 0-100 percentage
  courses: {
    total: number;
    completed: number;
    inProgress: number;
    started: number;
    needsReview?: number;
    notStarted: number;
    percentage: number;
  };
  skills: {
    total: number;
    acquired: number;
    percentage: number;
  };
  dsa: {
    total: number;
    completed: number;
    inProgress: number;
    percentage: number;
  };
}

/**
 * Update payload — partial, so only changed fields need to be sent.
 */
export interface UpdateCourseProgressPayload {
  status?: ProgressStatus;
  progressPercentage?: number;
  notes?: string;
}

export interface UpdateDSAProgressPayload {
  status?: ProgressStatus;
  problemsAttempted?: number;
  problemsSolved?: number;
  needsReview?: boolean;
}
