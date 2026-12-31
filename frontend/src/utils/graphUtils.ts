import type { CourseGraph, CourseEdge, RelationshipType } from '../types/course.types';

/**
 * Graph utility functions for the curriculum roadmap visualization.
 */

/**
 * Get all edges connected to a given course slug (both directions).
 */
export function getConnectedEdges(graph: CourseGraph, slug: string): CourseEdge[] {
  return graph.edges.filter((e) => e.from === slug || e.to === slug);
}

/**
 * Get direct prerequisite slugs for a course.
 */
export function getPrerequisiteSlugs(graph: CourseGraph, slug: string): string[] {
  return graph.edges
    .filter((e) => e.to === slug && e.type === 'prerequisite')
    .map((e) => e.from);
}

/**
 * Get the courses this course unlocks (leads_to + builds_on).
 */
export function getUnlockedSlugs(graph: CourseGraph, slug: string): string[] {
  return graph.edges
    .filter((e) => e.from === slug && (e.type === 'leads_to' || e.type === 'builds_on'))
    .map((e) => e.to);
}

/**
 * Get all slugs reachable from a starting slug via BFS.
 * Used for highlighting a subgraph when a career filter is applied.
 */
export function getReachableSlugs(
  graph: CourseGraph,
  startSlug: string,
  followTypes: RelationshipType[] = ['prerequisite', 'leads_to', 'builds_on'],
): Set<string> {
  const visited = new Set<string>();
  const queue = [startSlug];

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (visited.has(current)) continue;
    visited.add(current);

    graph.edges
      .filter((e) => e.from === current && followTypes.includes(e.type))
      .forEach((e) => {
        if (!visited.has(e.to)) queue.push(e.to);
      });
  }

  return visited;
}

/**
 * Edge color mapping for the roadmap visualization.
 * Returns a CSS color string for each relationship type.
 */
export const EDGE_COLORS: Record<RelationshipType, string> = {
  prerequisite: '#6366f1', // brand purple — strong dependency
  builds_on: '#3b82f6',   // blue — extends knowledge
  leads_to: '#10b981',    // green — natural progression
  related_to: '#94a3b8',  // slate — conceptual link
};

/**
 * Edge label mapping for the legend.
 */
export const EDGE_LABELS: Record<RelationshipType, string> = {
  prerequisite: 'Prerequisite',
  builds_on: 'Builds on',
  leads_to: 'Leads to',
  related_to: 'Related',
};
