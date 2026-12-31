import { Link } from 'react-router-dom';
import { CheckCircle2, Circle, ArrowRight as ArrowRightIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

// ── Illustrative dashboard preview ───────────────────────────────────────────
// Visual preview only; the live dashboard at /dashboard reads localStorage.

interface ProgressItem {
  label: string;
  percentage: number;
  color: string;
}

const PROGRESS_ITEMS: ProgressItem[] = [
  { label: 'Courses',   percentage: 38, color: 'bg-violet-500' },
  { label: 'Skills',    percentage: 55, color: 'bg-brand-600' },
  { label: 'DSA Topics', percentage: 30, color: 'bg-blue-500' },
];

type CourseStatus = 'completed' | 'in-progress' | 'started' | 'not-started';

interface MockCourse {
  name: string;
  status: CourseStatus;
}

const MOCK_COURSES: MockCourse[] = [
  { name: 'Fundamentals of Programming', status: 'completed' },
  { name: 'Database',                    status: 'completed' },
  { name: 'Object-Oriented Programming', status: 'in-progress' },
  { name: 'Data Structures & Algorithms', status: 'started' },
  { name: 'Operating Systems',           status: 'not-started' },
];

const STATUS_CONFIG: Record<CourseStatus, { icon: React.ReactNode; label: string; style: string }> = {
  'completed':   { icon: <CheckCircle2 className="h-4 w-4 text-emerald-600" aria-hidden="true" />, label: 'Completed',   style: 'text-emerald-700' },
  'in-progress': { icon: <ArrowRightIcon className="h-4 w-4 text-blue-600" aria-hidden="true" />,  label: 'In Progress', style: 'text-blue-700' },
  'started':     { icon: <ArrowRightIcon className="h-4 w-4 text-yellow-600" aria-hidden="true" />, label: 'Started',    style: 'text-yellow-700' },
  'not-started': { icon: <Circle className="h-4 w-4 text-muted-foreground/50" aria-hidden="true" />, label: 'Not Started', style: 'text-muted-foreground' },
};

function DashboardMockup() {
  return (
    <div
      className="w-full max-w-md mx-auto rounded-2xl border border-border bg-card shadow-lg overflow-hidden"
      aria-hidden="true"
    >
      {/* Title bar */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-border bg-muted/30">
        <div>
          <p className="text-sm font-bold text-foreground">DevPath Journey</p>
          <p className="text-xs text-muted-foreground">Your progress at a glance</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-2xl font-bold text-brand-600">41</span>
          <span className="text-xs text-muted-foreground">%</span>
        </div>
      </div>

      {/* Progress bars */}
      <div className="px-5 py-4 border-b border-border space-y-3">
        {PROGRESS_ITEMS.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-xs mb-1.5">
              <span className="font-medium text-foreground">{item.label}</span>
              <span className="text-muted-foreground">{item.percentage}%</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
              <div
                className={cn('h-full rounded-full', item.color)}
                style={{ width: `${item.percentage}%` }}
              />
            </div>
          </div>
        ))}
      </div>

      {/* Focus area */}
      <div className="px-5 py-3 border-b border-border bg-brand-50/60">
        <p className="text-[10px] font-bold text-brand-700 uppercase tracking-widest mb-1">
          Current Focus
        </p>
        <p className="text-sm font-semibold text-brand-800">Data Structures & Algorithms</p>
        <p className="text-xs text-brand-700 mt-0.5">
          Next: Arrays → Hash Maps → Two Pointers
        </p>
      </div>

      {/* Course list */}
      <div className="px-5 py-4">
        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-3">
          Courses
        </p>
        <ul className="space-y-2" role="list">
          {MOCK_COURSES.map((course) => {
            const config = STATUS_CONFIG[course.status];
            return (
              <li key={course.name} className="flex items-center gap-2.5">
                {config.icon}
                <span className={cn('text-xs flex-1 min-w-0 truncate', config.style)}>
                  {course.name}
                </span>
                <span className={cn('text-[10px] font-medium flex-shrink-0', config.style)}>
                  {config.label}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

// ── Section ──────────────────────────────────────────────────────────────────

export function ProgressSection() {
  return (
    <section className="py-20 md:py-28 bg-muted/40 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">

          {/* Left — copy */}
          <div className="text-center lg:text-left">
            <p className="text-sm font-medium text-brand-600 uppercase tracking-widest mb-3">
              Progress tracking
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance mb-6">
              Your journey should be{' '}
              <span className="text-brand-600">visible.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Progress means more than a grade. DevPath tracks where you are in
              your learning journey — across courses, skills, and DSA preparation.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {[
                { label: 'Not Started',  desc: 'Yet to begin',             color: 'bg-slate-100 text-slate-600' },
                { label: 'In Progress',  desc: 'Actively learning',        color: 'bg-blue-100 text-blue-700' },
                { label: 'Completed',    desc: 'Done and understood',      color: 'bg-emerald-100 text-emerald-700' },
              ].map((state) => (
                <div key={state.label} className="rounded-xl border border-border bg-card p-4 text-center">
                  <span className={cn(
                    'inline-block text-xs font-semibold px-2 py-0.5 rounded-full mb-2',
                    state.color,
                  )}>
                    {state.label}
                  </span>
                  <p className="text-xs text-muted-foreground">{state.desc}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3">
              <Button asChild>
                <Link to="/dashboard">
                  Open Your Dashboard
                  <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <span className="text-xs text-muted-foreground">
                Preview shown — your dashboard tracks your real courses, skills, and DSA progress.
              </span>
            </div>
          </div>

          {/* Right — dashboard mockup */}
          <div className="flex justify-center lg:justify-end">
            <DashboardMockup />
          </div>

        </div>
      </div>
    </section>
  );
}
