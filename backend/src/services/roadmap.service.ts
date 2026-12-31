import type { RoadmapResult, RoadmapQueryParams } from '../types/shared.types';
import { STATIC_COURSES } from '../data/static-courses';
import { getCourseSlugsForCareer } from '../data/course-career-map';

export async function getRoadmap(params?: RoadmapQueryParams): Promise<RoadmapResult> {
  let pool = [...STATIC_COURSES];

  if (params?.year !== undefined && !Number.isNaN(params.year)) {
    pool = pool.filter((c) => c.academicYear === params.year);
  }

  if (params?.career) {
    const careerCourses = new Set(getCourseSlugsForCareer(params.career));
    if (careerCourses.size > 0) {
      pool = pool.filter((c) => careerCourses.has(c.slug));
    } else {
      pool = [];
    }
  }

  const foundationCourses = pool.filter((c) => c.category === 'foundation');
  const coreCourses = pool.filter((c) => c.category === 'core');
  const advancedCourses = pool.filter((c) => c.category === 'advanced');

  const phases = [
    {
      title: 'Foundation',
      description: 'Core programming and foundational computer science courses',
      courses: foundationCourses.map((c) => ({ id: c.id, slug: c.slug, name: c.name })),
      skills: [],
      estimatedWeeks: 0,
    },
    {
      title: 'Core',
      description: 'Essential software engineering core courses',
      courses: coreCourses.map((c) => ({ id: c.id, slug: c.slug, name: c.name })),
      skills: [],
      estimatedWeeks: 0,
    },
    {
      title: 'Advanced',
      description: 'Specialization and upper-year software engineering courses',
      courses: advancedCourses.map((c) => ({ id: c.id, slug: c.slug, name: c.name })),
      skills: [],
      estimatedWeeks: 0,
    },
  ].filter((phase) => phase.courses.length > 0);

  return {
    params: params ?? {},
    phases,
    totalEstimatedWeeks: 0,
  };
}
