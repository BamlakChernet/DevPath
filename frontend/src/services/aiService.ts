/**
 * AI service abstraction layer.
 *
 * This is a stub implementation that returns mock data.
 * When an AI provider is selected, implement the real provider
 * and wire it in here — no other files should need to change.
 *
 * See docs/architecture.md for the AI abstraction design.
 */

import type { RoadmapInput } from '../types/user.types';
import { apiClient, USE_STATIC_DATA } from './api';

export interface AIRoadmapOutput {
  assessment: string;
  strengths: string[];
  skillGaps: string[];
  recommendedCourses: string[];   // slugs
  recommendedSkills: string[];    // slugs
  recommendedProjects: string[];  // slugs
  dsaPlan: {
    startWith: string;            // dsa topic slug
    weeklyProblemTarget: number;
  };
  nextMilestone: string;
}

/**
 * Generate a personalized roadmap.
 * Returns mock data in static/demo mode.
 * Calls the backend AI endpoint in API mode.
 */
export async function generateRoadmap(input: RoadmapInput): Promise<AIRoadmapOutput> {
  if (USE_STATIC_DATA) {
    // Mock output — replace with real AI when provider is chosen
    return {
      assessment: `Based on your background as a ${input.currentLevel} with ${input.availableHoursPerWeek} hours/week, here is your personalized path to becoming a ${input.careerGoal}.`,
      strengths: input.currentSkills.slice(0, 3),
      skillGaps: ['dsa', 'system-design', 'apis'].filter((s) => !input.currentSkills.includes(s)),
      recommendedCourses: ['data-structures-algorithms', 'database', 'operating-systems'],
      recommendedSkills: ['dsa', 'sql', 'apis'],
      recommendedProjects: [],
      dsaPlan: {
        startWith: 'arrays',
        weeklyProblemTarget: Math.min(5, Math.floor(input.availableHoursPerWeek / 2)),
      },
      nextMilestone: 'Complete Data Structures & Algorithms',
    };
  }

  return apiClient.post<AIRoadmapOutput>('/ai/roadmap', input);
}
