// ─────────────────────────────────────────────
// Skill Types
// ─────────────────────────────────────────────

export type SkillCategory =
  | 'programming'
  | 'dsa'
  | 'database'
  | 'systems'
  | 'web'
  | 'cloud'
  | 'tools'
  | 'soft-skills'
  | 'design'
  | 'testing'
  | 'devops';

export interface Skill {
  id: string;
  slug: string;
  name: string;
  category?: SkillCategory;
  description?: string;
  icon?: string;
}
