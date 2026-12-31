/**
 * CourseInterviewRelevance — Section 9
 * How important this course is for technical interviews, with explanation.
 */

import { Target, TrendingUp, Minus, TrendingDown } from 'lucide-react';
import { cn } from '@/utils/cn';
import { formatInterviewRelevance } from '@/utils/formatters';
import type { InterviewRelevanceLevel } from '@/types/course.types';

interface CourseInterviewRelevanceProps {
  level: InterviewRelevanceLevel | undefined;
  explanation: string | undefined;
}

const LEVEL_CONFIG: Record<
  InterviewRelevanceLevel,
  { icon: React.ElementType; barClass: string; labelClass: string; bgClass: string; bars: number }
> = {
  low: {
    icon: TrendingDown,
    barClass: 'bg-slate-400',
    labelClass: 'text-slate-600',
    bgClass: 'bg-slate-50 border-slate-200',
    bars: 1,
  },
  medium: {
    icon: Minus,
    barClass: 'bg-yellow-500',
    labelClass: 'text-yellow-700',
    bgClass: 'bg-yellow-50 border-yellow-200',
    bars: 2,
  },
  high: {
    icon: TrendingUp,
    barClass: 'bg-orange-500',
    labelClass: 'text-orange-700',
    bgClass: 'bg-orange-50 border-orange-200',
    bars: 3,
  },
  critical: {
    icon: Target,
    barClass: 'bg-red-500',
    labelClass: 'text-red-700',
    bgClass: 'bg-red-50 border-red-200',
    bars: 4,
  },
};

export function CourseInterviewRelevance({
  level,
  explanation,
}: CourseInterviewRelevanceProps) {
  if (!level) return null;

  const config = LEVEL_CONFIG[level];
  const Icon = config.icon;

  return (
    <section aria-labelledby="interview-relevance-heading">
      <div className={cn('rounded-xl border p-5 sm:p-6', config.bgClass)}>
        <div className="flex items-start gap-4">
          {/* Icon + visual meter */}
          <div className="flex flex-col items-center gap-2 flex-shrink-0">
            <div
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-xl',
                level === 'critical' && 'bg-red-100',
                level === 'high' && 'bg-orange-100',
                level === 'medium' && 'bg-yellow-100',
                level === 'low' && 'bg-slate-100',
              )}
              aria-hidden="true"
            >
              <Icon className={cn('h-5 w-5', config.labelClass)} />
            </div>

            {/* Intensity bars */}
            <div
              className="flex gap-0.5"
              aria-label={`Interview relevance: ${formatInterviewRelevance(level)}`}
            >
              {[1, 2, 3, 4].map((bar) => (
                <span
                  key={bar}
                  className={cn(
                    'h-1.5 w-3 rounded-full transition-all',
                    bar <= config.bars ? config.barClass : 'bg-border',
                  )}
                />
              ))}
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2">
              <h2
                id="interview-relevance-heading"
                className="text-base font-bold text-foreground"
              >
                Interview relevance
              </h2>
              <span className={cn('text-sm font-semibold', config.labelClass)}>
                — {formatInterviewRelevance(level)}
              </span>
            </div>

            {explanation && (
              <p className="text-sm text-foreground leading-relaxed">
                {explanation}
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
