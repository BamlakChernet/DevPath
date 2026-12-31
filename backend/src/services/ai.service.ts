/**
 * AI service abstraction layer.
 *
 * This defines the AIProvider interface that any AI integration must implement.
 * The active provider is selected via the AI_PROVIDER environment variable.
 *
 * To add a new provider:
 *   1. Create a file: src/providers/<name>.provider.ts
 *   2. Implement the AIProvider interface
 *   3. Add the provider to the factory in createProvider()
 *   4. Set AI_PROVIDER=<name> in .env
 *
 * No other files should change when switching providers.
 */

import { config } from '../config/env';
import type { RoadmapInput, AIRoadmapOutput } from '../types/shared.types';

// ── Provider Interface ────────────────────────────────────────────────────────

export interface AIProvider {
  generateRoadmap(input: RoadmapInput): Promise<AIRoadmapOutput>;
}

// ── Mock Provider (default for MVP) ──────────────────────────────────────────

class MockAIProvider implements AIProvider {
  async generateRoadmap(input: RoadmapInput): Promise<AIRoadmapOutput> {
    // Deterministic mock — sufficient for demo
    return {
      assessment: `You are a ${input.currentLevel} engineer targeting a ${input.careerGoal} role. With ${input.availableHoursPerWeek} hours/week, here is your recommended path.`,
      strengths: input.currentSkills.slice(0, 3),
      skillGaps: ['dsa', 'system-design', 'apis'].filter(
        (s) => !input.currentSkills.includes(s),
      ),
      recommendedCourses: ['data-structures-algorithms', 'database', 'operating-systems'],
      recommendedSkills: ['dsa', 'sql', 'apis'],
      recommendedProjects: [],
      dsaPlan: {
        startWith: 'arrays',
        weeklyProblemTarget: Math.min(5, Math.floor(input.availableHoursPerWeek / 2)),
      },
      interviewPlan: {
        startInWeeks: 16,
        focusAreas: ['DSA', 'System Design'],
      },
      nextMilestone: 'Complete Data Structures & Algorithms',
      weeklyPlan: [],
    };
  }
}

// ── Provider Factory ──────────────────────────────────────────────────────────

function createProvider(): AIProvider {
  switch (config.aiProvider) {
    case 'mock':
    default:
      return new MockAIProvider();
    // case 'openai':
    //   return new OpenAIProvider(config.openAiApiKey!);
    // case 'anthropic':
    //   return new AnthropicProvider(config.anthropicApiKey!);
  }
}

const provider = createProvider();

// ── Public API ────────────────────────────────────────────────────────────────

export async function generateRoadmap(input: RoadmapInput): Promise<AIRoadmapOutput> {
  return provider.generateRoadmap(input);
}
