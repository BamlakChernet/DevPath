import { BookOpen, GitBranch, Code2, BarChart3 } from 'lucide-react';
import { cn } from '@/utils/cn';

interface Step {
  number: string;
  title: string;
  description: string;
  icon: React.ElementType;
  color: string;
  bg: string;
}

const STEPS: Step[] = [
  {
    number: '01',
    title: 'Explore',
    description:
      'Understand your Software Engineering courses and what they actually teach you — the concepts, the skills, and why each one matters in the real world.',
    icon: BookOpen,
    color: 'text-violet-600',
    bg: 'bg-violet-50',
  },
  {
    number: '02',
    title: 'Connect',
    description:
      'See how courses connect to skills, practical applications, and career paths. Understand prerequisites, what a course builds toward, and how courses relate to each other.',
    icon: GitBranch,
    color: 'text-brand-600',
    bg: 'bg-brand-50',
  },
  {
    number: '03',
    title: 'Practice',
    description:
      'Turn concepts into practice through projects, problem solving, and guided DSA and LeetCode preparation — each linked back to the courses you\'ve taken.',
    icon: Code2,
    color: 'text-blue-600',
    bg: 'bg-blue-50',
  },
  {
    number: '04',
    title: 'Progress',
    description:
      'Track what you\'ve started, what you\'re working on, and what you\'ve completed. Always know where you are in your learning journey and what to focus on next.',
    icon: BarChart3,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
  },
];

export function HowItWorksSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/40 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

        <div className="max-w-2xl mx-auto text-center mb-16">
          <p className="text-sm font-medium text-brand-600 uppercase tracking-widest mb-3">
            How it works
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance">
            Know where you are.{' '}
            <span className="text-brand-600">Know where you're going.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={step.number} className="relative flex flex-col gap-4">
                {/* Connector line (desktop only) */}
                {idx < STEPS.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 left-[calc(100%_-_16px)] w-[calc(100%_-_16px)] h-px bg-border z-0"
                    aria-hidden="true"
                  />
                )}

                {/* Step icon */}
                <div className={cn(
                  'relative z-10 flex h-16 w-16 items-center justify-center rounded-2xl flex-shrink-0 shadow-sm',
                  step.bg,
                )}>
                  <Icon className={cn('h-7 w-7', step.color)} aria-hidden="true" />
                </div>

                {/* Content */}
                <div>
                  <div className="flex items-baseline gap-2 mb-2">
                    <span className="text-xs font-bold text-muted-foreground/60 tracking-widest">
                      {step.number}
                    </span>
                    <h3 className="text-lg font-bold text-foreground">{step.title}</h3>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
