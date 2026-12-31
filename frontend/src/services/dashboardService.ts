import type { CourseSummary } from '../types/course.types';
import type { DSATopicSummary } from '../types/dsa.types';
import type {
  ProgressSummary,
  UserCourseProgress,
  UserDSAProgress,
  UserSkillProgress,
} from '../types/progress.types';
import { apiClient, USE_STATIC_DATA } from './api';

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
  skillProgress?: UserSkillProgress[];
  needsReviewCount: number;
  totalProblemsSolved: number;
  yearBreakdown: DashboardYearBreakdown[];
  suggestedCourses: CourseSummary[];
  nextDSATopic: DSATopicSummary | null;
}

export async function getDashboardData(): Promise<DashboardResponse> {
  if (USE_STATIC_DATA) {
    throw new Error('Dashboard API endpoint is only used when VITE_USE_STATIC_DATA=false.');
  }
  return apiClient.get<DashboardResponse>('/dashboard');
}
