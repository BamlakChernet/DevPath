/**
 * Shared educational mappings between SE career paths and core skills.
 * Uses only existing slugs from careers.ts and skills.ts.
 * These are general Software Engineering guidance — not official hiring requirements.
 */

export type CareerSkillImportance = 'essential' | 'important' | 'nice-to-have';

export interface CareerSkillRef {
  skillSlug: string;
  importance: CareerSkillImportance;
}

export const CAREER_SKILLS_MAP: Record<string, CareerSkillRef[]> = {
  'software-engineer': [
    { skillSlug: 'programming', importance: 'essential' },
    { skillSlug: 'oop', importance: 'essential' },
    { skillSlug: 'dsa', importance: 'essential' },
    { skillSlug: 'git', importance: 'essential' },
    { skillSlug: 'sql', importance: 'important' },
    { skillSlug: 'testing', importance: 'important' },
    { skillSlug: 'communication', importance: 'important' },
    { skillSlug: 'teamwork', importance: 'important' },
    { skillSlug: 'system-design', importance: 'nice-to-have' },
  ],
  'frontend-engineer': [
    { skillSlug: 'programming', importance: 'essential' },
    { skillSlug: 'web-development', importance: 'essential' },
    { skillSlug: 'apis', importance: 'essential' },
    { skillSlug: 'git', importance: 'essential' },
    { skillSlug: 'testing', importance: 'important' },
    { skillSlug: 'communication', importance: 'important' },
    { skillSlug: 'dsa', importance: 'nice-to-have' },
  ],
  'backend-engineer': [
    { skillSlug: 'programming', importance: 'essential' },
    { skillSlug: 'apis', importance: 'essential' },
    { skillSlug: 'sql', importance: 'essential' },
    { skillSlug: 'databases', importance: 'essential' },
    { skillSlug: 'dsa', importance: 'important' },
    { skillSlug: 'networking', importance: 'important' },
    { skillSlug: 'security', importance: 'important' },
    { skillSlug: 'system-design', importance: 'important' },
    { skillSlug: 'git', importance: 'essential' },
    { skillSlug: 'containers', importance: 'nice-to-have' },
  ],
  'fullstack-engineer': [
    { skillSlug: 'programming', importance: 'essential' },
    { skillSlug: 'web-development', importance: 'essential' },
    { skillSlug: 'apis', importance: 'essential' },
    { skillSlug: 'sql', importance: 'essential' },
    { skillSlug: 'databases', importance: 'important' },
    { skillSlug: 'git', importance: 'essential' },
    { skillSlug: 'testing', importance: 'important' },
    { skillSlug: 'security', importance: 'important' },
    { skillSlug: 'containers', importance: 'nice-to-have' },
  ],
  'mobile-developer': [
    { skillSlug: 'programming', importance: 'essential' },
    { skillSlug: 'oop', importance: 'essential' },
    { skillSlug: 'apis', importance: 'essential' },
    { skillSlug: 'git', importance: 'essential' },
    { skillSlug: 'testing', importance: 'important' },
    { skillSlug: 'dsa', importance: 'important' },
    { skillSlug: 'teamwork', importance: 'important' },
  ],
  'systems-engineer': [
    { skillSlug: 'programming', importance: 'essential' },
    { skillSlug: 'operating-systems', importance: 'essential' },
    { skillSlug: 'dsa', importance: 'essential' },
    { skillSlug: 'algorithms', importance: 'essential' },
    { skillSlug: 'networking', importance: 'important' },
    { skillSlug: 'databases', importance: 'important' },
    { skillSlug: 'security', importance: 'important' },
  ],
  'cloud-devops-engineer': [
    { skillSlug: 'operating-systems', importance: 'essential' },
    { skillSlug: 'networking', importance: 'essential' },
    { skillSlug: 'cloud', importance: 'essential' },
    { skillSlug: 'containers', importance: 'essential' },
    { skillSlug: 'cicd', importance: 'essential' },
    { skillSlug: 'git', importance: 'essential' },
    { skillSlug: 'security', importance: 'important' },
    { skillSlug: 'programming', importance: 'important' },
  ],
  'ml-engineer': [
    { skillSlug: 'programming', importance: 'essential' },
    { skillSlug: 'algorithms', importance: 'essential' },
    { skillSlug: 'dsa', importance: 'important' },
    { skillSlug: 'sql', importance: 'important' },
    { skillSlug: 'data-modeling', importance: 'important' },
    { skillSlug: 'cloud', importance: 'nice-to-have' },
    { skillSlug: 'containers', importance: 'nice-to-have' },
  ],
};

/**
 * Educational mapping from skills to directly relevant existing courses.
 * Only includes clear, conservative conceptual relationships.
 */
export const SKILL_COURSES_MAP: Record<string, string[]> = {
  programming: ['fundamentals-of-programming', 'fundamentals-of-programming-ii', 'advanced-programming'],
  oop: ['object-oriented-programming'],
  dsa: ['data-structures-algorithms'],
  algorithms: ['data-structures-algorithms', 'discrete-mathematics'],
  sql: ['database'],
  databases: ['database'],
  'data-modeling': ['database', 'systems-analysis-modeling'],
  networking: ['data-communication'],
  apis: ['internet-programming-ii'],
  'web-development': ['internet-programming-i', 'internet-programming-ii'],
  testing: ['software-quality-assurance-testing'],
  'system-design': ['systems-analysis-modeling', 'operating-systems', 'database'],
  cloud: ['introduction-cloud-computing'],
  'operating-systems': ['operating-systems', 'computer-organization-architecture'],
  communication: ['software-requirements-engineering', 'software-project-management'],
  teamwork: ['software-project-management'],
};

export function getSkillSlugsForCareer(careerSlug: string): CareerSkillRef[] {
  return CAREER_SKILLS_MAP[careerSlug] ?? [];
}

export function getCareerSlugsForSkill(skillSlug: string): string[] {
  return Object.entries(CAREER_SKILLS_MAP)
    .filter(([, refs]) => refs.some((r) => r.skillSlug === skillSlug))
    .map(([careerSlug]) => careerSlug);
}

export function getCourseSlugsForSkill(skillSlug: string): string[] {
  return SKILL_COURSES_MAP[skillSlug] ?? [];
}
