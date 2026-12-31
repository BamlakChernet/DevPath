/**
 * CourseWhyMatters — Section 2
 * The most important section. Connects university learning to real SE practice.
 * Returns null when no content exists — the amber notice in CourseDetailPage handles the empty state.
 */

import { Lightbulb } from 'lucide-react';

interface CourseWhyMattersProps {
  whyItMatters: string | undefined;
  courseName: string;
}

export function CourseWhyMatters({ whyItMatters }: CourseWhyMattersProps) {
  if (!whyItMatters) return null;

  return (
    <section aria-labelledby="why-matters-heading">
      <div className="rounded-xl border border-brand-200 bg-brand-50/60 p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-600 text-white"
            aria-hidden="true"
          >
            <Lightbulb className="h-5 w-5" />
          </div>

          <div className="flex-1 min-w-0">
            <h2
              id="why-matters-heading"
              className="text-lg font-bold text-foreground mb-3"
            >
              Why does this matter?
            </h2>
            <p className="text-foreground leading-relaxed">
              {whyItMatters}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
