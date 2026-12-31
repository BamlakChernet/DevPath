/**
 * Course relationship graph data.
 *
 * This defines the typed edges between courses.
 * Each relationship has a type:
 *   - prerequisite : from must be understood before to
 *   - builds_on    : to extends knowledge from from
 *   - leads_to     : from naturally progresses into to
 *   - related_to   : conceptually related, no strict order
 *
 * Weight 1-3 (3 = strongest/most important relationship).
 */

import type { CourseEdge, CourseGraph, CourseNode } from '../types/course.types';
import { ALL_COURSES } from './courses';

export const COURSE_EDGES: CourseEdge[] = [
  // ── Foundation → Core relationships ──────────────────────────────────────

  // Programming Fundamentals → everything that needs basic coding
  { from: 'fundamentals-of-programming', to: 'fundamentals-of-programming-ii', type: 'leads_to', weight: 3 },
  { from: 'fundamentals-of-programming', to: 'object-oriented-programming', type: 'leads_to', weight: 3 },
  { from: 'fundamentals-of-programming', to: 'data-structures-algorithms', type: 'prerequisite', weight: 3 },
  { from: 'fundamentals-of-programming', to: 'advanced-programming', type: 'prerequisite', weight: 2 },

  // Prog II → OOP and DSA
  { from: 'fundamentals-of-programming-ii', to: 'object-oriented-programming', type: 'prerequisite', weight: 3 },
  { from: 'fundamentals-of-programming-ii', to: 'data-structures-algorithms', type: 'prerequisite', weight: 2 },

  // Database → internet programming, systems
  { from: 'database', to: 'internet-programming-i', type: 'related_to', weight: 2 },
  { from: 'database', to: 'internet-programming-ii', type: 'builds_on', weight: 3 },
  { from: 'database', to: 'systems-analysis-modeling', type: 'builds_on', weight: 2 },
  { from: 'database', to: 'introduction-cloud-computing', type: 'related_to', weight: 1 },

  // Data Communication → internet programming, OS
  { from: 'data-communication', to: 'internet-programming-i', type: 'builds_on', weight: 2 },
  { from: 'data-communication', to: 'operating-systems', type: 'related_to', weight: 2 },

  // Digital Logic → Computer Organization
  { from: 'digital-logic-design', to: 'computer-organization-architecture', type: 'prerequisite', weight: 3 },

  // Discrete Math → DSA, Formal Languages
  { from: 'discrete-mathematics', to: 'data-structures-algorithms', type: 'builds_on', weight: 3 },
  { from: 'discrete-mathematics', to: 'formal-languages-automata', type: 'prerequisite', weight: 3 },
  { from: 'discrete-mathematics', to: 'systems-analysis-modeling', type: 'builds_on', weight: 1 },

  // ── Core → Core relationships ─────────────────────────────────────────────

  // OOP → DSA, Advanced Programming
  { from: 'object-oriented-programming', to: 'data-structures-algorithms', type: 'prerequisite', weight: 3 },
  { from: 'object-oriented-programming', to: 'advanced-programming', type: 'leads_to', weight: 2 },
  { from: 'object-oriented-programming', to: 'software-requirements-engineering', type: 'related_to', weight: 1 },
  { from: 'object-oriented-programming', to: 'internet-programming-ii', type: 'builds_on', weight: 2 },
  { from: 'object-oriented-programming', to: 'systems-analysis-modeling', type: 'related_to', weight: 2 },

  // Internet Programming I → II
  { from: 'internet-programming-i', to: 'internet-programming-ii', type: 'prerequisite', weight: 3 },
  { from: 'internet-programming-i', to: 'systems-analysis-modeling', type: 'related_to', weight: 2 },

  // Computer Organization → Operating Systems
  { from: 'computer-organization-architecture', to: 'operating-systems', type: 'prerequisite', weight: 3 },
  { from: 'computer-organization-architecture', to: 'embedded-systems', type: 'prerequisite', weight: 2 },

  // DSA → many advanced topics
  { from: 'data-structures-algorithms', to: 'operating-systems', type: 'related_to', weight: 2 },
  { from: 'data-structures-algorithms', to: 'selected-topics-software-engineering', type: 'builds_on', weight: 2 },
  { from: 'data-structures-algorithms', to: 'introduction-machine-learning', type: 'prerequisite', weight: 2 },
  { from: 'data-structures-algorithms', to: 'systems-analysis-modeling', type: 'related_to', weight: 1 },

  // Advanced Programming → Internet II
  { from: 'advanced-programming', to: 'internet-programming-ii', type: 'builds_on', weight: 2 },

  // Systems Analysis & Modeling (SWEG3109) → following semester and Year 4 courses
  { from: 'systems-analysis-modeling', to: 'software-requirements-engineering', type: 'leads_to', weight: 3 },
  { from: 'systems-analysis-modeling', to: 'advanced-programming', type: 'leads_to', weight: 2 },
  { from: 'systems-analysis-modeling', to: 'software-project-management', type: 'leads_to', weight: 2 },
  { from: 'systems-analysis-modeling', to: 'software-quality-assurance-testing', type: 'leads_to', weight: 2 },
  { from: 'systems-analysis-modeling', to: 'human-computer-interaction', type: 'leads_to', weight: 1 },

  // Requirements Engineering → QA, Project Management
  { from: 'software-requirements-engineering', to: 'software-quality-assurance-testing', type: 'leads_to', weight: 2 },
  { from: 'software-requirements-engineering', to: 'software-project-management', type: 'leads_to', weight: 2 },

  // OS → Cloud, Software-Defined Systems
  { from: 'operating-systems', to: 'introduction-cloud-computing', type: 'builds_on', weight: 3 },
  { from: 'operating-systems', to: 'software-defined-systems', type: 'builds_on', weight: 2 },
  { from: 'operating-systems', to: 'embedded-systems', type: 'related_to', weight: 2 },

  // ── Core → Advanced ───────────────────────────────────────────────────────

  // Internet II → Selected Topics (full-stack)
  { from: 'internet-programming-ii', to: 'selected-topics-software-engineering', type: 'leads_to', weight: 2 },
  { from: 'internet-programming-ii', to: 'software-quality-assurance-testing', type: 'related_to', weight: 1 },

  // Formal Languages → Selected Topics
  { from: 'formal-languages-automata', to: 'selected-topics-software-engineering', type: 'related_to', weight: 1 },

  // ── Advanced relationships ─────────────────────────────────────────────────

  { from: 'selected-topics-software-engineering', to: 'software-evolution-maintenance', type: 'related_to', weight: 2 },
  { from: 'software-quality-assurance-testing', to: 'software-evolution-maintenance', type: 'related_to', weight: 1 },
  { from: 'software-project-management', to: 'research-methods-software-engineering', type: 'related_to', weight: 1 },
  { from: 'introduction-cloud-computing', to: 'software-defined-systems', type: 'builds_on', weight: 2 },
  { from: 'introduction-machine-learning', to: 'research-methods-software-engineering', type: 'related_to', weight: 1 },
];

/**
 * Build the full course graph for the roadmap visualization.
 */
export function buildCourseGraph(): CourseGraph {
  const nodes: CourseNode[] = ALL_COURSES.map((c) => ({
    id: c.id,
    slug: c.slug,
    name: c.name,
    category: c.category,
    academicYear: c.academicYear,
  }));

  return {
    nodes,
    edges: COURSE_EDGES,
  };
}

/**
 * Get all relationships for a specific course (both directions).
 */
export function getRelationshipsForCourse(slug: string): {
  incoming: CourseEdge[];
  outgoing: CourseEdge[];
} {
  return {
    incoming: COURSE_EDGES.filter((e) => e.to === slug),
    outgoing: COURSE_EDGES.filter((e) => e.from === slug),
  };
}

/**
 * Get direct prerequisites for a course (courses that point TO it as prerequisite).
 */
export function getPrerequisites(slug: string): string[] {
  return COURSE_EDGES
    .filter((e) => e.to === slug && e.type === 'prerequisite')
    .map((e) => e.from);
}

/**
 * Get what a course leads to / unlocks.
 */
export function getUnlockedCourses(slug: string): string[] {
  return COURSE_EDGES
    .filter((e) => e.from === slug && (e.type === 'leads_to' || e.type === 'builds_on'))
    .map((e) => e.to);
}
