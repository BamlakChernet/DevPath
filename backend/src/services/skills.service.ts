import type { Skill, SkillsQueryParams } from '../types/shared.types';
import { STATIC_SKILLS } from '../data/static-skills';
import { getSkillSlugsForCareer } from '../data/career-skills-map';

export async function getSkills(params?: SkillsQueryParams): Promise<Skill[]> {
  let results = [...STATIC_SKILLS];

  if (params?.category) {
    results = results.filter((s) => s.category === params.category);
  }

  if (params?.career) {
    const allowed = new Set(getSkillSlugsForCareer(params.career).map((r) => r.skillSlug));
    results = results.filter((s) => allowed.has(s.slug));
  }

  return results;
}
