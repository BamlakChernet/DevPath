import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Map, Briefcase, Code2, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/utils/cn';

// ── Mini product visual — shows the DevPath concept loop ──────────────────────

interface FlowNode {
  label: string;
  sublabel: string;
  icon: React.ElementType;
  color: string;
  bg: string;
}

const FLOW_NODES: FlowNode[] = [
  { label: 'Courses',    sublabel: 'DSA · OOP · DB',      icon: BookOpen,  color: 'text-violet-600', bg: 'bg-violet-50' },
  { label: 'Skills',     sublabel: 'Problem Solving',      icon: TrendingUp, color: 'text-brand-600',  bg: 'bg-brand-50' },
  { label: 'Practice',   sublabel: 'LeetCode · Projects',  icon: Code2,     color: 'text-blue-600',   bg: 'bg-blue-50' },
  { label: 'Career',     sublabel: 'Software Engineer',    icon: Briefcase, color: 'text-emerald-600', bg: 'bg-emerald-50' },
  { label: 'Next Step',  sublabel: 'Know what to do',      icon: Map,       color: 'text-orange-600', bg: 'bg-orange-50' },
];

function ProductVisual() {
  return (
    <div
      className="relative w-full max-w-sm mx-auto rounded-2xl border border-border bg-card shadow-lg p-6"
      aria-hidden="true"
    >
      {/* Header bar */}
      <div className="flex items-center gap-1.5 mb-5">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-yellow-400" />
        <span className="h-2.5 w-2.5 rounded-full bg-green-400" />
        <span className="ml-3 text-xs font-medium text-muted-foreground tracking-wide">
          DevPath — Your Journey
        </span>
      </div>

      {/* Flow nodes */}
      <div className="flex flex-col gap-2">
        {FLOW_NODES.map((node, idx) => {
          const Icon = node.icon;
          const isLast = idx === FLOW_NODES.length - 1;
          return (
            <div key={node.label}>
              <div className={cn(
                'flex items-center gap-3 rounded-xl px-3 py-2.5',
                node.bg,
              )}>
                <span className={cn('flex h-8 w-8 items-center justify-center rounded-lg bg-white shadow-sm flex-shrink-0', node.color)}>
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <p className={cn('text-sm font-semibold leading-tight', node.color)}>
                    {node.label}
                  </p>
                  <p className="text-xs text-muted-foreground truncate">{node.sublabel}</p>
                </div>
                {idx === 2 && (
                  <Badge variant="in-progress" className="ml-auto flex-shrink-0 text-[10px]">
                    In Progress
                  </Badge>
                )}
                {idx === 3 && (
                  <Badge variant="completed" className="ml-auto flex-shrink-0 text-[10px]">
                    Goal
                  </Badge>
                )}
              </div>
              {!isLast && (
                <div className="flex justify-start pl-5">
                  <div className="h-3 w-px bg-border" />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Progress bar */}
      <div className="mt-4 pt-4 border-t border-border">
        <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
          <span>Overall Progress</span>
          <span className="font-medium text-foreground">40%</span>
        </div>
        <div className="h-1.5 w-full rounded-full bg-secondary overflow-hidden">
          <div
            className="h-full bg-brand-600 rounded-full transition-all duration-1000"
            style={{ width: '40%' }}
          />
        </div>
      </div>
    </div>
  );
}

// ── Hero section ─────────────────────────────────────────────────────────────

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Subtle background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, #6366f1 1px, transparent 0)`,
          backgroundSize: '32px 32px',
        }}
        aria-hidden="true"
      />

      <div className="container mx-auto px-4 sm:px-6 max-w-7xl pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:gap-16 items-center">

          {/* Left — copy */}
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-700 border border-brand-100 mb-6">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-500" aria-hidden="true" />
              Software Engineering Learning Platform
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl text-balance mb-5">
              Lost in your{' '}
              <span className="text-brand-600">Software Engineering</span>{' '}
              journey?
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed mb-8 max-w-lg mx-auto md:mx-0">
              DevPath helps you understand what you're learning, why it matters,
              and what to learn next — connecting your university courses to real
              skills, career paths, and interview preparation.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Button asChild size="lg">
                <Link to="/roadmap">
                  Explore Your Roadmap
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/courses">
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  Explore Courses
                </Link>
              </Button>
            </div>

            {/* Social proof indicators */}
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 justify-center md:justify-start text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-green-500" aria-hidden="true" />
                26 SE courses mapped
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-500" aria-hidden="true" />
                8 career paths
              </span>
              <span className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-violet-500" aria-hidden="true" />
                Guided DSA journey
              </span>
            </div>
          </div>

          {/* Right — product visual */}
          <div className="flex justify-center md:justify-end">
            <ProductVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
