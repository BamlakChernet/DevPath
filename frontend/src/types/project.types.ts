// ─────────────────────────────────────────────
// Project Types
// ─────────────────────────────────────────────

export type ProjectDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface Project {
  id: string;
  slug: string;
  title: string;
  description?: string;
  difficulty?: ProjectDifficulty;
  relatedCourses?: string[];  // slugs
  relatedSkills?: string[];   // slugs
  relatedCareers?: string[];  // slugs
}
