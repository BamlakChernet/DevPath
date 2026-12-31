/**
 * Shared TypeScript types for the DevPath backend.
 * These mirror the frontend types — keep them in sync.
 *
 * When the project matures, consider extracting shared types to a
 * packages/types workspace package to avoid duplication.
 */

// ── Progress ──────────────────────────────────────────────────────────────────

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
  progressPercentage: number;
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

export interface ProgressSummary {
  overall: number;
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

// Loose update payload — validated in the service layer
export type UpdateProgressPayload = Record<string, unknown>;

// ── Courses ───────────────────────────────────────────────────────────────────

export type CourseCategory = 'foundation' | 'core' | 'advanced' | 'elective';
export type CourseDifficulty = 'beginner' | 'intermediate' | 'advanced';
export type InterviewRelevanceLevel = 'low' | 'medium' | 'high' | 'critical';
export type RelationshipType = 'prerequisite' | 'builds_on' | 'leads_to' | 'related_to';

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

export interface Course extends CourseSummary {
  description?: string;
  whyItMatters?: string;
  practicalUse?: string;
  industryRelevance?: string;
  interviewRelevance?: string;
  concepts: string[];
  skillsBuilt: string[];
  practiceSuggestions: string[];
  recommendedNext: string[];
  prerequisites?: CourseSummary[];
  leadsTo?: CourseSummary[];
  relatedCareers?: CareerSummary[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CourseEdge {
  from: string;
  to: string;
  type: RelationshipType;
  weight: number;
}

export interface CourseNode {
  id: string;
  slug: string;
  name: string;
  category?: CourseCategory;
  academicYear?: number;
}

export interface CourseGraph {
  nodes: CourseNode[];
  edges: CourseEdge[];
}

export interface CourseRelationshipsResult {
  course: CourseSummary;
  relationships: Array<{
    fromCourse: CourseSummary;
    toCourse: CourseSummary;
    relationshipType: RelationshipType;
    weight: number;
  }>;
}

export interface CoursesQueryParams {
  year?: number;
  category?: string;
  search?: string;
}

// ── Careers ───────────────────────────────────────────────────────────────────

export type DemandLevel = 'high' | 'medium' | 'low';
export type SkillImportance = 'essential' | 'important' | 'nice-to-have';

export interface CareerSummary {
  id: string;
  slug: string;
  name: string;
  description?: string;
  demandLevel?: DemandLevel;
  icon?: string;
}

export interface Career extends CareerSummary {
  technologies: string[];
  interviewTopics: string[];
  requiredSkills?: Array<{ skill: Skill; importance: SkillImportance }>;
  recommendedCourses?: Array<{ course: CourseSummary; relevance: string }>;
}

// ── Skills ────────────────────────────────────────────────────────────────────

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

export interface SkillsQueryParams {
  category?: string;
  career?: string;
}

// ── DSA ───────────────────────────────────────────────────────────────────────

export type DSADifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface DSATopicSummary {
  id: string;
  slug: string;
  name: string;
  difficulty?: DSADifficulty;
  displayOrder: number;
}

export interface Resource {
  id: string;
  title: string;
  type: string;
  url: string;
  description?: string;
  isFree?: boolean;
}

export interface DSATopic extends DSATopicSummary {
  description?: string;
  whyItMatters?: string;
  interviewRelevance?: string;
  typicalProblems: string[];
  prerequisites?: DSATopicSummary[];
  relatedCourses?: CourseSummary[];
  resources?: Resource[];
}

export interface DSAGraphNode {
  slug: string;
  name: string;
  difficulty: DSADifficulty;
  displayOrder: number;
}

export interface DSAGraphEdge {
  from: string;
  to: string;
}

export interface DSAGraph {
  nodes: DSAGraphNode[];
  edges: DSAGraphEdge[];
}

// ── Roadmap ───────────────────────────────────────────────────────────────────

export interface RoadmapQueryParams {
  career?: string;
  year?: number;
  level?: string;
}

export interface RoadmapPhase {
  title: string;
  description: string;
  courses: Array<{ id: string; slug: string; name: string }>;
  skills: string[];
  estimatedWeeks: number;
}

export interface RoadmapResult {
  params: RoadmapQueryParams;
  phases: RoadmapPhase[];
  totalEstimatedWeeks: number;
}

// ── Auth / Users ──────────────────────────────────────────────────────────────

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  academicYear: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: UserProfile;
  token: string;
}

export interface DashboardYearBreakdown {
  year: number;
  total: number;
  completed: number;
  active: number;
  percentage: number;
}

export interface DashboardResponse {
  summary: ProgressSummary;
  courseProgress: UserCourseProgress[];
  dsaProgress: UserDSAProgress[];
  skillProgress: UserSkillProgress[];
  needsReviewCount: number;
  totalProblemsSolved: number;
  yearBreakdown: DashboardYearBreakdown[];
  suggestedCourses: CourseSummary[];
  nextDSATopic: DSATopicSummary | null;
}

// ── AI ────────────────────────────────────────────────────────────────────────

export type ExperienceLevel = 'beginner' | 'intermediate' | 'advanced';

export interface RoadmapInput {
  currentLevel: ExperienceLevel;
  universityYear?: number;
  completedCourses: string[];
  currentSkills: string[];
  careerGoal: string;
  availableHoursPerWeek: number;
  weakAreas?: string[];
  targetTimeframeWeeks?: number;
}

export interface AIRoadmapOutput {
  assessment: string;
  strengths: string[];
  skillGaps: string[];
  recommendedCourses: string[];
  recommendedSkills: string[];
  recommendedProjects: string[];
  dsaPlan: {
    startWith: string;
    weeklyProblemTarget: number;
  };
  interviewPlan: {
    startInWeeks: number;
    focusAreas: string[];
  };
  nextMilestone: string;
  weeklyPlan: string[];
}
