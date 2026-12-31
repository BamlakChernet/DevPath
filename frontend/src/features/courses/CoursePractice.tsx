/**
 * CoursePractice — Section 8
 * Practice / project ideas — what to build or do with this knowledge.
 * Only rendered when practiceSuggestions array is non-empty (guard is in CourseDetailPage).
 */

interface CoursePracticeProps {
  practiceSuggestions: string[];
}

export function CoursePractice({ practiceSuggestions }: CoursePracticeProps) {
  if (practiceSuggestions.length === 0) return null;

  return (
    <section aria-labelledby="practice-heading">
      <h2
        id="practice-heading"
        className="text-xl font-bold tracking-tight text-foreground mb-1"
      >
        Practice &amp; project ideas
      </h2>
      <p className="text-sm text-muted-foreground mb-4">
        Now that you're learning this, here's what you can actually <em>do</em> with it:
      </p>

      <ol
        className="space-y-3"
        role="list"
        aria-label="Practice and project suggestions"
      >
        {practiceSuggestions.map((suggestion, idx) => (
          <li
            key={idx}
            className="flex items-start gap-3 rounded-lg border border-border bg-card px-5 py-4"
          >
            <span
              className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-xs font-bold text-brand-700 mt-0.5"
              aria-hidden="true"
            >
              {idx + 1}
            </span>
            <p className="text-sm text-foreground leading-relaxed">{suggestion}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
