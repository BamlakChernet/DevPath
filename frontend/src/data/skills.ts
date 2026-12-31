/**
 * Core skills tracked in DevPath.
 * These connect courses to careers and represent practical competencies.
 */

import type { Skill } from '../types/skill.types';

export const ALL_SKILLS: Skill[] = [
  { id: 'skill-001', slug: 'programming', name: 'Programming', category: 'programming', description: 'Writing correct, readable, maintainable code in at least one language.' },
  { id: 'skill-002', slug: 'oop', name: 'Object-Oriented Programming', category: 'programming', description: 'Designing systems using classes, inheritance, polymorphism, and encapsulation.' },
  { id: 'skill-003', slug: 'dsa', name: 'Data Structures & Algorithms', category: 'dsa', description: 'Using the right data structure and algorithm to solve problems efficiently.' },
  { id: 'skill-004', slug: 'sql', name: 'SQL', category: 'database', description: 'Writing queries to retrieve, manipulate, and aggregate data from relational databases.' },
  { id: 'skill-005', slug: 'databases', name: 'Database Design', category: 'database', description: 'Designing normalized, efficient database schemas for real-world applications.' },
  { id: 'skill-006', slug: 'networking', name: 'Networking', category: 'systems', description: 'Understanding TCP/IP, HTTP, DNS, and how data travels across networks.' },
  { id: 'skill-007', slug: 'apis', name: 'APIs', category: 'web', description: 'Designing and consuming RESTful or GraphQL APIs.' },
  { id: 'skill-008', slug: 'web-development', name: 'Web Development', category: 'web', description: 'Building web applications with HTML, CSS, JavaScript, and frameworks.' },
  { id: 'skill-009', slug: 'git', name: 'Git & Version Control', category: 'tools', description: 'Using Git for source control, branching, merging, and collaboration.' },
  { id: 'skill-010', slug: 'testing', name: 'Testing', category: 'testing', description: 'Writing unit, integration, and end-to-end tests to verify software correctness.' },
  { id: 'skill-011', slug: 'system-design', name: 'System Design', category: 'systems', description: 'Designing scalable, reliable distributed systems.' },
  { id: 'skill-012', slug: 'cloud', name: 'Cloud Computing', category: 'cloud', description: 'Deploying and managing applications on cloud platforms (AWS, Azure, GCP).' },
  { id: 'skill-013', slug: 'cicd', name: 'CI/CD', category: 'devops', description: 'Setting up automated build, test, and deployment pipelines.' },
  { id: 'skill-014', slug: 'containers', name: 'Containers', category: 'devops', description: 'Packaging applications with Docker and orchestrating with Kubernetes.' },
  { id: 'skill-015', slug: 'operating-systems', name: 'Operating Systems', category: 'systems', description: 'Understanding processes, memory management, concurrency, and file systems.' },
  { id: 'skill-016', slug: 'algorithms', name: 'Algorithms', category: 'dsa', description: 'Applying sorting, searching, graph, and optimization algorithms to solve problems.' },
  { id: 'skill-017', slug: 'data-modeling', name: 'Data Modeling', category: 'database', description: 'Modeling real-world entities and their relationships for software systems.' },
  { id: 'skill-018', slug: 'security', name: 'Security Basics', category: 'systems', description: 'Understanding authentication, authorization, and common vulnerabilities (OWASP Top 10).' },
  { id: 'skill-019', slug: 'communication', name: 'Communication', category: 'soft-skills', description: 'Clearly articulating technical ideas to both technical and non-technical audiences.' },
  { id: 'skill-020', slug: 'teamwork', name: 'Teamwork', category: 'soft-skills', description: 'Collaborating effectively in a software development team.' },
];

export function getSkillBySlug(slug: string): Skill | undefined {
  return ALL_SKILLS.find((s) => s.slug === slug);
}
