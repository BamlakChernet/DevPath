import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/utils/cn';

// ── Mini roadmap node ─────────────────────────────────────────────────────────

interface MiniNode {
  slug: string;
  label: string;
  badge: string;
  badgeVariant: 'foundation' | 'core' | 'advanced';
  detail?: string;
}

interface MiniTrack {
  title: string;
  accent: string;
  dotColor: string;
  nodes: MiniNode[];
}

// Uses real slugs from seed data
const TRACKS: MiniTrack[] = [
  {
    title: 'Core SE track',
    accent: 'from-violet-50 to-brand-50',
    dotColor: 'bg-brand-500',
    nodes: [
      { slug: 'fundamentals-of-programming',  label: 'Fundamentals of Programming', badge: 'Foundation', badgeVariant: 'foundation', detail: 'Logic · Functions · Problem Solving' },
      { slug: 'object-oriented-programming',  label: 'Object-Oriented Programming', badge: 'Core',       badgeVariant: 'core',       detail: 'Encapsulation · Inheritance · Design' },
      { slug: 'data-structures-algorithms',   label: 'Data Structures & Algorithms', badge: 'Core',      badgeVariant: 'core',       detail: 'Arrays · Trees · Graphs · Big-O' },
      { slug: 'database',                     label: 'Database',                     badge: 'Foundation', badgeVariant: 'foundation', detail: 'SQL · Schema Design · Transactions' },
      { slug: 'operating-systems',            label: 'Operating Systems',            badge: 'Core',       badgeVariant: 'core',       detail: 'Processes · Threads · Memory' },
    ],
  },
];

function CourseNode({ node, isLast }: { node: MiniNode; isLast: boolean }) {
  return (
    <div>
      <Link
        to={`/courses/${node.slug}`}
        className="group flex items-start gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-sm hover:border-brand-300 hover:shadow-md transition-all"
      >
        <div className="flex flex-col items-center mt-1 flex-shrink-0">
          <span className="h-2.5 w-2.5 rounded-full bg-brand-500 group-hover:bg-brand-600 transition-colors" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-sm font-semibold text-foreground group-hover:text-brand-700 transition-colors truncate">
              {node.label}
            </span>
            <Badge variant={node.badgeVariant} className="text-[10px] flex-shrink-0">{node.badge}</Badge>
          </div>
          {node.detail && (
            <p className="text-xs text-muted-foreground mt-0.5">{node.detail}</p>
          )}
        </div>
        <ArrowRight className="h-3.5 w-3.5 text-muted-foreground/40 group-hover:text-brand-500 flex-shrink-0 mt-0.5 transition-colors" aria-hidden="true" />
      </Link>
      {!isLast && (
        <div className="flex ml-5 py-0.5">
          <div className="h-4 w-px bg-border" aria-hidden="true" />
        </div>
      )}
    </div>
  );
}

// ── Section ──────────────────────────────────────────────────────────────────

export function CourseConnectionsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:gap-16 items-center">

          {/* Left — mini roadmap */}
          <div>
            {TRACKS.map((track) => (
              <div key={track.title}>
                <div className="flex items-center gap-2 mb-4">
                  <span className={cn('h-2 w-2 rounded-full', track.dotColor)} aria-hidden="true" />
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-widest">
                    {track.title}
                  </p>
                </div>
                <div className="flex flex-col gap-0">
                  {track.nodes.map((node, idx) => (
                    <CourseNode
                      key={node.slug}
                      node={node}
                      isLast={idx === track.nodes.length - 1}
                    />
                  ))}
                </div>
              </div>
            ))}

            <p className="text-xs text-muted-foreground mt-4 pl-1">
              Click any course to explore its full content →
            </p>
          </div>

          {/* Right — copy */}
          <div className="text-center lg:text-left order-first lg:order-last">
            <p className="text-sm font-medium text-brand-600 uppercase tracking-widest mb-3">
              Course connections
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance mb-5">
              Your courses are{' '}
              <span className="text-brand-600">connected.</span>
            </h2>
            <p className="text-muted-foreground leading-relaxed mb-5">
              Stop seeing your courses as isolated subjects. Every course builds on
              the previous one and opens the door to the next. DevPath maps the full
              curriculum as a connected graph.
            </p>
            <p className="text-muted-foreground leading-relaxed mb-8">
              See exactly which courses are prerequisites, which open new paths,
              and how your current position maps to your career goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <Button asChild>
                <Link to="/roadmap">
                  View Full Roadmap
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline">
                <Link to="/courses">Browse All 26 Courses</Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
