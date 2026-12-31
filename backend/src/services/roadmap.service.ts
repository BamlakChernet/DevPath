import type { RoadmapResult, RoadmapQueryParams } from '../types/shared.types';
import { STATIC_COURSES } from '../data/static-courses';

export async function getRoadmap(params?: RoadmapQueryParams): Promise<RoadmapResult> {
  // MVP: returns a static phased roadmap.
  // Future: personalise based on career, year, level, and user progress.

  const foundationCourses = STATIC_COURSES.filter((c) => c.category === 'foundation');
  const coreCourses = STATIC_COURSES.filter((c) => c.category === 'core');
  const advancedCourses = STATIC_COURSES.filter((c) => c.category === 'advanced');

  const phases = [
    {
      title: 'Foundation',
      description: 'Core programming and computer science fundamentals',
      courses: foundationCourses.map((c) => ({ id: c.id, slug: c.slug, name: c.name })),
      skills: [],
      estimatedWeeks: 16,
    },
    {
      title: 'Core',
      description: 'Essential software engineering knowledge',
      courses: coreCourses.map((c) => ({ id: c.id, slug: c.slug, name: c.name })),
      skills: [],
      estimatedWeeks: 24,
    },
    {
      title: 'Advanced',
      description: 'Specialization and professional skills',
      courses: advancedCourses.map((c) => ({ id: c.id, slug: c.slug, name: c.name })),
      skills: [],
      estimatedWeeks: 20,
    },
  ];

  return {
    params: params ?? {},
    phases,
    totalEstimatedWeeks: 60,
  };
}
