/**
 * CareersPage — Career Explorer
 *
 * Shows all Software Engineering career paths from static seed data,
 * linked bidirectionally with university courses via COURSE_CAREER_MAP.
 */

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  ArrowRight,
  Brain,
  Cloud,
  Code2,
  Cpu,
  Layers,
  Monitor,
  Server,
  Smartphone,
} from 'lucide-react';
import { PageContainer } from '@/components/common';
import { ALL_CAREERS } from '@/data/careers';
import { getCourseSlugsForCareer } from '@/data/courseCareerMap';
import { cn } from '@/utils/cn';
import { formatDemandLevel } from '@/utils/formatters';
import type { DemandLevel } from '@/types/career.types';

const CAREER_ICONS: Record<string, LucideIcon> = {
  code: Code2,
  monitor: Monitor,
  server: Server,
  layers: Layers,
  smartphone: Smartphone,
  cpu: Cpu,
  cloud: Cloud,
  brain: Brain,
};

const DEMAND_BADGE_STYLES: Record<DemandLevel, string> = {
  high: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  low: 'bg-slate-50 text-slate-600 border-slate-200',
};

const DEMAND_FILTERS: { label: string; value: DemandLevel | undefined }[] = [
  { label: 'All Paths', value: undefined },
  { label: 'High Demand', value: 'high' },
  { label: 'Medium Demand', value: 'medium' },
];

export default function CareersPage() {
  const [selectedDemand, setSelectedDemand] = useState<DemandLevel | undefined>(undefined);

  const filteredCareers = useMemo(
    () =>
      selectedDemand
        ? ALL_CAREERS.filter((c) => c.demandLevel === selectedDemand)
        : ALL_CAREERS,
    [selectedDemand],
  );

  return (
    <PageContainer
      title="Career Paths"
      description="Explore Software Engineering career paths and see which university courses, technologies, and interview topics support each role."
    >
      {/* Educational data notice */}
      <div className="mb-6 rounded-lg border border-border bg-muted/40 px-4 py-3 text-xs text-muted-foreground">
        These career profiles are educational sample data showing general Software Engineering paths — not claims about any specific company&apos;s hiring requirements.
      </div>

      {/* Filter pills */}
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {DEMAND_FILTERS.map((f) => (
          <button
            key={f.label}
            type="button"
            onClick={() => setSelectedDemand(f.value)}
            aria-pressed={selectedDemand === f.value}
            className={cn(
              'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
              selectedDemand === f.value
                ? 'border-brand-600 bg-brand-600 text-white'
                : 'border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            {f.label}
          </button>
        ))}

        <span className="ml-auto text-xs text-muted-foreground">
          Showing {filteredCareers.length} of {ALL_CAREERS.length} career paths
        </span>
      </div>

      {/* Career cards grid */}
      <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3" role="list">
        {filteredCareers.map((career) => {
          const Icon: LucideIcon = (career.icon ? CAREER_ICONS[career.icon] : undefined) ?? Code2;
          const courseCount = getCourseSlugsForCareer(career.slug).length;

          return (
            <li key={career.slug}>
              <Link
                to={`/careers/${career.slug}`}
                className="group flex h-full flex-col rounded-xl border border-border bg-card p-5 transition-all hover:border-brand-300 hover:shadow-sm"
                aria-label={`Explore ${career.name}`}
              >
                <div className="mb-4 flex items-start justify-between gap-3">
                  <div
                    className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  {career.demandLevel && (
                    <span
                      className={cn(
                        'inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-medium',
                        DEMAND_BADGE_STYLES[career.demandLevel],
                      )}
                    >
                      {formatDemandLevel(career.demandLevel)}
                    </span>
                  )}
                </div>

                <h2 className="text-base font-bold text-foreground group-hover:text-brand-700 transition-colors">
                  {career.name}
                </h2>

                {career.description && (
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                    {career.description}
                  </p>
                )}

                {/* Technologies preview */}
                {career.technologies.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {career.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                    {career.technologies.length > 4 && (
                      <span className="rounded-md bg-muted px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                        +{career.technologies.length - 4}
                      </span>
                    )}
                  </div>
                )}

                <div className="mt-5 flex items-center justify-between border-t border-border pt-3 text-xs">
                  <span className="text-muted-foreground">
                    {courseCount} linked course{courseCount === 1 ? '' : 's'}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-brand-600 group-hover:text-brand-700">
                    Explore path
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </PageContainer>
  );
}
