import { describe, expect, it } from 'vitest';
import { buildCourseGraph } from '../../data/courseRelationships';
import {
  getConnectedEdges,
  getPrerequisiteSlugs,
  getReachableSlugs,
  getUnlockedSlugs,
} from '../graphUtils';

describe('graphUtils', () => {
  const graph = buildCourseGraph();

  it('builds 26 nodes and 48 edges with no dangling endpoints', () => {
    const slugSet = new Set(graph.nodes.map((n) => n.slug));
    expect(graph.nodes).toHaveLength(26);
    expect(graph.edges).toHaveLength(48);

    for (const edge of graph.edges) {
      expect(slugSet.has(edge.from)).toBe(true);
      expect(slugSet.has(edge.to)).toBe(true);
    }
  });

  it('returns direct prerequisites for DSA', () => {
    const prereqs = getPrerequisiteSlugs(graph, 'data-structures-algorithms');
    expect(prereqs).toContain('fundamentals-of-programming');
    expect(prereqs).toContain('object-oriented-programming');
  });

  it('returns unlocked courses and reachable subgraph from Fundamentals of Programming', () => {
    const unlocked = getUnlockedSlugs(graph, 'fundamentals-of-programming');
    expect(unlocked).toContain('object-oriented-programming');
    const reachable = getReachableSlugs(graph, 'fundamentals-of-programming');
    expect(reachable.has('data-structures-algorithms')).toBe(true);
    expect(reachable.has('introduction-machine-learning')).toBe(true);
  });

  it('returns connected edges in both directions', () => {
    const connected = getConnectedEdges(graph, 'database');
    expect(connected.length).toBeGreaterThanOrEqual(4);
    expect(connected.every((e) => e.from === 'database' || e.to === 'database')).toBe(true);
  });
});
