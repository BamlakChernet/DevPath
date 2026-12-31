/**
 * CoursePracticalUse — Section 5
 * "Where will you use this?" — connects classroom learning to real-world SE.
 */

import { Briefcase } from 'lucide-react';

interface CoursePracticalUseProps {
  practicalUse: string | undefined;
  industryRelevance: string | undefined;
}

export function CoursePracticalUse({ practicalUse, industryRelevance }: CoursePracticalUseProps) {
  if (!practicalUse && !industryRelevance) return null;

  return (
    <section aria-labelledby="practical-use-heading">
      <h2
        id="practical-use-heading"
        className="text-xl font-bold tracking-tight text-foreground mb-4"
      >
        Where will you use this?
      </h2>

      <div className="space-y-4">
        {practicalUse && (
          <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-emerald-100"
                aria-hidden="true"
              >
                <Briefcase className="h-4 w-4 text-emerald-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-1.5">
                  In practice
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {practicalUse}
                </p>
              </div>
            </div>
          </div>
        )}

        {industryRelevance && (
          <div className="rounded-xl border border-border bg-card p-5 sm:p-6">
            <div className="flex items-start gap-3">
              <div
                className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-lg bg-blue-100"
                aria-hidden="true"
              >
                <Briefcase className="h-4 w-4 text-blue-700" />
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground mb-1.5">
                  In the industry
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {industryRelevance}
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
