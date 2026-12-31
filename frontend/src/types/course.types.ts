// ─────────────────────────────────────────────
// Course Types
// ─────────────────────────────────────────────

export type CourseCategory = 'foundation' | 'core' | 'advanced' | 'elective';
export type CourseDifficulty = 'beginner' | 'intermediate' | 'advanced';
export type InterviewRelevanceLevel = 'low' | 'medium' | 'high' | 'critical';
export type RelationshipType = 'prerequisite' | 'builds_on' | 'leads_to' | 'related_to';

/**
 * A course as it appears in list/card views.
 * Lightweight — no nested relationships.
 */
export interface CourseSummary {
  id: string;
  slug: string;
  name: string;
  shortDescription?: string;
  academicYear?: number;
  category?: CourseCategory;
  difficulty?: CourseDifficulty;
  interviewRelevanceLevel?: InterviewRelevanceLevel;
  /** Derived concepts and skills used by course-list search without exposing full course content. */
  searchKeywords?: string[];
  /** Indicates a course with the complete DevPath content set. */
  isPriority?: boolean;
}

/**
 * Full course detail with all DevPath content fields.
 */
export interface Course extends CourseSummary {
  description?: string;

  // The 7 DevPath questions
  whyItMatters?: string;
  practicalUse?: string;
  industryRelevance?: string;
  interviewRelevance?: string;

  // Content arrays
  concepts: string[];
  skillsBuilt: string[];
  practiceSuggestions: string[];
  recommendedNext: string[]; // slugs

  // Populated via joins (optional — not always present)
  prerequisites?: CourseSummary[];
  leadsTo?: CourseSummary[];
  relatedCourses?: CourseSummary[];
  relatedCareers?: import('./career.types').CareerSummary[];
  relatedSkills?: import('./skill.types').Skill[];
  dsaTopics?: import('./dsa.types').DSATopicSummary[];
  resources?: import('./resource.types').Resource[];
  projects?: import('./project.types').Project[];

  createdAt?: string;
  updatedAt?: string;
}

/**
 * A typed edge in the course relationship graph.
 */
export interface CourseRelationship {
  id: string;
  fromCourseId: string;
  toCourseId: string;
  relationshipType: RelationshipType;
  weight: number;
  description?: string;
}

/**
 * Graph representation for the roadmap visualization.
 */
export interface CourseNode {
  id: string;
  slug: string;
  name: string;
  category?: CourseCategory;
  academicYear?: number;
}

export interface CourseEdge {
  from: string; // course slug
  to: string;   // course slug
  type: RelationshipType;
  weight: number;
}

export interface CourseGraph {
  nodes: CourseNode[];
  edges: CourseEdge[];
}
