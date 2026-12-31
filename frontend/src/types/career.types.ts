// ─────────────────────────────────────────────
// Career Types
// ─────────────────────────────────────────────

import type { CourseSummary } from './course.types';
import type { Skill } from './skill.types';
import type { Project } from './project.types';

export type SkillImportance = 'essential' | 'important' | 'nice-to-have';
export type DemandLevel = 'high' | 'medium' | 'low';

/**
 * Career as it appears in list/card views.
 */
export interface CareerSummary {
  id: string;
  slug: string;
  name: string;
  description?: string;
  demandLevel?: DemandLevel;
  icon?: string;
}

/**
 * Full career detail.
 */
export interface Career extends CareerSummary {
  technologies: string[];
  interviewTopics: string[];

  // Populated via joins
  requiredSkills?: CareerSkill[];
  recommendedCourses?: CareerCourse[];
  projects?: Project[];

  createdAt?: string;
}

export interface CareerSkill {
  skill: Skill;
  importance: SkillImportance;
}

export interface CareerCourse {
  course: CourseSummary;
  relevance: 'core' | 'useful' | 'supplementary';
}

/**
 * Skill progression path for a career (ordered list for display).
 */
export interface CareerPath {
  career: CareerSummary;
  steps: CareerPathStep[];
}

export interface CareerPathStep {
  order: number;
  label: string;          // e.g., "Programming Fundamentals"
  type: 'course' | 'skill' | 'project' | 'milestone';
  slug?: string;          // link target
}
