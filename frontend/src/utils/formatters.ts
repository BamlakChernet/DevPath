import type { CourseCategory, CourseDifficulty, InterviewRelevanceLevel } from '../types/course.types';
import type { DSADifficulty } from '../types/dsa.types';
import type { DemandLevel } from '../types/career.types';

/**
 * Display formatting utilities.
 */

export function formatCategory(category: CourseCategory): string {
  const map: Record<CourseCategory, string> = {
    foundation: 'Foundation',
    core: 'Core',
    advanced: 'Advanced',
    elective: 'Elective',
  };
  return map[category] ?? category;
}

export function formatDifficulty(difficulty: CourseDifficulty | DSADifficulty): string {
  const map: Record<string, string> = {
    beginner: 'Beginner',
    intermediate: 'Intermediate',
    advanced: 'Advanced',
  };
  return map[difficulty] ?? difficulty;
}

export function formatInterviewRelevance(level: InterviewRelevanceLevel): string {
  const map: Record<InterviewRelevanceLevel, string> = {
    low: 'Low',
    medium: 'Medium',
    high: 'High',
    critical: 'Critical',
  };
  return map[level] ?? level;
}

export function formatDemandLevel(level: DemandLevel): string {
  const map: Record<DemandLevel, string> = {
    high: 'High Demand',
    medium: 'Medium Demand',
    low: 'Low Demand',
  };
  return map[level] ?? level;
}

/** Tailwind CSS classes for interview relevance badges */
export const INTERVIEW_RELEVANCE_COLORS: Record<InterviewRelevanceLevel, string> = {
  low: 'bg-slate-100 text-slate-600',
  medium: 'bg-yellow-100 text-yellow-700',
  high: 'bg-orange-100 text-orange-700',
  critical: 'bg-red-100 text-red-700',
};

/** Tailwind CSS classes for category badges */
export const CATEGORY_COLORS: Record<CourseCategory, string> = {
  foundation: 'bg-violet-100 text-violet-700',
  core: 'bg-blue-100 text-blue-700',
  advanced: 'bg-emerald-100 text-emerald-700',
  elective: 'bg-slate-100 text-slate-600',
};

/** Tailwind CSS classes for difficulty badges */
export const DIFFICULTY_COLORS: Record<string, string> = {
  beginner: 'bg-green-100 text-green-700',
  intermediate: 'bg-yellow-100 text-yellow-700',
  advanced: 'bg-red-100 text-red-700',
};

/** Year number to display label */
export function formatYear(year: number): string {
  const map: Record<number, string> = {
    1: 'Year 1 — Introductory',
    2: 'Year 2 — Foundation',
    3: 'Year 3 — Core',
    4: 'Year 4 — Advanced',
  };
  return map[year] ?? `Year ${year}`;
}

/** Format a date string to a readable relative or absolute date */
export function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
}
