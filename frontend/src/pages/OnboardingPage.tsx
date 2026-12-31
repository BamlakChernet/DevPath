/**
 * OnboardingPage — Lightweight Student Quick-Start
 *
 * No account or auth required. Helps students choose the right entry point
 * into DevPath based on where they currently are in their SE journey.
 */

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Briefcase, Code2, Compass, LayoutDashboard, Map as MapIcon } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/utils/cn';

interface StartingGoal {
  id: string;
  label: string;
  description: string;
  icon: React.ElementType;
  steps: { label: string; detail: string; to: string }[];
}

const STARTING_GOALS: StartingGoal[] = [
  {
    id: 'beginner',
    label: 'Just starting out',
    description: 'New to Software Engineering and want to build strong foundations first.',
    icon: Compass,
    steps: [
      {
        label: 'Start with Fundamentals of Programming',
        detail: 'Understand why variables, control flow, and functions underpin every role.',
        to: '/courses/fundamentals-of-programming',
      },
      {
        label: 'See the full curriculum map',
        detail: 'Preview how Year 2 foundation courses unlock Year 3 and Year 4 subjects.',
        to: '/roadmap?course=fundamentals-of-programming',
      },
      {
        label: 'Explore Software Engineering careers',
        detail: 'Browse 8 common career paths to see where these foundations can lead.',
        to: '/careers',
      },
    ],
  },
  {
    id: 'student',
    label: 'Taking Year 2–3 courses',
    description: 'Currently studying core courses and want to see how everything connects.',
    icon: BookOpen,
    steps: [
      {
        label: 'Browse the Course Explorer',
        detail: 'Filter all 26 courses by academic year and track the ones you are taking.',
        to: '/courses',
      },
      {
        label: 'Explore the interactive Roadmap',
        detail: 'Click any course to see its prerequisites, related courses, and what it unlocks.',
        to: '/roadmap',
      },
      {
        label: 'Track your progress on the Dashboard',
        detail: 'Monitor completed, active, and review courses in one view.',
        to: '/dashboard',
      },
    ],
  },
  {
    id: 'interviews',
    label: 'Preparing for interviews',
    description: 'Ready to connect coursework to DSA practice and coding interviews.',
    icon: Code2,
    steps: [
      {
        label: 'Open the Data Structures & Algorithms course',
        detail: 'See why DSA matters, what skills it builds, and how it maps to real systems.',
        to: '/courses/data-structures-algorithms',
      },
      {
        label: 'Start the DSA & LeetCode Journey',
        detail: 'Follow the 10-topic progression order with beginner LeetCode guidance.',
        to: '/dsa',
      },
      {
        label: 'Begin with Arrays',
        detail: 'Track problems solved and review classic interview patterns step by step.',
        to: '/dsa/arrays',
      },
    ],
  },
  {
    id: 'careers',
    label: 'Exploring career paths',
    description: 'Want to know which courses and skills match specific SE roles.',
    icon: Briefcase,
    steps: [
      {
        label: 'Compare 8 Software Engineering career paths',
        detail: 'Review technologies, demand levels, and interview topics side by side.',
        to: '/careers',
      },
      {
        label: 'Inspect Backend Engineer path',
        detail: 'See how Database, Operating Systems, and DSA connect to backend work.',
        to: '/careers/backend-engineer',
      },
      {
        label: 'Check your Dashboard',
        detail: 'See which courses you have completed and what prerequisites come next.',
        to: '/dashboard',
      },
    ],
  },
];

export default function OnboardingPage() {
  const [selectedId, setSelectedId] = useState<string>('student');
  const activeGoal = STARTING_GOALS.find((g) => g.id === selectedId) ?? STARTING_GOALS[0];

  return (
    <div className="container mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <div className="text-center mb-10">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-sm font-medium text-brand-700">
          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
          Quick Start — No account needed
        </div>

        <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
          Where are you in your Software Engineering journey?
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Choose what fits you best right now and DevPath will point you straight to the most useful place to start.
        </p>
      </div>

      {/* Goal selector */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 mb-8">
        {STARTING_GOALS.map((goal) => {
          const Icon = goal.icon;
          const active = goal.id === selectedId;
          return (
            <button
              key={goal.id}
              type="button"
              onClick={() => setSelectedId(goal.id)}
              aria-pressed={active}
              className={cn(
                'flex items-start gap-3.5 rounded-xl border p-4 text-left transition-all',
                active
                  ? 'border-brand-600 bg-brand-50/70 ring-2 ring-brand-500/20'
                  : 'border-border bg-card hover:border-brand-300',
              )}
            >
              <span
                className={cn(
                  'flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg',
                  active ? 'bg-brand-600 text-white' : 'bg-muted text-muted-foreground',
                )}
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-foreground">{goal.label}</p>
                <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                  {goal.description}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Recommended path */}
      <section className="rounded-xl border border-border bg-card p-6" aria-labelledby="recommended-path-heading">
        <h2 id="recommended-path-heading" className="text-lg font-bold text-foreground mb-1">
          Recommended starting path
        </h2>
        <p className="text-xs text-muted-foreground mb-5">
          Tailored for: <span className="font-medium text-foreground">{activeGoal.label}</span>
        </p>

        <ol className="space-y-3">
          {activeGoal.steps.map((step, idx) => (
            <li key={step.to}>
              <Link
                to={step.to}
                className="group flex items-center gap-4 rounded-xl border border-border bg-background p-4 hover:border-brand-300 hover:bg-brand-50/30 transition-all"
              >
                <span
                  className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-brand-100 text-sm font-bold text-brand-700"
                  aria-hidden="true"
                >
                  {idx + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground group-hover:text-brand-700">
                    {step.label}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{step.detail}</p>
                </div>
                <ArrowRight className="h-4 w-4 flex-shrink-0 text-muted-foreground group-hover:text-brand-600" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* Direct shortcuts */}
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Button asChild variant="outline" size="sm">
          <Link to="/courses">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            All Courses
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/roadmap">
            <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
            Roadmap
          </Link>
        </Button>
        <Button asChild variant="outline" size="sm">
          <Link to="/dashboard">
            <LayoutDashboard className="h-3.5 w-3.5" aria-hidden="true" />
            Dashboard
          </Link>
        </Button>
      </div>
    </div>
  );
}
