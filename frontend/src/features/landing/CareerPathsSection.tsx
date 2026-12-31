import { Link } from 'react-router-dom';
import { ArrowRight, Monitor, Server, Layers, Code2, Smartphone, Cpu, Cloud, Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { cn } from '@/utils/cn';
import { ALL_CAREERS } from '@/data/careers';
import type { Career } from '@/types/career.types';

// ── Icon map from career icon slug to Lucide component ───────────────────────

const ICON_MAP: Record<string, React.ElementType> = {
  monitor:    Monitor,
  server:     Server,
  layers:     Layers,
  code:       Code2,
  smartphone: Smartphone,
  cpu:        Cpu,
  cloud:      Cloud,
  brain:      Brain,
};

// Colors by demand level
const DEMAND_COLORS: Record<string, string> = {
  high:   'bg-emerald-50 text-emerald-700 border-emerald-200',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  low:    'bg-slate-100 text-slate-600 border-slate-200',
};

// Accent colors per career slot (rotates through brand palette)
const ACCENT_COLORS = [
  'text-brand-600  bg-brand-50',
  'text-blue-600   bg-blue-50',
  'text-emerald-600 bg-emerald-50',
  'text-violet-600  bg-violet-50',
  'text-orange-600  bg-orange-50',
  'text-pink-600    bg-pink-50',
  'text-cyan-600    bg-cyan-50',
  'text-amber-600   bg-amber-50',
];

// Representative skill tags per career — drawn from the technologies array
function getSkillTags(career: Career): string[] {
  // Pick first 4 technologies as skill pill labels
  return career.technologies.slice(0, 4);
}

function CareerCard({ career, idx }: { career: Career; idx: number }) {
  const IconComponent = (career.icon ? ICON_MAP[career.icon] : null) ?? Code2;
  const accent = ACCENT_COLORS[idx % ACCENT_COLORS.length];

  return (
    <Link
      to={`/careers/${career.slug}`}
      className="group block"
      aria-label={`Explore ${career.name} career path`}
    >
      <Card className="h-full transition-all duration-200 hover:shadow-md hover:-translate-y-0.5 hover:border-brand-200">
        <CardContent className="p-5 flex flex-col gap-3 h-full">

          {/* Icon + name row */}
          <div className="flex items-start gap-3">
            <span className={cn(
              'flex h-10 w-10 items-center justify-center rounded-xl flex-shrink-0',
              accent,
            )}>
              <IconComponent className="h-5 w-5" aria-hidden="true" />
            </span>
            <div className="flex-1 min-w-0">
              <h3 className="text-sm font-semibold text-foreground leading-snug group-hover:text-brand-700 transition-colors">
                {career.name}
              </h3>
              {career.demandLevel && (
                <span className={cn(
                  'inline-flex items-center text-[10px] font-medium px-2 py-0.5 rounded-full border mt-1',
                  DEMAND_COLORS[career.demandLevel],
                )}>
                  {career.demandLevel === 'high' ? '↑ High Demand' : career.demandLevel === 'medium' ? 'Medium Demand' : 'Low Demand'}
                </span>
              )}
            </div>
          </div>

          {/* Skill tags */}
          <div className="flex flex-wrap gap-1.5 mt-auto">
            {getSkillTags(career).map((tag) => (
              <span
                key={tag}
                className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground"
              >
                {tag}
              </span>
            ))}
          </div>

        </CardContent>
      </Card>
    </Link>
  );
}

// ── Section ──────────────────────────────────────────────────────────────────

export function CareerPathsSection() {
  // Use real seed data — all 8 careers
  const careers = ALL_CAREERS;

  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4 sm:px-6 max-w-7xl">

        <div className="max-w-2xl mx-auto text-center mb-12">
          <p className="text-sm font-medium text-brand-600 uppercase tracking-widest mb-3">
            Career paths
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl text-balance mb-5">
            Where could your skills take you?
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Software Engineering opens many paths. DevPath maps your courses and skills to real
            career directions so you can make informed choices about what to focus on.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
          {careers.map((career, idx) => (
            <CareerCard key={career.id} career={career} idx={idx} />
          ))}
        </div>

        <div className="text-center">
          <Button asChild>
            <Link to="/careers">
              Explore Career Paths
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>

      </div>
    </section>
  );
}
