// ─────────────────────────────────────────────
// DSA Types
// ─────────────────────────────────────────────

import type { CourseSummary } from './course.types';
import type { Resource } from './resource.types';

export type DSADifficulty = 'beginner' | 'intermediate' | 'advanced';

/**
 * DSA topic as it appears in list/progression views.
 */
export interface DSATopicSummary {
  id: string;
  slug: string;
  name: string;
  difficulty?: DSADifficulty;
  displayOrder: number;
}

/**
 * Full DSA topic detail.
 */
export interface DSATopic extends DSATopicSummary {
  description?: string;
  whyItMatters?: string;
  interviewRelevance?: string;
  typicalProblems: string[];

  // Populated via joins
  prerequisites?: DSATopicSummary[];
  relatedCourses?: CourseSummary[];
  resources?: Resource[];
}

/**
 * DSA learning progression graph.
 */
export interface DSAProgressionNode {
  slug: string;
  name: string;
  difficulty: DSADifficulty;
  displayOrder: number;
}

export interface DSAProgressionEdge {
  from: string; // slug
  to: string;   // slug
}

export interface DSAProgressionGraph {
  nodes: DSAProgressionNode[];
  edges: DSAProgressionEdge[];
}
