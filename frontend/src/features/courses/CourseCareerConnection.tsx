/**
 * CourseCareerConnection — Section 7
 * Which careers use knowledge from this course.
 * Uses the existing ALL_CAREERS data — looks for keyword matches
 * against course skills and interview topics.
 */

import { Link } from 'react-router-dom';
import type { LucideIcon } from 'lucide-react';
import {
  Code2, Monitor, Server, Layers, Smartphone, Cpu, Cloud, Brain, ArrowRight,
} from 'lucide-react';
import { cn } from '@/utils/cn';
import { ALL_CAREERS } from '@/data/careers';
import { getCareerSlugsForCourse } from '@/data/courseCareerMap';
import type { Course } from '@/types/course.types';
import type { Career } from '@/types/career.types';

// Map icon name strings from career data to Lucide components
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

const DEMAND_COLORS: Record<string, string> = {
  high: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  medium: 'bg-yellow-50 text-yellow-700 border-yellow-200',
  low: 'bg-slate-50 text-slate-600 border-slate-200',
};

interface CourseCareerConnectionProps {
  course: Course;
}

export function CourseCareerConnection({ course }: CourseCareerConnectionProps) {
  // Resolve career slugs for this course, fall back to all high-demand careers
  const careerSlugs = getCareerSlugsForCourse(course.slug);
  const relevantCareers: Career[] = careerSlugs
    ? ALL_CAREERS.filter((c) => careerSlugs.includes(c.slug))
    : ALL_CAREERS.filter((c) => c.demandLevel === 'high').slice(0, 4);

  if (relevantCareers.length === 0) return null;

  return (
    <section aria-labelledby="careers-heading">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2
            id="careers-heading"
            className="text-xl font-bold tracking-tight text-foreground"
          >
            Career connections
          </h2>
          <p className="text-sm text-muted-foreground mt-0.5">
            Roles that use knowledge from this course
          </p>
        </div>
        <Link
          to="/careers"
          className="hidden sm:inline-flex items-center gap-1.5 text-xs text-brand-600 hover:text-brand-700 font-medium transition-colors"
          aria-label="Explore all career paths"
        >
          All careers
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </Link>
      </div>

      <ul
        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
        role="list"
        aria-label="Relevant career paths"
      >
        {relevantCareers.map((career) => {
          const Icon: LucideIcon = (career.icon ? CAREER_ICONS[career.icon] : undefined) ?? Code2;
          const demandClass = career.demandLevel
            ? DEMAND_COLORS[career.demandLevel]
            : DEMAND_COLORS.medium;

          return (
            <li key={career.slug}>
              <Link
                to={`/careers/${career.slug}`}
                className="group flex items-start gap-3 rounded-lg border border-border bg-card p-4 hover:border-brand-200 hover:shadow-sm transition-all"
                aria-label={`${career.name} career path`}
              >
                <div
                  className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-muted"
                  aria-hidden="true"
                >
                  <Icon className="h-4 w-4 text-muted-foreground group-hover:text-brand-600 transition-colors" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-sm font-semibold text-foreground group-hover:text-brand-700 transition-colors">
                      {career.name}
                    </p>
                    {career.demandLevel && (
                      <span
                        className={cn(
                          'flex-shrink-0 rounded-full border px-2 py-0.5 text-[10px] font-medium',
                          demandClass,
                        )}
                      >
                        {career.demandLevel === 'high' ? '↑ High Demand' : career.demandLevel === 'medium' ? 'Medium' : 'Low'}
                      </span>
                    )}
                  </div>
                  {career.description && (
                    <p className="mt-0.5 text-xs text-muted-foreground line-clamp-2">
                      {career.description}
                    </p>
                  )}
                </div>
              </Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
