/**
 * CourseSkills — Section 4
 * Skills you gain — translates course content into practical competencies.
 * Only rendered when skillsBuilt array is non-empty (guard is in CourseDetailPage).
 */

import { Zap } from 'lucide-react';

interface CourseSkillsProps {
  skillsBuilt: string[];
}

export function CourseSkills({ skillsBuilt }: CourseSkillsProps) {
  if (skillsBuilt.length === 0) return null;

  return (
    <section aria-labelledby="skills-heading">
      <h2
        id="skills-heading"
        className="text-xl font-bold tracking-tight text-foreground mb-1"
      >
        Skills you'll gain
      </h2>
      <p className="text-sm text-muted-foreground mb-4">
        After this course, you should be meaningfully better at:
      </p>

      <ul
        className="flex flex-wrap gap-2"
        role="list"
        aria-label="Skills gained from this course"
      >
        {skillsBuilt.map((skill) => (
          <li
            key={skill}
            className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700"
          >
            <Zap className="h-3.5 w-3.5" aria-hidden="true" />
            {skill}
          </li>
        ))}
      </ul>
    </section>
  );
}
