import { describe, expect, it } from 'vitest';
import { ALL_COURSES } from '../courses';
import { ALL_CAREERS } from '../careers';
import { ALL_SKILLS } from '../skills';
import { ALL_DSA_TOPICS } from '../dsaTopics';
import { COURSE_CAREER_MAP } from '../courseCareerMap';
import { CAREER_SKILLS_MAP, SKILL_COURSES_MAP } from '../careerSkillsMap';

describe('DevPath seed data integrity', () => {
  const courseSlugs = new Set(ALL_COURSES.map((c) => c.slug));
  const careerSlugs = new Set(ALL_CAREERS.map((c) => c.slug));
  const skillSlugs = new Set(ALL_SKILLS.map((s) => s.slug));

  it('has unique slugs across all core entities', () => {
    expect(courseSlugs.size).toBe(ALL_COURSES.length);
    expect(careerSlugs.size).toBe(ALL_CAREERS.length);
    expect(skillSlugs.size).toBe(ALL_SKILLS.length);
    expect(new Set(ALL_DSA_TOPICS.map((t) => t.slug)).size).toBe(ALL_DSA_TOPICS.length);
  });

  it('has zero unresolved recommendedNext slugs on courses', () => {
    for (const course of ALL_COURSES) {
      for (const nextSlug of course.recommendedNext) {
        expect(courseSlugs.has(nextSlug), `${course.slug} -> ${nextSlug}`).toBe(true);
      }
    }
  });

  it('has valid COURSE_CAREER_MAP references', () => {
    for (const [courseSlug, careers] of Object.entries(COURSE_CAREER_MAP)) {
      expect(courseSlugs.has(courseSlug)).toBe(true);
      for (const careerSlug of careers) {
        expect(careerSlugs.has(careerSlug)).toBe(true);
      }
    }
  });

  it('maps every career path to valid skills and every skill map to valid courses', () => {
    for (const career of ALL_CAREERS) {
      const refs = CAREER_SKILLS_MAP[career.slug];
      expect(refs && refs.length > 0, `Missing skills for ${career.slug}`).toBe(true);
      for (const ref of refs!) {
        expect(skillSlugs.has(ref.skillSlug)).toBe(true);
      }
    }
    for (const [skillSlug, courses] of Object.entries(SKILL_COURSES_MAP)) {
      expect(skillSlugs.has(skillSlug)).toBe(true);
      for (const c of courses) {
        expect(courseSlugs.has(c)).toBe(true);
      }
    }
  });

  it('provides recommended learning resources for all 10 DSA topics', () => {
    expect(ALL_DSA_TOPICS).toHaveLength(10);
    for (const topic of ALL_DSA_TOPICS) {
      expect(topic.resources && topic.resources.length > 0, `Missing resources on ${topic.slug}`).toBe(true);
      for (const rc of topic.relatedCourses ?? []) {
        expect(courseSlugs.has(rc.slug)).toBe(true);
      }
    }
  });
});
