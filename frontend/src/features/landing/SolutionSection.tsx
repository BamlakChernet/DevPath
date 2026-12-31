import { Badge } from '@/components/ui/badge';
import { cn } from '@/utils/cn';

// ── Flow example data ─────────────────────────────────────────────────────────

interface FlowStep {
  label: string;
  type: 'course' | 'skill' | 'practice' | 'career' | 'outcome';
  badge?: string;
}

interface FlowExample {
  title: string;
  accent: string;
  steps: FlowStep[];
}

const FLOW_EXAMPLES: FlowExample[] = [
  {
    title: 'The interview track',
    accent: 'border-brand-200 bg-brand-50/40',
    steps: [
      { label: 'Data Structures & Algorithms', type: 'course', badge: 'Core' },
      { label: 'Algorithmic Thinking',         type: 'skill' },
      { label: 'Problem Solving',              type: 'skill' },
      { label: 'LeetCode Practice',            type: 'practice', badge: 'Guided' },
      { label: 'Technical Interviews',         type: 'career' },
      { label: 'Software Engineer',            type: 'outcome', badge: '✓ Career' },
    ],
  },
  {
    title: 'The backend track',
    accent: 'border-emerald-200 bg-emerald-50/40',
    steps: [
      { label: 'Database',              type: 'course', badge: 'Foundation' },
      { label: 'SQL & Data Modeling',   type: 'skill' },
      { label: 'Backend Development',   type: 'practice' },
      { label: 'REST APIs',             type: 'skill' },
      { label: 'Full-Stack Applications', type: 'career' },
      { label: 'Backend Engineer',      type: 'outcome', badge: '✓ Career' },
    ],
  },
];

const STEP_COLORS: Record<FlowStep['type'], { dot: string; text: string }> = {
  course:   { dot: 'bg-violet-500',  text: 'text-violet-700' },
  skill:    { dot: 'bg-brand-500',   text: 'text-brand-700' },
  practice: { dot: 'bg-blue-500',    text: 'text-blue-700' },
  career:   { dot: 'bg-orange-500',  text: 'text-orange-700' },
  outcome:  { dot: 'bg-emerald-500', text: 'text-emerald-700' },
};

function FlowCard({ example }: { example: FlowExample }) {
  return (
    <div className={cn('rounded-2xl border p-6 flex flex-col gap-0', example.accent)}>
      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest mb-4">
        {example.title}
      </p>
      {example.steps.map((step, idx) => {
        const colors = STEP_COLORS[step.type];
        const isLast = idx === example.steps.length - 1;
        return (
          <div key={step.label}>
            <div className="flex items-center gap-3 py-1.5">
              <span className={cn('h-2 w-2 rounded-full flex-shrink-0', colors.dot)} aria-hidden="true" />
              <span className={cn(
                'text-sm font-medium flex-1',
                isLast ? 'text-foreground font-semibold' : colors.text,
              )}>
                {step.label}
              </span>
              {step.badge && (
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-white/80 border border-border text-muted-foreground">
                  {step.badge}
                </span>
              )}
            </div>
            {!isLast && (
              <div className="flex items-start gap-3 py-0.5">
                <div className="ml-[3px] h-4 w-px bg-border" aria-hidden="true" />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

// ── Section ──────────────────────────────────────────────────────────────────

export function SolutionSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

        <div className="grid grid-cols-1 gap-16 lg:grid-cols-2 lg:gap-20 items-center">

          {/* Left — copy */}
          <div>
            <p className="text-sm font-medium text-brand-600 uppercase tracking-widest mb-3">
              The solution
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance mb-6">
              You're not behind.{' '}
              <span className="text-brand-600">You just need direction.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              DevPath connects your academic learning with the practical reality of software
              engineering. Every course is mapped to the skills it builds, the careers it
              supports, and the next steps you should take.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Instead of wondering where Data Structures & Algorithms leads, you can see
              the path from lecture to LeetCode to technical interview — clearly laid out.
            </p>

            {/* The 6-step framework */}
            <div className="space-y-3">
              {[
                { step: 'Course',    desc: 'Start with what you\'re already learning', color: 'bg-violet-500' },
                { step: 'Why it Matters',  desc: 'Understand the real-world relevance', color: 'bg-brand-500' },
                { step: 'Skill',     desc: 'See exactly what competency you\'re building', color: 'bg-blue-500' },
                { step: 'Practice',  desc: 'Turn knowledge into applied ability', color: 'bg-orange-500' },
                { step: 'Career',    desc: 'Connect directly to the role you want', color: 'bg-emerald-500' },
                { step: 'Next Step', desc: 'Always know what to do next', color: 'bg-pink-500' },
              ].map((item, idx) => (
                <div key={item.step} className="flex items-start gap-3">
                  <div className="flex flex-col items-center mt-1.5 flex-shrink-0">
                    <span className={cn('h-2.5 w-2.5 rounded-full', item.color)} aria-hidden="true" />
                    {idx < 5 && <div className="h-6 w-px bg-border mt-0.5" aria-hidden="true" />}
                  </div>
                  <div>
                    <span className="text-sm font-semibold text-foreground">{item.step}</span>
                    <span className="text-sm text-muted-foreground"> — {item.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — flow examples */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {FLOW_EXAMPLES.map((ex) => (
              <FlowCard key={ex.title} example={ex} />
            ))}

            {/* Badge row */}
            <div className="sm:col-span-2 flex flex-wrap gap-2 pt-2">
              {['Foundation courses', 'Core courses', 'Advanced courses', 'Career paths', 'DSA journey', 'Progress tracking'].map((label) => (
                <Badge key={label} variant="secondary" className="text-xs">
                  {label}
                </Badge>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
