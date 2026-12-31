import { NotFoundError } from '../middleware/error.middleware';
import type { Career, CareerSummary, Course, Skill } from '../types/shared.types';
import { STATIC_CAREERS } from '../data/static-careers';
import { STATIC_COURSES } from '../data/static-courses';
import { STATIC_SKILLS } from '../data/static-skills';
import { getCourseSlugsForCareer } from '../data/course-career-map';
import { getSkillSlugsForCareer } from '../data/career-skills-map';

export async function getCareers(): Promise<CareerSummary[]> {
  return STATIC_CAREERS.map(toSummary);
}

export async function getCareer(slug: string): Promise<Career> {
  const career = STATIC_CAREERS.find((c) => c.slug === slug);
  if (!career) throw new NotFoundError(`Career not found: ${slug}`);

  const courseSlugs = getCourseSlugsForCareer(slug);
  const recommendedCourses = courseSlugs
    .map((cs) => STATIC_COURSES.find((c) => c.slug === cs))
    .filter((c): c is Course => Boolean(c))
    .sort((a, b) => (a.academicYear ?? 99) - (b.academicYear ?? 99))
    .map((course) => ({
      course: {
        id: course.id,
        slug: course.slug,
        name: course.name,
        shortDescription: course.shortDescription,
        academicYear: course.academicYear,
        category: course.category,
        difficulty: course.difficulty,
        interviewRelevanceLevel: course.interviewRelevanceLevel,
      },
      relevance: course.category === 'foundation' || course.category === 'core' ? 'core' : 'useful',
    }));

  const requiredSkills = getSkillSlugsForCareer(slug)
    .map((ref) => {
      const skill = STATIC_SKILLS.find((s) => s.slug === ref.skillSlug);
      if (!skill) return null;
      return { skill: skill as Skill, importance: ref.importance };
    })
    .filter((entry): entry is { skill: Skill; importance: typeof entry extends null ? never : NonNullable<typeof entry>['importance'] } => entry !== null);

  return {
    ...career,
    requiredSkills,
    recommendedCourses,
  };
}

function toSummary(career: Career): CareerSummary {
  return {
    id: career.id,
    slug: career.slug,
    name: career.name,
    description: career.description,
    demandLevel: career.demandLevel,
    icon: career.icon,
  };
}
