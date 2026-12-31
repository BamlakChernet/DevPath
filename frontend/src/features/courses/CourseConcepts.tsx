/**
 * CourseConcepts — Section 3
 * What you'll learn — scannable list of course concepts/topics.
 * Only rendered when concepts array is non-empty (guard is in CourseDetailPage).
 */

import { CheckCircle2 } from 'lucide-react';

interface CourseConceptsProps {
  concepts: string[];
}

export function CourseConcepts({ concepts }: CourseConceptsProps) {
  if (concepts.length === 0) return null;

  return (
    <section aria-labelledby="concepts-heading">
      <h2
        id="concepts-heading"
        className="text-xl font-bold tracking-tight text-foreground mb-4"
      >
        What you'll learn
      </h2>

      <ul
        className="grid grid-cols-1 sm:grid-cols-2 gap-2"
        role="list"
        aria-label="Course concepts"
      >
        {concepts.map((concept) => (
          <li
            key={concept}
            className="flex items-start gap-2.5 rounded-lg border border-border bg-card px-4 py-3"
          >
            <CheckCircle2
              className="h-4 w-4 text-brand-600 flex-shrink-0 mt-0.5"
              aria-hidden="true"
            />
            <span className="text-sm text-foreground">{concept}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
