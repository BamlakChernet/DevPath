import type { Skill, SkillCategory } from '../types/skill.types';
import { apiClient, USE_STATIC_DATA } from './api';
import { ALL_SKILLS } from '../data/skills';
import { getSkillSlugsForCareer } from '../data/careerSkillsMap';

export interface SkillsQueryParams {
  category?: SkillCategory;
  career?: string;
}

export async function getSkills(params?: SkillsQueryParams): Promise<Skill[]> {
  if (USE_STATIC_DATA) {
    let results = [...ALL_SKILLS];
    if (params?.category) {
      results = results.filter((s) => s.category === params.category);
    }
    if (params?.career) {
      const allowed = new Set(getSkillSlugsForCareer(params.career).map((r) => r.skillSlug));
      results = results.filter((s) => allowed.has(s.slug));
    }
    return results;
  }

  const query = new URLSearchParams();
  if (params?.category) query.set('category', params.category);
  if (params?.career) query.set('career', params.career);
  const qs = query.toString();
  return apiClient.get<Skill[]>(`/skills${qs ? `?${qs}` : ''}`);
}
