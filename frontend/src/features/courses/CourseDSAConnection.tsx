/**
 * CourseDSAConnection — Section 10
 * Shown only when a course has a meaningful DSA connection.
 * Guides students toward the DSA journey rather than jumping randomly into LeetCode.
 */

import { Link } from 'react-router-dom';
import { ArrowRight, Code2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

// Courses with a meaningful DSA / LeetCode connection
const DSA_CONNECTED_COURSES = new Set([
  'data-structures-algorithms',
  'fundamentals-of-programming',
  'fundamentals-of-programming-ii',
  'object-oriented-programming',
  'discrete-mathematics',
  'advanced-programming',
]);

// Progression message per course
const DSA_PROGRESSION: Record<string, string> = {
  'data-structures-algorithms':
    'This course is the direct foundation for LeetCode and technical interview preparation. Work through DSA topics in order — don\'t jump to hard problems before the fundamentals are solid.',
  'fundamentals-of-programming':
    'Before tackling LeetCode, strong programming fundamentals are essential. Arrays, loops, and functions are the building blocks of every DSA problem.',
  'fundamentals-of-programming-ii':
    'Your growing programming skills directly support DSA problem solving. The more fluent you are with code, the faster you\'ll get through DSA topics.',
  'object-oriented-programming':
    'OOP design principles complement DSA knowledge — many interview problems involve designing class structures alongside algorithmic solutions.',
  'discrete-mathematics':
    'Discrete Math directly supports graph algorithms, combinatorics, and the mathematical foundations of dynamic programming.',
  'advanced-programming':
    'Advanced programming patterns and language features help you write cleaner, more optimal solutions to DSA problems.',
};

interface CourseDSAConnectionProps {
  courseSlug: string;
}

export function CourseDSAConnection({ courseSlug }: CourseDSAConnectionProps) {
  if (!DSA_CONNECTED_COURSES.has(courseSlug)) return null;

  const message = DSA_PROGRESSION[courseSlug] ??
    'This course supports your DSA and technical interview preparation journey.';

  const isDSACourse = courseSlug === 'data-structures-algorithms';

  return (
    <section aria-labelledby="dsa-connection-heading">
      <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <div
            className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white"
            aria-hidden="true"
          >
            <Code2 className="h-5 w-5" />
          </div>

          <div className="flex-1 min-w-0">
            <h2
              id="dsa-connection-heading"
              className="text-base font-bold text-foreground mb-2"
            >
              {isDSACourse
                ? 'Your path to LeetCode mastery'
                : 'How this connects to LeetCode'}
            </h2>

            <p className="text-sm text-foreground leading-relaxed mb-4">
              {message}
            </p>

            {/* Progression hint */}
            <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-muted-foreground">
              {['Learn the concept', 'Understand the pattern', 'Solve easy problems', 'Practice', 'Move to harder problems'].map(
                (step, idx, arr) => (
                  <span key={step} className="flex items-center gap-1">
                    <span className="font-medium text-foreground">{step}</span>
                    {idx < arr.length - 1 && (
                      <ArrowRight className="h-3 w-3 text-muted-foreground/60" aria-hidden="true" />
                    )}
                  </span>
                ),
              )}
            </div>

            <div className="flex flex-wrap gap-2">
              <Button asChild size="sm" variant="default">
                <Link to="/dsa">
                  <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                  {isDSACourse ? 'Start DSA Journey' : 'Explore DSA Guide'}
                </Link>
              </Button>

              {!isDSACourse && (
                <Button asChild size="sm" variant="outline">
                  <Link to="/dsa">
                    New to LeetCode? Start here
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
