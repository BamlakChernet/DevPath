/**
 * Synced static curriculum seed data for UNLOST backend.
 * Mirrors frontend/src/data/courses.ts (26 courses) and
 * frontend/src/data/courseRelationships.ts (48 typed edges).
 */

/**
 * Static course seed data for UNLOST MVP.
 *
 * The 5 priority courses have full UNLOST content (all 7 questions answered).
 * The remaining 21 courses have basic metadata only.
 *
 * Content for priority courses was developed for the hackathon.
 * This is educational/sample content — not official university curriculum data.
 *
 * To add full content to a course, fill in all optional fields following
 * the pattern of the 5 priority courses below.
 */

import type { Course, CourseEdge } from '../types/shared.types';

// ─────────────────────────────────────────────────────────────────────────────
// PRIORITY COURSES (Full UNLOST content)
// ─────────────────────────────────────────────────────────────────────────────

export const FUNDAMENTALS_OF_PROGRAMMING: Course = {
  id: 'course-001',
  slug: 'fundamentals-of-programming',
  name: 'Fundamentals of Programming',
  shortDescription: 'The starting point for everything in software engineering.',
  description:
    'This course introduces the core concepts of programming: variables, control flow, functions, and basic problem decomposition. It is the foundation upon which every other software engineering skill is built.',
  academicYear: 2,
  category: 'foundation',
  difficulty: 'beginner',
  interviewRelevanceLevel: 'medium',

  whyItMatters:
    'Programming fundamentals are the bedrock of everything you will ever do in software engineering. Without them, you cannot progress to OOP, DSA, web development, or any specialization. Every senior engineer uses these concepts daily — they never become obsolete.',

  practicalUse:
    'Used in every piece of software ever written. When you write a script to automate a task, build a web server, analyze data, or create a mobile app — you are using programming fundamentals. The syntax changes across languages, but variables, loops, conditions, and functions are universal.',

  industryRelevance:
    'Every software engineering role requires strong programming fundamentals. It is the first thing assessed in technical interviews through coding challenges. Employers assume graduates have solid fundamentals — weakness here is a significant red flag.',

  interviewRelevance:
    'Directly tested in every technical interview via coding problems. Even simple LeetCode Easy problems require solid control flow, function design, and data manipulation. Strong fundamentals mean faster, cleaner solutions.',

  concepts: [
    'Variables and data types',
    'Control flow (if/else, switch)',
    'Loops (for, while, do-while)',
    'Functions and scope',
    'Basic input/output',
    'Arrays and strings (introduction)',
    'Problem decomposition',
    'Debugging basics',
  ],

  skillsBuilt: [
    'Computational thinking',
    'Problem decomposition',
    'Logical reasoning',
    'Basic algorithmic thinking',
    'Code readability',
  ],

  practiceSuggestions: [
    'Write small programs to solve real problems (calculator, grade tracker, simple games)',
    'Complete beginner challenges on HackerRank or Codewars',
    'Rewrite the same program in a different language to understand concepts vs. syntax',
    'Practice reading and explaining other people\'s code',
  ],

  recommendedNext: [
    'object-oriented-programming',
    'data-structures-algorithms',
  ],
};

export const OBJECT_ORIENTED_PROGRAMMING: Course = {
  id: 'course-002',
  slug: 'object-oriented-programming',
  name: 'Object-Oriented Programming',
  shortDescription: 'Learn to model the world as objects — the dominant paradigm in software engineering.',
  description:
    'OOP introduces the principles of encapsulation, inheritance, polymorphism, and abstraction. These concepts form the backbone of most modern software systems and are essential for understanding codebases at scale.',
  academicYear: 3,
  category: 'core',
  difficulty: 'intermediate',
  interviewRelevanceLevel: 'high',

  whyItMatters:
    'The vast majority of production software — web frameworks, mobile apps, game engines, enterprise systems — is built using OOP principles. Understanding OOP means you can read, understand, and contribute to any real-world codebase. It is the language of professional software engineering.',

  practicalUse:
    'Every major programming framework uses OOP: React components, Django models, Spring beans, Android Activities, Unity GameObjects. When you build a REST API, a mobile app, or a game — you are applying OOP principles whether you realize it or not.',

  industryRelevance:
    'OOP is fundamental to every software engineering role. System design interviews heavily test OOP design principles (SOLID). Code reviews evaluate adherence to OOP best practices. Understanding design patterns (which are OOP-based) is expected from mid-level engineers upward.',

  interviewRelevance:
    'OOP design questions appear in both technical screens and system design interviews. You may be asked to design a parking lot, a library system, or an e-commerce cart — all OOP design problems. SOLID principles, design patterns, and class hierarchies are common topics.',

  concepts: [
    'Classes and objects',
    'Encapsulation',
    'Inheritance and composition',
    'Polymorphism',
    'Abstraction',
    'Interfaces and abstract classes',
    'SOLID principles (introduction)',
    'Design patterns (introduction)',
  ],

  skillsBuilt: [
    'Code organization and architecture',
    'Modeling real-world systems',
    'Writing maintainable code',
    'Understanding design patterns',
    'Thinking at scale',
  ],

  practiceSuggestions: [
    'Redesign a procedural program you wrote in Programming Fundamentals using OOP',
    'Build a small project (e.g., a library management system) using classes',
    'Study and implement common design patterns: Singleton, Factory, Observer',
    'Practice OOP design questions on LeetCode (Design problems section)',
  ],

  recommendedNext: [
    'data-structures-algorithms',
    'advanced-programming',
    'software-requirements-engineering',
  ],
};

export const DATA_STRUCTURES_AND_ALGORITHMS: Course = {
  id: 'course-003',
  slug: 'data-structures-algorithms',
  name: 'Data Structures & Algorithms',
  shortDescription: 'The course that unlocks technical interviews and makes you a problem-solver.',
  description:
    'DSA teaches you how to organize data efficiently and solve computational problems systematically. Arrays, linked lists, trees, graphs, sorting, searching, and complexity analysis — these are the tools every software engineer uses to write efficient code.',
  academicYear: 3,
  category: 'core',
  difficulty: 'intermediate',
  interviewRelevanceLevel: 'critical',

  whyItMatters:
    'DSA is the single most important subject for technical interviews at every software company. Beyond interviews, it teaches you to think about efficiency — why your code runs slowly and how to fix it. Every time you choose a HashMap over a list for lookups, or use a queue for BFS, you are applying DSA. It is the difference between code that works and code that works at scale.',

  practicalUse:
    'Used constantly in real software: databases use B-trees for indexing, search engines use graphs and ranking algorithms, social networks use graph traversal for friend suggestions, compilers use stacks and trees, operating systems use priority queues for scheduling. Every time you use `.filter()`, `.sort()`, or a dictionary, you are using data structures.',

  industryRelevance:
    'DSA is the primary filter in technical interviews at most software companies. Understanding time and space complexity (Big-O) is expected in every engineering role. Senior engineers use DSA knowledge to make architectural decisions — choosing the right data structure can mean the difference between a system that handles 100 users and one that handles 100 million.',

  interviewRelevance:
    'DSA is the foundation of nearly every technical interview. LeetCode problems are categorized by data structure: arrays, strings, linked lists, trees, graphs, dynamic programming. Most companies test DSA in coding rounds. Google, Meta, Amazon, and most tech companies weight DSA knowledge heavily in their hiring process.',

  concepts: [
    'Arrays and dynamic arrays',
    'Linked lists (singly, doubly)',
    'Stacks and queues',
    'Hash tables / hash maps',
    'Trees (binary, BST, heaps)',
    'Graphs (representation, traversal)',
    'Sorting algorithms (quicksort, mergesort, heapsort)',
    'Searching (binary search, BFS, DFS)',
    'Time and space complexity (Big-O)',
    'Recursion and backtracking',
    'Dynamic programming (introduction)',
  ],

  skillsBuilt: [
    'Algorithmic thinking',
    'Problem solving',
    'Complexity analysis',
    'Code optimization',
    'Technical interview preparation',
  ],

  practiceSuggestions: [
    'Start LeetCode with the "Blind 75" or "NeetCode 150" curated problem lists',
    'Implement each data structure from scratch in your preferred language',
    'Practice explaining your approach out loud before coding',
    'Review every problem after solving — study the optimal solution even if you solved it',
    'Track which topics you are weak on and review them with spaced repetition',
  ],

  recommendedNext: [
    'operating-systems',
    'selected-topics-software-engineering',
  ],
};

export const DATABASE: Course = {
  id: 'course-004',
  slug: 'database',
  name: 'Database',
  shortDescription: 'Learn how data is stored, organized, and retrieved — the backbone of every application.',
  description:
    'This course covers relational database design, SQL, normalization, transactions, and indexing. Understanding databases is essential for backend development, system design, and building any data-driven application.',
  academicYear: 2,
  category: 'foundation',
  difficulty: 'beginner',
  interviewRelevanceLevel: 'high',

  whyItMatters:
    'Almost every application that stores information — from social media to banking to healthcare — uses a database. Understanding how databases work, how to design them well, and how to query them efficiently is non-negotiable for backend and full-stack engineers. Poorly designed databases cause data loss, slow applications, and security vulnerabilities.',

  practicalUse:
    'Every web application with user accounts, posts, orders, or any persistent data uses a database. When you build a REST API that returns user data, or an e-commerce site that tracks orders, you are writing SQL and designing schemas. PostgreSQL, MySQL, and SQLite power millions of applications. Even "NoSQL" systems require understanding data modeling principles taught here.',

  industryRelevance:
    'Databases are fundamental to backend, full-stack, data engineering, and ML engineering roles. SQL is consistently one of the most in-demand skills in software engineering job postings. Database design and query optimization appear in system design interviews. Every senior backend engineer is expected to understand indexing, transactions, and query performance.',

  interviewRelevance:
    'SQL questions appear in technical interviews for backend and full-stack roles. System design interviews always include a database design component (schema design, choosing SQL vs NoSQL, indexing strategies). Understanding ACID properties, transactions, and CAP theorem is expected at senior levels.',

  concepts: [
    'Relational model and tables',
    'SQL (SELECT, INSERT, UPDATE, DELETE)',
    'Joins (INNER, LEFT, RIGHT, FULL)',
    'Database normalization (1NF, 2NF, 3NF)',
    'Primary keys, foreign keys, constraints',
    'Indexes and query optimization (introduction)',
    'Transactions and ACID properties',
    'Views and stored procedures (introduction)',
    'ER diagrams and schema design',
  ],

  skillsBuilt: [
    'SQL proficiency',
    'Data modeling',
    'Schema design',
    'Query optimization (basics)',
    'Backend development foundation',
  ],

  practiceSuggestions: [
    'Build a complete schema for a real application (e.g., a simple Twitter or blog)',
    'Practice SQL on SQLZoo, LeetCode Database problems, or Mode Analytics',
    'Set up PostgreSQL locally and build a small CRUD application',
    'Study query execution plans to understand why queries are slow',
  ],

  recommendedNext: [
    'internet-programming-i',
    'systems-analysis-modeling',
    'introduction-cloud-computing',
    'software-quality-assurance-testing',
  ],
};

export const OPERATING_SYSTEMS: Course = {
  id: 'course-005',
  slug: 'operating-systems',
  name: 'Operating Systems',
  shortDescription: 'Understand what runs beneath your code — and why it matters for backend and systems engineering.',
  description:
    'Operating systems manage hardware resources, processes, memory, and file systems. This course explains how computers actually execute your programs — knowledge that separates developers who understand their tools from those who only use them.',
  academicYear: 3,
  category: 'core',
  difficulty: 'intermediate',
  interviewRelevanceLevel: 'high',

  whyItMatters:
    'Every program you write runs on top of an operating system. Understanding processes, threads, memory management, and concurrency explains why your server crashes under load, why your program runs out of memory, and how to write code that performs well. Backend, systems, and cloud engineers use OS concepts daily — even if they never write OS code.',

  practicalUse:
    'OS concepts appear everywhere in backend and systems programming: process management in Node.js (event loop), thread pools in Java servers, memory allocation in C/C++, file I/O in any language, container isolation (Docker uses Linux namespaces and cgroups), and cloud VM sizing. When you optimize a Node.js server or debug a memory leak, OS knowledge is what guides you.',

  industryRelevance:
    'OS knowledge is critical for backend, systems, cloud, and DevOps engineering. Senior engineers are expected to understand performance at the OS level — I/O-bound vs. CPU-bound processes, context switching overhead, and memory pressure. Systems design interviews for companies like Google and Meta test OS concepts directly.',

  interviewRelevance:
    'OS questions appear in technical interviews for backend and systems roles: process vs. thread, deadlock conditions, virtual memory, and scheduling algorithms. Concurrency and parallelism are major interview topics. Understanding the difference between a process, thread, and coroutine is fundamental for backend interviews.',

  concepts: [
    'Processes and process management',
    'Threads and multithreading',
    'CPU scheduling algorithms',
    'Memory management and virtual memory',
    'File systems and I/O',
    'Deadlock: conditions, prevention, detection',
    'Concurrency and synchronization (mutex, semaphores)',
    'Interprocess communication (IPC)',
    'System calls',
  ],

  skillsBuilt: [
    'Systems thinking',
    'Concurrency and parallelism',
    'Performance analysis',
    'Low-level debugging',
    'Backend engineering foundation',
  ],

  practiceSuggestions: [
    'Write multithreaded programs and observe race conditions firsthand',
    'Build a simple shell in C to understand process creation (fork/exec)',
    'Study how Node.js event loop works and how it relates to OS scheduling',
    'Practice OS-related questions on LeetCode and system design resources',
  ],

  recommendedNext: [
    'introduction-cloud-computing',
    'software-defined-systems',
    'embedded-systems',
    'selected-topics-software-engineering',
  ],
};

// ─────────────────────────────────────────────────────────────────────────────
// REMAINING COURSES (Basic metadata — content to be developed in Phase 4+)
// ─────────────────────────────────────────────────────────────────────────────

export const REMAINING_COURSES: Course[] = [
  {
    id: 'course-006',
    slug: 'fundamentals-of-programming-ii',
    name: 'Fundamentals of Programming II',
    shortDescription: 'Extends programming fundamentals with more complex problem-solving and data structures.',
    academicYear: 2,
    category: 'foundation',
    difficulty: 'beginner',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['object-oriented-programming'],
  },
  {
    id: 'course-007',
    slug: 'data-communication',
    name: 'Data Communication',
    shortDescription: 'How data travels across networks — the foundation of everything networked.',
    academicYear: 2,
    category: 'foundation',
    difficulty: 'beginner',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['internet-programming-i', 'operating-systems'],
  },
  {
    id: 'course-008',
    slug: 'digital-logic-design',
    name: 'Digital Logic Design',
    shortDescription: 'The hardware foundation: gates, circuits, and binary computation.',
    academicYear: 2,
    category: 'foundation',
    difficulty: 'beginner',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['computer-organization-architecture'],
  },
  {
    id: 'course-009',
    slug: 'discrete-mathematics',
    name: 'Discrete Mathematics',
    shortDescription: 'The mathematical language of computer science: logic, sets, graphs, and proofs.',
    academicYear: 2,
    category: 'foundation',
    difficulty: 'beginner',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['data-structures-algorithms', 'formal-languages-automata'],
  },
  {
    id: 'course-010',
    slug: 'internet-programming-i',
    name: 'Internet Programming I',
    shortDescription: 'Introduction to web development: HTML, CSS, and client-side programming.',
    academicYear: 3,
    category: 'core',
    difficulty: 'beginner',
    interviewRelevanceLevel: 'medium',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['internet-programming-ii'],
  },
  {
    id: 'course-011',
    slug: 'internet-programming-ii',
    name: 'Internet Programming II',
    shortDescription: 'Advanced web development: server-side programming, APIs, and full-stack patterns.',
    academicYear: 3,
    category: 'core',
    difficulty: 'intermediate',
    interviewRelevanceLevel: 'high',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['selected-topics-software-engineering'],
  },
  {
    id: 'course-012',
    slug: 'computer-organization-architecture',
    name: 'Computer Organization & Architecture',
    shortDescription: 'How CPUs work: instruction sets, memory hierarchy, and performance.',
    academicYear: 3,
    category: 'core',
    difficulty: 'intermediate',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['operating-systems', 'embedded-systems'],
  },
  {
    id: 'course-013',
    slug: 'advanced-programming',
    name: 'Advanced Programming',
    shortDescription: 'Deep dive into programming paradigms, language features, and software patterns.',
    academicYear: 3,
    category: 'core',
    difficulty: 'intermediate',
    interviewRelevanceLevel: 'medium',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['data-structures-algorithms', 'software-requirements-engineering'],
  },
  {
    id: 'course-014',
    slug: 'systems-analysis-modeling',
    name: 'System Analysis and Modeling',
    shortDescription:
      'SWEG3109 (Year 3, Sem 1 · 4 credits) — Learn to analyze software problems and model whole systems before moving into implementation.',
    description:
      'A 4-credit Year 3, Semester 1 major course focused on analyzing real-world software problems and modeling how systems are structured and behave before coding. Rather than treating software as isolated files, it helps students think at the system level — connecting earlier foundations in data and formal reasoning with same-semester programming work and later requirements, design, testing, and project management courses.',
    academicYear: 3,
    category: 'core',
    difficulty: 'intermediate',
    interviewRelevanceLevel: 'medium',
    whyItMatters:
      'Jumping straight into coding without analyzing the problem often causes unclear scope, missed edge cases, and costly rework. In the AASTU SE degree, SWEG3109 sits right in the middle of Year 3, Semester 1 alongside Object Oriented Programming (SWEG3101), Data Structures and Algorithms (SWEG3103), and Internet Programming I (SWEG3107) — giving you the big-picture habit of structuring a system clearly before writing production code. That foundation carries into Software Requirements Engineering (SWEG3104) and Advanced Programming (SWEG3108) next semester, and later into Software Design and Architecture (SWEG4105), Software Project Management (SWEG4104), Software Quality Assurance and Testing (SWEG4106), and Human Computer Interaction (SWEG4110).',
    practicalUse:
      'Used whenever a team needs to turn an open-ended problem into something buildable: defining system boundaries and user workflows before starting a sprint, documenting how parts of an application interact so teammates stay aligned, checking assumptions against data structures and storage needs from Database Systems (SWEG2108), and preparing clear analysis artifacts that feed directly into design, testing, and project planning. In university projects, it prevents teams from splitting up work only to discover their pieces do not fit together.',
    industryRelevance:
      'Software teams expect engineers to do more than translate tickets into code. They value engineers who can clarify ambiguous problems, represent a system\'s behavior clearly for teammates, spot missing cases before implementation, and keep documentation understandable as systems grow. These habits matter across general software engineering, full-stack, and backend roles.',
    interviewRelevance:
      'Not usually a standalone coding-round topic like Data Structures & Algorithms, so it sits at medium relevance rather than critical. It helps indirectly in three common areas: asking strong clarifying questions before solving problems, structuring system or component design discussions, and clearly walking interviewers through the architecture and decisions behind your own projects.',
    // Provisional notation-agnostic overview — update once confirmed against the SWEG3109 syllabus
    concepts: [
      'Analyzing problem statements and stakeholder needs',
      'Defining system boundaries and scope',
      'Modeling system structure, data, and workflows',
      'Applying formal and logical reasoning to system behavior',
      'Checking consistency and spotting edge cases before coding',
      'Translating analysis models into downstream design and implementation',
      'Communicating system models clearly within a team',
    ],
    skillsBuilt: [
      'Problem analysis and framing',
      'System-level thinking',
      'Data and workflow modeling',
      'Technical communication and documentation',
      'Bridging analysis to implementation',
    ],
    practiceSuggestions: [
      'Before writing code for your next Internet Programming I or OOP project, write a short breakdown of users, goals, core workflows, and edge cases.',
      'Take a finished project you already built and trace how data and control move through it end-to-end — note anything that would have been easier if modeled first.',
      'Practice translating an analysis model into concrete class responsibilities (OOP) or data structures and API needs (Database / Web projects).',
      'Ask a classmate to review your system breakdown without verbal explanation and note every question they have — each question reveals an ambiguity.',
    ],
    recommendedNext: [
      'software-requirements-engineering',
      'advanced-programming',
      'software-project-management',
    ],
  },
  {
    id: 'course-015',
    slug: 'software-requirements-engineering',
    name: 'Software Requirements Engineering',
    shortDescription: 'How to gather, document, and validate what software needs to do.',
    academicYear: 3,
    category: 'core',
    difficulty: 'intermediate',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['software-quality-assurance-testing', 'software-project-management'],
  },
  {
    id: 'course-016',
    slug: 'formal-languages-automata',
    name: 'Formal Languages & Automata Theory',
    shortDescription: 'The theoretical foundations of computation: automata, grammars, and complexity.',
    academicYear: 3,
    category: 'core',
    difficulty: 'advanced',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: ['selected-topics-software-engineering'],
  },
  {
    id: 'course-017',
    slug: 'selected-topics-software-engineering',
    name: 'Selected Topics in Software Engineering',
    shortDescription: 'Current and emerging topics in the software engineering field.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'advanced',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-018',
    slug: 'software-evolution-maintenance',
    name: 'Software Evolution & Maintenance',
    shortDescription: 'How to keep software healthy over time: refactoring, legacy systems, and technical debt.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'intermediate',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-019',
    slug: 'software-project-management',
    name: 'Software Project Management',
    shortDescription: 'How to plan, estimate, and deliver software projects successfully.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'intermediate',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-020',
    slug: 'introduction-machine-learning',
    name: 'Introduction to Machine Learning',
    shortDescription: 'The foundations of ML: supervised learning, model training, and evaluation.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'advanced',
    interviewRelevanceLevel: 'medium',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-021',
    slug: 'software-quality-assurance-testing',
    name: 'Software Quality Assurance & Testing',
    shortDescription: 'How to verify software works correctly: testing strategies, automation, and quality processes.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'intermediate',
    interviewRelevanceLevel: 'medium',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-022',
    slug: 'introduction-cloud-computing',
    name: 'Introduction to Cloud Computing',
    shortDescription: 'How modern infrastructure works: cloud platforms, services, and deployment.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'intermediate',
    interviewRelevanceLevel: 'medium',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-023',
    slug: 'human-computer-interaction',
    name: 'Human-Computer Interaction',
    shortDescription: 'How to design software that humans can actually use: usability, accessibility, and UX principles.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'intermediate',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-024',
    slug: 'research-methods-software-engineering',
    name: 'Research Methods in Software Engineering',
    shortDescription: 'How to read, evaluate, and conduct research in software engineering.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'intermediate',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-025',
    slug: 'embedded-systems',
    name: 'Embedded Systems',
    shortDescription: 'Programming for resource-constrained hardware: microcontrollers, real-time systems.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'advanced',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
  {
    id: 'course-026',
    slug: 'software-defined-systems',
    name: 'Software-Defined Systems',
    shortDescription: 'Modern infrastructure controlled through software: SDN, NFV, and programmable systems.',
    academicYear: 4,
    category: 'advanced',
    difficulty: 'advanced',
    concepts: [],
    skillsBuilt: [],
    practiceSuggestions: [],
    recommendedNext: [],
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// Aggregated export
// ─────────────────────────────────────────────────────────────────────────────

export const STATIC_COURSES: Course[] = [
  FUNDAMENTALS_OF_PROGRAMMING,
  OBJECT_ORIENTED_PROGRAMMING,
  DATA_STRUCTURES_AND_ALGORITHMS,
  DATABASE,
  OPERATING_SYSTEMS,
  ...REMAINING_COURSES,
];

// ─────────────────────────────────────────────────────────────────────────────
// Course relationship graph edges (48 typed edges)
// ─────────────────────────────────────────────────────────────────────────────

export const STATIC_COURSE_EDGES: CourseEdge[] = [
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
