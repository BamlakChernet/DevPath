/**
 * RoadmapPage — Interactive Curriculum Roadmap
 *
 * Visualizes all 26 courses and all 48 typed relationships from
 * courseRelationships.ts using ReactFlow, plus an accessible List view.
 */

import { useMemo, useState, useEffect, useCallback } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import ReactFlow, {
  Background,
  Controls,
  MarkerType,
  MiniMap,
  type Edge,
  type Node,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { ArrowLeft, ArrowRight, GitBranch, List, Map as MapIcon, X } from 'lucide-react';
import { PageContainer, PageError, PageLoader } from '@/components/common';
import { Badge, Button } from '@/components/ui';
import { RoadmapCourseNode, type RoadmapCourseNodeData } from '@/features/roadmap';
import type { NodeProps } from 'reactflow';

function ColumnHeaderNode({ data }: NodeProps<{ label: string; colorClass: string }>) {
  return (
    <div
      className={cn(
        'w-[228px] rounded-md border border-border bg-card/95 px-3 py-1.5 text-center text-[11px] font-bold uppercase tracking-wider shadow-sm pointer-events-none select-none',
        data.colorClass,
      )}
    >
      {data.label}
    </div>
  );
}
import { ALL_COURSES, getCourseBySlug } from '@/data/courses';
import { getRelationshipsForCourse } from '@/data/courseRelationships';
import { useCourseGraph } from '@/hooks/useCourses';
import { useCourseProgressList } from '@/hooks/useProgress';
import { cn } from '@/utils/cn';
import { CATEGORY_COLORS, formatCategory, formatYear } from '@/utils/formatters';
import { EDGE_COLORS, EDGE_LABELS, getConnectedEdges } from '@/utils/graphUtils';
import { PROGRESS_COLORS, PROGRESS_LABELS } from '@/utils/progressUtils';
import type { Course, RelationshipType } from '@/types/course.types';
import type { ProgressStatus } from '@/types/progress.types';

const NODE_TYPES = { courseNode: RoadmapCourseNode, columnHeader: ColumnHeaderNode };

const EDGE_TYPES_LIST: RelationshipType[] = [
  'prerequisite',
  'builds_on',
  'leads_to',
  'related_to',
];

const YEAR_COLUMN_X: Record<number, number> = {
  2: 40,
  3: 410,
  4: 780,
};

const NODE_GAP_Y = 104;

// Order courses nicely within each year column so core demo flow stays readable
const PREFERRED_ORDER: Record<string, number> = {
  'fundamentals-of-programming': 0,
  'fundamentals-of-programming-ii': 1,
  'discrete-mathematics': 2,
  database: 3,
  'data-communication': 4,
  'digital-logic-design': 5,
  'object-oriented-programming': 0,
  'data-structures-algorithms': 1,
  'advanced-programming': 2,
  'internet-programming-i': 3,
  'internet-programming-ii': 4,
  'systems-analysis-modeling': 5,
  'software-requirements-engineering': 6,
  'computer-organization-architecture': 7,
  'operating-systems': 8,
  'formal-languages-automata': 9,
};

export default function RoadmapPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCourseParam = searchParams.get('course') ?? undefined;

  const { graph, loading, error } = useCourseGraph();
  const { progress: progressList } = useCourseProgressList();

  const [selectedSlug, setSelectedSlug] = useState<string | null>(
    initialCourseParam && getCourseBySlug(initialCourseParam) ? initialCourseParam : null,
  );
  const [yearFilter, setYearFilter] = useState<number | undefined>(undefined);
  const [activeEdgeTypes, setActiveEdgeTypes] = useState<Set<RelationshipType>>(
    () => new Set(EDGE_TYPES_LIST),
  );
  const [viewMode, setViewMode] = useState<'map' | 'list'>(() =>
    typeof window !== 'undefined' && window.innerWidth < 768 ? 'list' : 'map',
  );

  useEffect(() => {
    const param = searchParams.get('course');
    if (param && getCourseBySlug(param)) {
      setSelectedSlug(param);
    }
  }, [searchParams]);

  const progressMap = useMemo(
    () => new Map<string, ProgressStatus>(progressList.map((p) => [p.courseSlug, p.status])),
    [progressList],
  );

  const availableYears = useMemo(
    () =>
      Array.from(
        new Set(ALL_COURSES.map((c) => c.academicYear).filter((y): y is number => y !== undefined)),
      ).sort((a, b) => a - b),
    [],
  );

  const toggleEdgeType = useCallback((type: RelationshipType) => {
    setActiveEdgeTypes((prev) => {
      const next = new Set(prev);
      if (next.has(type)) {
        if (next.size > 1) next.delete(type);
      } else {
        next.add(type);
      }
      return next;
    });
  }, []);

  const selectCourse = useCallback(
    (slug: string | null) => {
      setSelectedSlug(slug);
      const next = new URLSearchParams(searchParams);
      if (slug) next.set('course', slug);
      else next.delete('course');
      setSearchParams(next, { replace: true });
    },
    [searchParams, setSearchParams],
  );

  // Connected neighbor slugs for highlighting
  const connectedSlugs = useMemo(() => {
    if (!graph || !selectedSlug) return new Set<string>();
    const set = new Set<string>([selectedSlug]);
    const connected = getConnectedEdges(graph, selectedSlug).filter((e) =>
      activeEdgeTypes.has(e.type),
    );
    for (const e of connected) {
      set.add(e.from);
      set.add(e.to);
    }
    return set;
  }, [graph, selectedSlug, activeEdgeTypes]);

  const nodes: Node[] = useMemo(() => {
    if (!graph) return [];

    const byYear = new Map<number, typeof graph.nodes>();
    for (const n of graph.nodes) {
      const yr = n.academicYear ?? 3;
      if (!byYear.has(yr)) byYear.set(yr, []);
      byYear.get(yr)!.push(n);
    }

    const result: Node[] = [];
    const headerMeta: Record<number, { label: string; colorClass: string }> = {
      2: { label: 'Year 2 — Foundation', colorClass: 'text-violet-700 border-violet-200' },
      3: { label: 'Year 3 — Core', colorClass: 'text-blue-700 border-blue-200' },
      4: { label: 'Year 4 — Advanced', colorClass: 'text-emerald-700 border-emerald-200' },
    };

    for (const [yr, yearNodes] of [...byYear.entries()].sort(([a], [b]) => a - b)) {
      const sorted = [...yearNodes].sort((a, b) => {
        const oa = PREFERRED_ORDER[a.slug] ?? 99;
        const ob = PREFERRED_ORDER[b.slug] ?? 99;
        if (oa !== ob) return oa - ob;
        return a.name.localeCompare(b.name);
      });

      const baseX = YEAR_COLUMN_X[yr] ?? (yr - 2) * 370 + 40;
      const offsetY = yr === 2 ? 120 : 68;

      if (headerMeta[yr]) {
        result.push({
          id: `__header_year_${yr}`,
          type: 'columnHeader',
          position: { x: baseX, y: 12 },
          data: headerMeta[yr],
          draggable: false,
          selectable: false,
          focusable: false,
        });
      }

      sorted.forEach((courseNode, idx) => {
        const matchesYear = yearFilter === undefined || courseNode.academicYear === yearFilter;
        const isSelected = selectedSlug === courseNode.slug;
        const isHighlighted = selectedSlug ? connectedSlugs.has(courseNode.slug) : false;
        const isDimmed = selectedSlug
          ? !isHighlighted
          : !matchesYear;

        result.push({
          id: courseNode.slug,
          type: 'courseNode',
          position: { x: baseX, y: offsetY + idx * NODE_GAP_Y },
          data: {
            slug: courseNode.slug,
            name: courseNode.name,
            academicYear: courseNode.academicYear,
            category: courseNode.category,
            progressStatus: progressMap.get(courseNode.slug) ?? 'not_started',
            isSelected,
            isHighlighted,
            isDimmed,
          } satisfies RoadmapCourseNodeData,
          draggable: false,
          selectable: true,
        });
      });
    }

    return result;
  }, [graph, selectedSlug, connectedSlugs, yearFilter, progressMap]);

  const edges: Edge[] = useMemo(() => {
    if (!graph) return [];

    const yearSlugSet = new Set(
      graph.nodes
        .filter((n) => yearFilter === undefined || n.academicYear === yearFilter)
        .map((n) => n.slug),
    );

    return graph.edges
      .filter((e) => activeEdgeTypes.has(e.type))
      .map((e, idx) => {
        const touchesSelected =
          selectedSlug !== null && (e.from === selectedSlug || e.to === selectedSlug);
        const touchesYear =
          yearFilter === undefined || yearSlugSet.has(e.from) || yearSlugSet.has(e.to);
        const active = selectedSlug ? touchesSelected : touchesYear;
        const color = EDGE_COLORS[e.type];

        return {
          id: `${e.from}-${e.to}-${e.type}-${idx}`,
          source: e.from,
          target: e.to,
          type: 'smoothstep',
          animated: touchesSelected && e.type === 'prerequisite',
          style: {
            stroke: color,
            strokeWidth: touchesSelected ? 2.6 : e.weight === 3 ? 1.8 : 1.2,
            strokeDasharray: e.type === 'related_to' ? '5 4' : undefined,
            opacity: active ? (selectedSlug ? 0.95 : 0.42) : 0.08,
          },
          markerEnd: {
            type: MarkerType.ArrowClosed,
            color,
            width: 14,
            height: 14,
          },
        };
      });
  }, [graph, activeEdgeTypes, selectedSlug, yearFilter]);

  const selectedCourse: Course | undefined = selectedSlug
    ? getCourseBySlug(selectedSlug)
    : undefined;

  const selectedRelationships = useMemo(() => {
    if (!selectedSlug) return null;
    const { incoming, outgoing } = getRelationshipsForCourse(selectedSlug);
    const resolve = (slug: string) => getCourseBySlug(slug);
    return {
      prerequisites: incoming
        .filter((e) => e.type === 'prerequisite')
        .map((e) => resolve(e.from))
        .filter((c): c is Course => !!c),
      buildsOn: incoming
        .filter((e) => e.type === 'builds_on')
        .map((e) => resolve(e.from))
        .filter((c): c is Course => !!c),
      leadsTo: outgoing
        .filter((e) => e.type === 'leads_to' || e.type === 'builds_on')
        .map((e) => resolve(e.to))
        .filter((c): c is Course => !!c),
      relatedTo: [
        ...incoming.filter((e) => e.type === 'related_to').map((e) => e.from),
        ...outgoing.filter((e) => e.type === 'related_to').map((e) => e.to),
      ]
        .map(resolve)
        .filter((c): c is Course => !!c),
    };
  }, [selectedSlug]);

  if (loading) return <PageLoader message="Loading curriculum roadmap…" />;
  if (error || !graph) return <PageError message={error ?? 'Failed to load roadmap data.'} />;

  return (
    <PageContainer
      title="Curriculum Roadmap"
      description="Explore how every Software Engineering course connects — click any course to highlight prerequisites, progression, and related paths."
    >
      {/* ── Controls toolbar ─────────────────────────────────────────────── */}
      <div className="mb-5 space-y-3 rounded-xl border border-border bg-card p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Year filters */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-medium text-muted-foreground mr-1">Highlight year:</span>
            <button
              type="button"
              onClick={() => setYearFilter(undefined)}
              aria-pressed={yearFilter === undefined}
              className={cn(
                'rounded-full px-3 py-1 text-xs font-medium border transition-colors',
                yearFilter === undefined
                  ? 'bg-brand-600 text-white border-brand-600'
                  : 'border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted',
              )}
            >
              All Years
            </button>
            {availableYears.map((yr) => (
              <button
                key={yr}
                type="button"
                onClick={() => setYearFilter(yr)}
                aria-pressed={yearFilter === yr}
                className={cn(
                  'rounded-full px-3 py-1 text-xs font-medium border transition-colors',
                  yearFilter === yr
                    ? 'bg-brand-600 text-white border-brand-600'
                    : 'border-border bg-background text-muted-foreground hover:text-foreground hover:bg-muted',
                )}
              >
                Year {yr}
              </button>
            ))}
          </div>

          {/* View mode toggle */}
          <div className="flex items-center gap-1 rounded-lg border border-border bg-muted/40 p-1 self-start lg:self-auto">
            <button
              type="button"
              onClick={() => setViewMode('map')}
              aria-pressed={viewMode === 'map'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors',
                viewMode === 'map'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Map View
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-pressed={viewMode === 'list'}
              className={cn(
                'inline-flex items-center gap-1.5 rounded-md px-3 py-1 text-xs font-medium transition-colors',
                viewMode === 'list'
                  ? 'bg-background text-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground',
              )}
            >
              <List className="h-3.5 w-3.5" aria-hidden="true" />
              List View
            </button>
          </div>
        </div>

        {/* Edge type toggles / legend */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-border">
          <span className="text-xs font-medium text-muted-foreground mr-1">Relationships:</span>
          {EDGE_TYPES_LIST.map((type) => {
            const active = activeEdgeTypes.has(type);
            return (
              <button
                key={type}
                type="button"
                onClick={() => toggleEdgeType(type)}
                aria-pressed={active}
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
                  active
                    ? 'border-border bg-background text-foreground'
                    : 'border-dashed border-border bg-muted/30 text-muted-foreground opacity-60',
                )}
              >
                <span
                  className={cn(
                    'h-0.5 w-4 rounded-full',
                    type === 'related_to' && 'border-t-2 border-dashed bg-transparent',
                  )}
                  style={{
                    backgroundColor: type === 'related_to' ? 'transparent' : EDGE_COLORS[type],
                    borderColor: EDGE_COLORS[type],
                  }}
                  aria-hidden="true"
                />
                {EDGE_LABELS[type]}
              </button>
            );
          })}

          <span className="ml-auto text-xs text-muted-foreground hidden sm:inline">
            {graph.nodes.length} courses · {graph.edges.length} connections
          </span>
        </div>
      </div>

      {/* ── Main content: Graph / List + Selected Course Inspector ────────── */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className={cn(selectedCourse ? 'lg:col-span-3' : 'lg:col-span-4')}>
          {viewMode === 'map' ? (
            <div className="overflow-hidden rounded-xl border border-border bg-slate-50/70">
              <div className="h-[680px] w-full sm:h-[760px]">
                <ReactFlow
                  nodes={nodes}
                  edges={edges}
                  nodeTypes={NODE_TYPES}
                  onNodeClick={(_, node) => {
                    if (node.type === 'columnHeader') return;
                    selectCourse(selectedSlug === node.id ? null : node.id);
                  }}
                  onPaneClick={() => selectCourse(null)}
                  fitView
                  fitViewOptions={{ padding: 0.08 }}
                  minZoom={0.25}
                  maxZoom={1.6}
                  proOptions={{ hideAttribution: true }}
                >
                  <Background gap={24} size={1} color="#e2e8f0" />
                  <Controls showInteractive={false} />
                  <MiniMap
                    pannable
                    zoomable
                    nodeColor={(n) => {
                      if (n.type === 'columnHeader') return 'transparent';
                      const d = n.data as RoadmapCourseNodeData;
                      if (d.category === 'foundation') return '#8b5cf6';
                      if (d.category === 'core') return '#3b82f6';
                      if (d.category === 'advanced') return '#10b981';
                      return '#94a3b8';
                    }}
                    className="!hidden sm:!block"
                  />
                </ReactFlow>
              </div>
            </div>
          ) : (
            <div className="space-y-8">
              {availableYears
                .filter((yr) => yearFilter === undefined || yr === yearFilter)
                .map((yr) => {
                  const yearCourses = ALL_COURSES.filter((c) => c.academicYear === yr);
                  return (
                    <section key={yr} aria-labelledby={`roadmap-list-year-${yr}`}>
                      <h2
                        id={`roadmap-list-year-${yr}`}
                        className="mb-3 text-sm font-semibold uppercase tracking-widest text-muted-foreground"
                      >
                        {formatYear(yr)} ({yearCourses.length})
                      </h2>
                      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2" role="list">
                        {yearCourses.map((course) => {
                          const { incoming, outgoing } = getRelationshipsForCourse(course.slug);
                          const prereqs = incoming.filter((e) => e.type === 'prerequisite').length;
                          const unlocks = outgoing.filter(
                            (e) => e.type === 'leads_to' || e.type === 'builds_on',
                          ).length;
                          const status = progressMap.get(course.slug) ?? 'not_started';
                          return (
                            <li key={course.slug}>
                              <button
                                type="button"
                                onClick={() => selectCourse(course.slug)}
                                className={cn(
                                  'w-full rounded-xl border bg-card p-4 text-left transition-all hover:border-brand-300 hover:shadow-sm',
                                  selectedSlug === course.slug
                                    ? 'border-brand-600 ring-2 ring-brand-500/20'
                                    : 'border-border',
                                )}
                              >
                                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                                  {course.category && (
                                    <span
                                      className={cn(
                                        'inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium',
                                        CATEGORY_COLORS[course.category],
                                      )}
                                    >
                                      {formatCategory(course.category)}
                                    </span>
                                  )}
                                  {status !== 'not_started' && (
                                    <span
                                      className={cn(
                                        'inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium',
                                        PROGRESS_COLORS[status],
                                      )}
                                    >
                                      {PROGRESS_LABELS[status]}
                                    </span>
                                  )}
                                </div>
                                <p className="text-sm font-semibold text-foreground">{course.name}</p>
                                {course.shortDescription && (
                                  <p className="mt-1 text-xs text-muted-foreground line-clamp-2">
                                    {course.shortDescription}
                                  </p>
                                )}
                                <p className="mt-2.5 text-[11px] text-muted-foreground">
                                  {prereqs} prerequisite{prereqs === 1 ? '' : 's'} · unlocks {unlocks}
                                </p>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    </section>
                  );
                })}
            </div>
          )}

          {/* Helper caption */}
          <p className="mt-3 text-xs text-muted-foreground">
            Click any course to inspect its prerequisites and unlocked paths. Relationship data represents educational links for this example curriculum.
          </p>
        </div>

        {/* ── Selected course inspector panel ─────────────────────────────── */}
        {selectedCourse && selectedRelationships && (
          <aside
            className="lg:col-span-1 rounded-xl border border-border bg-card p-5 h-fit lg:sticky lg:top-20 space-y-4"
            aria-label={`Details for ${selectedCourse.name}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="space-y-1.5">
                <div className="flex flex-wrap gap-1.5">
                  {selectedCourse.academicYear && (
                    <Badge variant="outline" className="text-[11px]">
                      Year {selectedCourse.academicYear}
                    </Badge>
                  )}
                  {selectedCourse.category && (
                    <span
                      className={cn(
                        'inline-flex rounded-full px-2 py-0.5 text-[11px] font-medium',
                        CATEGORY_COLORS[selectedCourse.category],
                      )}
                    >
                      {formatCategory(selectedCourse.category)}
                    </span>
                  )}
                </div>
                <h2 className="text-base font-bold text-foreground leading-snug">
                  {selectedCourse.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => selectCourse(null)}
                className="rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
                aria-label="Close course details"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Progress status */}
            {(() => {
              const status = progressMap.get(selectedCourse.slug) ?? 'not_started';
              return (
                <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2 text-xs">
                  <span className="text-muted-foreground">Your progress</span>
                  <span
                    className={cn(
                      'inline-flex rounded-full px-2 py-0.5 font-medium',
                      PROGRESS_COLORS[status],
                    )}
                  >
                    {PROGRESS_LABELS[status]}
                  </span>
                </div>
              );
            })()}

            {selectedCourse.shortDescription && (
              <p className="text-xs text-muted-foreground leading-relaxed">
                {selectedCourse.shortDescription}
              </p>
            )}

            <Button asChild size="sm" className="w-full">
              <Link to={`/courses/${selectedCourse.slug}`}>
                Open Course Detail
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Button>

            {/* Relationship lists */}
            <div className="space-y-3 pt-2 border-t border-border">
              {[
                {
                  label: 'Prerequisites',
                  items: selectedRelationships.prerequisites,
                  icon: ArrowLeft,
                  color: 'text-violet-700',
                },
                {
                  label: 'Builds on',
                  items: selectedRelationships.buildsOn,
                  icon: ArrowLeft,
                  color: 'text-blue-700',
                },
                {
                  label: 'Leads to',
                  items: selectedRelationships.leadsTo,
                  icon: ArrowRight,
                  color: 'text-emerald-700',
                },
                {
                  label: 'Related courses',
                  items: selectedRelationships.relatedTo,
                  icon: GitBranch,
                  color: 'text-slate-600',
                },
              ].map((group) =>
                group.items.length > 0 ? (
                  <div key={group.label}>
                    <p className="mb-1.5 flex items-center gap-1.5 text-xs font-semibold text-foreground">
                      <group.icon className={cn('h-3 w-3', group.color)} aria-hidden="true" />
                      {group.label}
                    </p>
                    <ul className="space-y-1" role="list">
                      {group.items.map((item) => (
                        <li key={item.slug}>
                          <button
                            type="button"
                            onClick={() => selectCourse(item.slug)}
                            className="w-full rounded-md border border-border bg-background px-2.5 py-1.5 text-left text-xs text-foreground hover:border-brand-300 hover:bg-brand-50/40 transition-colors"
                          >
                            {item.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null,
              )}

              {selectedRelationships.prerequisites.length === 0 &&
                selectedRelationships.buildsOn.length === 0 &&
                selectedRelationships.leadsTo.length === 0 &&
                selectedRelationships.relatedTo.length === 0 && (
                  <p className="text-xs text-muted-foreground">
                    No relationship edges defined for this course yet.
                  </p>
                )}
            </div>
          </aside>
        )}
      </div>
    </PageContainer>
  );
}
