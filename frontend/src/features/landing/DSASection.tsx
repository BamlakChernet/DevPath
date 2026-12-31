import { Link } from 'react-router-dom';
import { Code2, ArrowRight, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/utils/cn';

interface DSAStep {
  label: string;
  sublabel: string;
  type: 'foundation' | 'dsa' | 'practice' | 'interview';
}

const DSA_PROGRESSION: DSAStep[] = [
  { label: 'Programming Fundamentals', sublabel: 'Variables · Loops · Functions',         type: 'foundation' },
  { label: 'Basic Data Structures',    sublabel: 'Arrays · Hash Maps · Linked Lists',     type: 'dsa' },
  { label: 'Algorithm Patterns',       sublabel: 'Two Pointers · Sliding Window · BFS',   type: 'dsa' },
  { label: 'LeetCode Practice',        sublabel: 'Easy → Medium → Hard, with guidance',   type: 'practice' },
  { label: 'Technical Interviews',     sublabel: 'Problem explanation · Review process',  type: 'interview' },
];

const STEP_STYLE: Record<DSAStep['type'], { dot: string; label: string }> = {
  foundation: { dot: 'bg-violet-500',  label: 'text-violet-700' },
  dsa:        { dot: 'bg-brand-500',   label: 'text-brand-700' },
  practice:   { dot: 'bg-blue-500',    label: 'text-blue-700' },
  interview:  { dot: 'bg-emerald-500', label: 'text-emerald-700' },
};

const GUIDANCE_ITEMS = [
  'When to start LeetCode relative to your coursework',
  'Which topics to study first (and why order matters)',
  'How to approach a problem you\'ve never seen before',
  'Easy vs Medium vs Hard — how to progress',
  'When to use hints and how to use them effectively',
  'How to learn from solutions, not just pass tests',
  'How to review and retain problems over time',
];

export function DSASection() {
  return (
    <section className="py-20 md:py-28 bg-muted/40 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-start">

          {/* Left — copy */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Code2 className="h-4 w-4 text-brand-600" aria-hidden="true" />
              <p className="text-sm font-medium text-brand-600 uppercase tracking-widest">
                DSA & LeetCode
              </p>
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance mb-5">
              Don't know how to{' '}
              <span className="text-brand-600">start LeetCode?</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              You're not supposed to jump straight into random problems.
              Most students who feel overwhelmed by LeetCode aren't lacking ability —
              they're lacking a clear starting point and a structured path forward.
            </p>

            {/* Disclaimer — important, required by spec */}
            <div className="flex gap-2.5 rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 mb-6">
              <AlertCircle className="h-4 w-4 text-amber-600 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <p className="text-xs text-amber-800 leading-relaxed">
                LeetCode and similar problem-solving platforms can be useful preparation
                for technical interviews, depending on the role and company. Not every
                Software Engineering role has a LeetCode-style interview.
              </p>
            </div>

            <p className="text-sm font-semibold text-foreground mb-3">
              DevPath guides you through:
            </p>
            <ul className="space-y-2 mb-8">
              {GUIDANCE_ITEMS.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-brand-500 flex-shrink-0" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>

            <Button asChild size="lg">
              <Link to="/dsa">
                Explore DSA & LeetCode
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          {/* Right — progression visual */}
          <div className="rounded-2xl border border-border bg-card shadow-sm p-6">
            <div className="flex items-center justify-between mb-5">
              <p className="text-sm font-semibold text-foreground">
                DSA Learning Path
              </p>
              <Badge variant="default" className="text-xs">10 topics</Badge>
            </div>

            <div className="flex flex-col gap-0">
              {DSA_PROGRESSION.map((step, idx) => {
                const style = STEP_STYLE[step.type];
                const isLast = idx === DSA_PROGRESSION.length - 1;
                return (
                  <div key={step.label}>
                    <div className={cn(
                      'flex items-center gap-3 rounded-xl px-3 py-3',
                      idx === 3 ? 'bg-brand-50 border border-brand-100' : 'hover:bg-muted/50 transition-colors',
                    )}>
                      <span className={cn('h-2.5 w-2.5 rounded-full flex-shrink-0', style.dot)} aria-hidden="true" />
                      <div className="flex-1 min-w-0">
                        <p className={cn('text-sm font-medium', style.label)}>
                          {step.label}
                        </p>
                        <p className="text-xs text-muted-foreground">{step.sublabel}</p>
                      </div>
                      {idx === 3 && (
                        <Badge variant="in-progress" className="text-[10px] flex-shrink-0">
                          Guided
                        </Badge>
                      )}
                    </div>
                    {!isLast && (
                      <div className="flex ml-[18px] py-0.5">
                        <div className="h-3 w-px bg-border" aria-hidden="true" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground text-center">
                Each step is linked to your university courses and mapped to your progress.
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
