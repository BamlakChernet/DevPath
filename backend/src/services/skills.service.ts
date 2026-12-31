import type { Skill, SkillsQueryParams } from '../types/shared.types';
import { STATIC_SKILLS } from '../data/static-skills';

export async function getSkills(params?: SkillsQueryParams): Promise<Skill[]> {
  let results = [...STATIC_SKILLS];

  if (params?.category) {
    results = results.filter((s) => s.category === params.category);
  }

  // Future: filter by career via join table
  // if (params?.career) { ... }

  return results;
}
