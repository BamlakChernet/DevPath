/**
 * Shared mapping between university course slugs and Software Engineering
 * career slugs (single source of truth for Course Detail & Career Detail).
 *
 * These are educational connections, not claims about any specific company's
 * hiring requirements.
 */

export const COURSE_CAREER_MAP: Record<string, string[]> = {
  'fundamentals-of-programming': [
    'software-engineer', 'frontend-engineer', 'backend-engineer', 'fullstack-engineer',
    'mobile-developer', 'systems-engineer', 'ml-engineer',
  ],
  'object-oriented-programming': [
    'software-engineer', 'frontend-engineer', 'backend-engineer', 'fullstack-engineer',
    'mobile-developer',
  ],
  'data-structures-algorithms': [
    'software-engineer', 'frontend-engineer', 'backend-engineer', 'fullstack-engineer',
    'mobile-developer', 'systems-engineer', 'ml-engineer',
  ],
  'database': [
    'backend-engineer', 'fullstack-engineer', 'systems-engineer', 'ml-engineer', 'cloud-devops-engineer',
  ],
  'operating-systems': [
    'backend-engineer', 'systems-engineer', 'cloud-devops-engineer',
  ],
  'internet-programming-i': ['frontend-engineer', 'fullstack-engineer'],
  'internet-programming-ii': ['frontend-engineer', 'backend-engineer', 'fullstack-engineer'],
  'introduction-cloud-computing': ['cloud-devops-engineer', 'backend-engineer', 'fullstack-engineer'],
  'introduction-machine-learning': ['ml-engineer', 'software-engineer'],
  'computer-organization-architecture': ['systems-engineer', 'cloud-devops-engineer'],
  'data-communication': ['backend-engineer', 'cloud-devops-engineer', 'systems-engineer'],
  'software-quality-assurance-testing': ['software-engineer', 'fullstack-engineer'],
  'software-requirements-engineering': ['software-engineer', 'fullstack-engineer'],
  'systems-analysis-modeling': ['software-engineer', 'fullstack-engineer', 'backend-engineer'],
};

export function getCareerSlugsForCourse(courseSlug: string): string[] | undefined {
  return COURSE_CAREER_MAP[courseSlug];
}

export function getCourseSlugsForCareer(careerSlug: string): string[] {
  return Object.entries(COURSE_CAREER_MAP)
    .filter(([, careers]) => careers.includes(careerSlug))
    .map(([courseSlug]) => courseSlug);
}
