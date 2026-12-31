// ─────────────────────────────────────────────
// User Types
// ─────────────────────────────────────────────

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export interface User {
  id: string;
  name?: string;
  email: string;
  university?: string;
  universityYear?: number;
  experienceLevel?: ExperienceLevel;
  careerGoal?: string; // career slug
  availableHoursPerWeek?: number;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}

/**
 * Input for the beginner onboarding flow.
 */
export interface OnboardingAnswers {
  hasProgrammedBefore: boolean;
  interests: string[];        // e.g., ['web', 'mobile', 'ai']
  experienceLevel: ExperienceLevel;
  careerGoal?: string;        // career slug
  availableHoursPerWeek?: number;
  preferredLanguage?: string; // e.g., 'python', 'javascript'
}

/**
 * Input for AI roadmap generation.
 * These are the fields the AI service accepts.
 */
export interface RoadmapInput {
  currentLevel: ExperienceLevel;
  universityYear?: number;
  completedCourses: string[];  // slugs
  currentSkills: string[];     // slugs
  careerGoal: string;          // career slug
  availableHoursPerWeek: number;
  weakAreas?: string[];        // skill slugs
  targetTimeframeWeeks?: number;
}
