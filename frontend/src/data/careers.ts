/**
 * Career path seed data for DevPath MVP.
 *
 * These are educational career paths for Software Engineering.
 * Skill requirements are sample/educational data — not claims about
 * any specific company's hiring requirements.
 */

import type { Career } from '../types/career.types';

export const ALL_CAREERS: Career[] = [
  {
    id: 'career-001',
    slug: 'software-engineer',
    name: 'Software Engineer',
    description:
      'A generalist software engineer builds, maintains, and improves software systems. The role spans the full development lifecycle and requires strong fundamentals across programming, DSA, and system design.',
    demandLevel: 'high',
    icon: 'code',
    technologies: ['Various languages', 'Git', 'SQL', 'APIs', 'Testing frameworks'],
    interviewTopics: ['DSA', 'System Design', 'OOP', 'Databases', 'Coding Problems'],
    requiredSkills: [],
    recommendedCourses: [],
  },
  {
    id: 'career-002',
    slug: 'frontend-engineer',
    name: 'Frontend Engineer',
    description:
      'Frontend engineers build the user-facing parts of applications — everything a user sees and interacts with. The role requires UI/UX sensibility alongside strong JavaScript and framework knowledge.',
    demandLevel: 'high',
    icon: 'monitor',
    technologies: ['HTML/CSS', 'JavaScript/TypeScript', 'React/Vue/Angular', 'Git', 'REST APIs', 'Testing'],
    interviewTopics: ['JavaScript fundamentals', 'DSA', 'CSS/layout', 'React patterns', 'Web performance'],
    requiredSkills: [],
    recommendedCourses: [],
  },
  {
    id: 'career-003',
    slug: 'backend-engineer',
    name: 'Backend Engineer',
    description:
      'Backend engineers build the server-side logic, APIs, and data systems that power applications. The role requires deep knowledge of databases, networking, and system design.',
    demandLevel: 'high',
    icon: 'server',
    technologies: ['Node.js/Python/Java/Go', 'PostgreSQL/MySQL', 'REST/GraphQL', 'Docker', 'Redis', 'Git'],
    interviewTopics: ['DSA', 'System Design', 'Databases', 'APIs', 'Scalability'],
    requiredSkills: [],
    recommendedCourses: [],
  },
  {
    id: 'career-004',
    slug: 'fullstack-engineer',
    name: 'Full-Stack Engineer',
    description:
      'Full-stack engineers work across both frontend and backend, building complete features end-to-end. The role requires breadth across the entire web stack.',
    demandLevel: 'high',
    icon: 'layers',
    technologies: ['JavaScript/TypeScript', 'React', 'Node.js', 'PostgreSQL', 'REST APIs', 'Git', 'Docker'],
    interviewTopics: ['DSA', 'System Design', 'JavaScript', 'Databases', 'APIs'],
    requiredSkills: [],
    recommendedCourses: [],
  },
  {
    id: 'career-005',
    slug: 'mobile-developer',
    name: 'Mobile Developer',
    description:
      'Mobile developers build iOS and/or Android applications. The role requires platform-specific knowledge alongside general software engineering skills.',
    demandLevel: 'medium',
    icon: 'smartphone',
    technologies: ['Swift/Kotlin', 'React Native/Flutter', 'REST APIs', 'Git', 'App Store/Play Store'],
    interviewTopics: ['DSA', 'OOP', 'Mobile architecture patterns', 'Performance'],
    requiredSkills: [],
    recommendedCourses: [],
  },
  {
    id: 'career-006',
    slug: 'systems-engineer',
    name: 'Systems Engineer',
    description:
      'Systems engineers work on low-level software: operating systems, compilers, databases, and infrastructure. The role requires deep understanding of computer architecture and performance.',
    demandLevel: 'medium',
    icon: 'cpu',
    technologies: ['C/C++/Rust', 'Linux', 'Assembly (basics)', 'Networking', 'Memory management'],
    interviewTopics: ['DSA', 'OS concepts', 'Concurrency', 'Memory', 'Performance'],
    requiredSkills: [],
    recommendedCourses: [],
  },
  {
    id: 'career-007',
    slug: 'cloud-devops-engineer',
    name: 'Cloud / DevOps Engineer',
    description:
      'Cloud and DevOps engineers build and manage the infrastructure that runs software. The role bridges development and operations, focusing on deployment, scalability, and reliability.',
    demandLevel: 'high',
    icon: 'cloud',
    technologies: ['AWS/Azure/GCP', 'Docker', 'Kubernetes', 'CI/CD (GitHub Actions, Jenkins)', 'Terraform', 'Linux', 'Git'],
    interviewTopics: ['System design', 'Networking', 'Linux/OS', 'Scripting', 'Cloud services'],
    requiredSkills: [],
    recommendedCourses: [],
  },
  {
    id: 'career-008',
    slug: 'ml-engineer',
    name: 'ML Engineer',
    description:
      'ML engineers build systems that learn from data. The role combines software engineering with machine learning, statistics, and data processing.',
    demandLevel: 'high',
    icon: 'brain',
    technologies: ['Python', 'TensorFlow/PyTorch', 'SQL', 'NumPy/Pandas', 'Docker', 'Cloud ML services'],
    interviewTopics: ['DSA', 'ML fundamentals', 'Statistics', 'System design', 'Python'],
    requiredSkills: [],
    recommendedCourses: [],
  },
];

export function getCareerBySlug(slug: string): Career | undefined {
  return ALL_CAREERS.find((c) => c.slug === slug);
}
