# DevPath — Data Model

---

## Overview

The data model is designed around the core DevPath concept: **courses are nodes in a knowledge graph**, connected by typed relationships. Progress is tracked per user per entity. Every entity connects upward to careers and downward to practical skills.

---

## Entity Relationship Diagram (Logical)

```
User ──────────────────────────────────────────────┐
  │                                                 │
  ├── UserCourseProgress ──── Course ──── CourseRelationship
  │                              │
  ├── UserSkillProgress ───── Skill ────── CareerSkill ──── Career
  │                                                           │
  ├── UserDSAProgress ─────── DSATopic ──── DSACourseLink    │
  │                                                           │
  └── UserCareerGoal ──────────────────────────────────────┘
                                          │
                               CareerSkill, CourseCareer,
                               Project, Resource
```

---

## Entities

### User

```sql
CREATE TABLE users (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name              VARCHAR(255),
  email             VARCHAR(255) UNIQUE NOT NULL,
  university        VARCHAR(255),
  university_year   INTEGER,                    -- 1, 2, 3, 4
  experience_level  VARCHAR(50),                -- 'beginner' | 'intermediate' | 'advanced'
  career_goal       VARCHAR(100),               -- FK to career slug (denormalized for now)
  available_hours_per_week INTEGER,
  onboarding_completed BOOLEAN DEFAULT FALSE,
  created_at        TIMESTAMPTZ DEFAULT NOW(),
  updated_at        TIMESTAMPTZ DEFAULT NOW()
);
```

TypeScript interface:
```typescript
export interface User {
  id: string;
  name?: string;
  email: string;
  university?: string;
  universityYear?: number;
  experienceLevel?: 'beginner' | 'intermediate' | 'advanced';
  careerGoal?: string;
  availableHoursPerWeek?: number;
  onboardingCompleted: boolean;
  createdAt: string;
  updatedAt: string;
}
```

---

### Curriculum

Supports multiple universities / curricula structures.

```sql
CREATE TABLE curricula (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name        VARCHAR(255) NOT NULL,      -- e.g., "SE Curriculum 2024"
  university  VARCHAR(255),
  description TEXT,
  is_default  BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

---

### Course

The central entity of DevPath.

```sql
CREATE TABLE courses (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug                 VARCHAR(100) UNIQUE NOT NULL,   -- e.g., 'data-structures-algorithms'
  name                 VARCHAR(255) NOT NULL,
  short_description    TEXT,
  description          TEXT,
  academic_year        INTEGER,                        -- 2, 3, 4
  category             VARCHAR(100),                   -- 'foundation' | 'core' | 'advanced'
  difficulty           VARCHAR(50),                    -- 'beginner' | 'intermediate' | 'advanced'

  -- The 7 questions DevPath answers
  why_it_matters       TEXT,
  practical_use        TEXT,
  industry_relevance   TEXT,
  interview_relevance  TEXT,
  interview_relevance_level VARCHAR(20),               -- 'low' | 'medium' | 'high' | 'critical'

  -- Arrays stored as JSONB for flexibility in MVP
  concepts             JSONB DEFAULT '[]',             -- string[]
  skills_built         JSONB DEFAULT '[]',             -- string[]
  practice_suggestions JSONB DEFAULT '[]',             -- string[]
  recommended_next     JSONB DEFAULT '[]',             -- string[] of course slugs

  created_at           TIMESTAMPTZ DEFAULT NOW(),
  updated_at           TIMESTAMPTZ DEFAULT NOW()
);
```

TypeScript interface:
```typescript
export interface Course {
  id: string;
  slug: string;
  name: string;
  shortDescription?: string;
  description?: string;
  academicYear?: number;
  category?: 'foundation' | 'core' | 'advanced' | 'elective';
  difficulty?: 'beginner' | 'intermediate' | 'advanced';

  // The 7 DevPath questions
  whyItMatters?: string;
  practicalUse?: string;
  industryRelevance?: string;
  interviewRelevance?: string;
  interviewRelevanceLevel?: 'low' | 'medium' | 'high' | 'critical';

  concepts: string[];
  skillsBuilt: string[];
  practiceSuggestions: string[];
  recommendedNext: string[];  // slugs

  // Populated via joins
  prerequisites?: Course[];
  relatedCourses?: Course[];
  relatedCareers?: Career[];
  relatedSkills?: Skill[];
  resources?: Resource[];
  projects?: Project[];

  createdAt: string;
  updatedAt: string;
}
```

---

### CourseRelationship

The graph edge table. This is one of the most important tables in DevPath.

```sql
CREATE TABLE course_relationships (
  id              UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  from_course_id  UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  to_course_id    UUID NOT NULL REFERENCES courses(id) ON DELETE CASCADE,
  relationship_type VARCHAR(50) NOT NULL,
  -- 'prerequisite'  : from must be done before to
  -- 'builds_on'     : to extends knowledge from from
  -- 'leads_to'      : from naturally progresses into to
  -- 'related_to'    : conceptually connected, no strict order
  weight          INTEGER DEFAULT 1,  -- for graph layout (stronger = more important)
  description     TEXT,               -- optional human note on the relationship
  created_at      TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(from_course_id, to_course_id, relationship_type)
);

CREATE INDEX idx_course_relationships_from ON course_relationships(from_course_id);
CREATE INDEX idx_course_relationships_to   ON course_relationships(to_course_id);
```

TypeScript interface:
```typescript
export type RelationshipType = 'prerequisite' | 'builds_on' | 'leads_to' | 'related_to';

export interface CourseRelationship {
  id: string;
  fromCourseId: string;
  toCourseId: string;
  relationshipType: RelationshipType;
  weight: number;
  description?: string;
}

// For graph visualization
export interface CourseNode {
  id: string;
  slug: string;
  name: string;
  category: string;
  academicYear: number;
}

export interface CourseEdge {
  from: string;    // course slug
  to: string;      // course slug
  type: RelationshipType;
  weight: number;
}

export interface CourseGraph {
  nodes: CourseNode[];
  edges: CourseEdge[];
}
```

---

### CurriculumCourse (join)

Links a curriculum to its courses.

```sql
CREATE TABLE curriculum_courses (
  curriculum_id UUID REFERENCES curricula(id) ON DELETE CASCADE,
  course_id     UUID REFERENCES courses(id) ON DELETE CASCADE,
  display_order INTEGER,
  PRIMARY KEY (curriculum_id, course_id)
);
```

---

### Skill

```sql
CREATE TABLE skills (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        VARCHAR(100) UNIQUE NOT NULL,
  name        VARCHAR(255) NOT NULL,
  category    VARCHAR(100),
  -- 'programming' | 'dsa' | 'database' | 'systems' | 'web' |
  -- 'cloud' | 'tools' | 'soft-skills' | 'design'
  description TEXT,
  icon        VARCHAR(100),  -- icon name or emoji for UI
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

TypeScript interface:
```typescript
export interface Skill {
  id: string;
  slug: string;
  name: string;
  category?: string;
  description?: string;
  icon?: string;
}
```

---

### CourseSkill (join)

```sql
CREATE TABLE course_skills (
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  skill_id  UUID REFERENCES skills(id) ON DELETE CASCADE,
  relevance VARCHAR(20) DEFAULT 'builds',
  -- 'requires' : course needs this skill as input
  -- 'builds'   : course develops this skill
  PRIMARY KEY (course_id, skill_id)
);
```

---

### Career

```sql
CREATE TABLE careers (
  id           UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug         VARCHAR(100) UNIQUE NOT NULL,
  name         VARCHAR(255) NOT NULL,
  description  TEXT,
  -- e.g., 'software-engineer', 'frontend-engineer', 'backend-engineer',
  -- 'fullstack-engineer', 'mobile-developer', 'systems-engineer',
  -- 'cloud-devops-engineer', 'ml-engineer'
  demand_level VARCHAR(20),  -- 'high' | 'medium' | 'low' (sample data only)
  icon         VARCHAR(100),
  technologies JSONB DEFAULT '[]',  -- string[] of common technologies
  interview_topics JSONB DEFAULT '[]',  -- string[] of key interview areas
  created_at   TIMESTAMPTZ DEFAULT NOW()
);
```

TypeScript interface:
```typescript
export interface Career {
  id: string;
  slug: string;
  name: string;
  description?: string;
  demandLevel?: 'high' | 'medium' | 'low';
  icon?: string;
  technologies: string[];
  interviewTopics: string[];

  // Populated via joins
  requiredSkills?: Skill[];
  recommendedCourses?: Course[];
  projects?: Project[];
}
```

---

### CareerSkill (join)

```sql
CREATE TABLE career_skills (
  career_id  UUID REFERENCES careers(id) ON DELETE CASCADE,
  skill_id   UUID REFERENCES skills(id) ON DELETE CASCADE,
  importance VARCHAR(20) DEFAULT 'important',
  -- 'essential' | 'important' | 'nice-to-have'
  PRIMARY KEY (career_id, skill_id)
);
```

---

### CourseCareer (join)

```sql
CREATE TABLE course_careers (
  course_id UUID REFERENCES courses(id) ON DELETE CASCADE,
  career_id UUID REFERENCES careers(id) ON DELETE CASCADE,
  relevance VARCHAR(20) DEFAULT 'useful',
  -- 'core' | 'useful' | 'supplementary'
  PRIMARY KEY (course_id, career_id)
);
```

---

### DSATopic

```sql
CREATE TABLE dsa_topics (
  id                 UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug               VARCHAR(100) UNIQUE NOT NULL,
  name               VARCHAR(255) NOT NULL,
  description        TEXT,
  difficulty         VARCHAR(20),  -- 'beginner' | 'intermediate' | 'advanced'
  display_order      INTEGER,      -- suggested learning order
  why_it_matters     TEXT,
  interview_relevance TEXT,
  typical_problems   JSONB DEFAULT '[]',  -- string[] of example problem types
  created_at         TIMESTAMPTZ DEFAULT NOW()
);
```

TypeScript interface:
```typescript
export interface DSATopic {
  id: string;
  slug: string;
  name: string;
  description?: string;
  difficulty?: 'beginner' | 'intermediate' | 'advanced';
  displayOrder: number;
  whyItMatters?: string;
  interviewRelevance?: string;
  typicalProblems: string[];

  // Populated via joins
  prerequisites?: DSATopic[];
  relatedCourses?: Course[];
}
```

---

### DSATopicRelationship (prerequisite graph)

```sql
CREATE TABLE dsa_topic_relationships (
  from_topic_id UUID REFERENCES dsa_topics(id) ON DELETE CASCADE,
  to_topic_id   UUID REFERENCES dsa_topics(id) ON DELETE CASCADE,
  relationship_type VARCHAR(50) DEFAULT 'prerequisite',
  PRIMARY KEY (from_topic_id, to_topic_id)
);
```

---

### DSACoursLink (join)

```sql
CREATE TABLE dsa_course_links (
  dsa_topic_id UUID REFERENCES dsa_topics(id) ON DELETE CASCADE,
  course_id    UUID REFERENCES courses(id) ON DELETE CASCADE,
  PRIMARY KEY (dsa_topic_id, course_id)
);
```

---

### Project

```sql
CREATE TABLE projects (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug        VARCHAR(100) UNIQUE NOT NULL,
  title       VARCHAR(255) NOT NULL,
  description TEXT,
  difficulty  VARCHAR(20),  -- 'beginner' | 'intermediate' | 'advanced'
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

### ProjectLinks (join tables)

```sql
CREATE TABLE project_courses (
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  course_id  UUID REFERENCES courses(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, course_id)
);

CREATE TABLE project_skills (
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  skill_id   UUID REFERENCES skills(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, skill_id)
);

CREATE TABLE project_careers (
  project_id UUID REFERENCES projects(id) ON DELETE CASCADE,
  career_id  UUID REFERENCES careers(id) ON DELETE CASCADE,
  PRIMARY KEY (project_id, career_id)
);
```

---

### Resource

```sql
CREATE TABLE resources (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title       VARCHAR(255) NOT NULL,
  type        VARCHAR(50),  -- 'book' | 'video' | 'article' | 'course' | 'tool' | 'documentation'
  url         TEXT,
  description TEXT,
  is_free     BOOLEAN DEFAULT TRUE,
  created_at  TIMESTAMPTZ DEFAULT NOW()
);
```

### ResourceLinks (join tables)

```sql
CREATE TABLE resource_courses (
  resource_id UUID REFERENCES resources(id) ON DELETE CASCADE,
  course_id   UUID REFERENCES courses(id) ON DELETE CASCADE,
  PRIMARY KEY (resource_id, course_id)
);

CREATE TABLE resource_dsa_topics (
  resource_id  UUID REFERENCES resources(id) ON DELETE CASCADE,
  dsa_topic_id UUID REFERENCES dsa_topics(id) ON DELETE CASCADE,
  PRIMARY KEY (resource_id, dsa_topic_id)
);
```

---

### UserCourseProgress

```sql
CREATE TABLE user_course_progress (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES users(id) ON DELETE CASCADE,
  course_id           UUID REFERENCES courses(id) ON DELETE CASCADE,
  status              VARCHAR(30) NOT NULL DEFAULT 'not_started',
  -- 'not_started' | 'started' | 'in_progress' | 'completed' | 'needs_review'
  progress_percentage INTEGER DEFAULT 0,    -- 0-100
  notes               TEXT,
  started_at          TIMESTAMPTZ,
  completed_at        TIMESTAMPTZ,
  updated_at          TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id, course_id)
);

CREATE INDEX idx_user_course_progress_user ON user_course_progress(user_id);
```

TypeScript interface:
```typescript
export type ProgressStatus = 'not_started' | 'started' | 'in_progress' | 'completed' | 'needs_review';

export interface UserCourseProgress {
  id: string;
  userId: string;
  courseId: string;
  status: ProgressStatus;
  progressPercentage: number;
  notes?: string;
  startedAt?: string;
  completedAt?: string;
  updatedAt: string;
}
```

---

### UserSkillProgress

```sql
CREATE TABLE user_skill_progress (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES users(id) ON DELETE CASCADE,
  skill_id            UUID REFERENCES skills(id) ON DELETE CASCADE,
  status              VARCHAR(30) NOT NULL DEFAULT 'not_started',
  progress_percentage INTEGER DEFAULT 0,
  updated_at          TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id, skill_id)
);
```

---

### UserDSAProgress

```sql
CREATE TABLE user_dsa_progress (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID REFERENCES users(id) ON DELETE CASCADE,
  dsa_topic_id        UUID REFERENCES dsa_topics(id) ON DELETE CASCADE,
  status              VARCHAR(30) NOT NULL DEFAULT 'not_started',
  problems_attempted  INTEGER DEFAULT 0,
  problems_solved     INTEGER DEFAULT 0,
  needs_review        BOOLEAN DEFAULT FALSE,
  last_practiced_at   TIMESTAMPTZ,
  updated_at          TIMESTAMPTZ DEFAULT NOW(),

  UNIQUE(user_id, dsa_topic_id)
);
```

TypeScript interface:
```typescript
export interface UserDSAProgress {
  id: string;
  userId: string;
  dsaTopicId: string;
  status: ProgressStatus;
  problemsAttempted: number;
  problemsSolved: number;
  needsReview: boolean;
  lastPracticedAt?: string;
  updatedAt: string;
}
```

---

## Seed Data Plan

For the MVP, seed the database (and static `src/data/`) with:

### 5 Deeply Developed Courses
1. Fundamentals of Programming (Year 2, Foundation)
2. Object-Oriented Programming (Year 3, Core)
3. Data Structures & Algorithms (Year 3, Core)
4. Database (Year 2, Foundation)
5. Operating Systems (Year 3, Core)

Each must have all 7 DevPath questions answered, full relationship data, skills, career connections, and DSA links where applicable.

### All 26 Curriculum Courses (name + year + category minimum)

### 8 Career Paths
- software-engineer, frontend-engineer, backend-engineer, fullstack-engineer
- mobile-developer, systems-engineer, cloud-devops-engineer, ml-engineer

### DSA Topics (ordered)
Arrays, Strings, Hash Maps, Two Pointers, Sliding Window, Linked Lists, Stacks/Queues, Trees, Graphs, Dynamic Programming

### Core Skills (~20)
Programming, OOP, DSA, SQL, Databases, Networking, APIs, Web Development, Git, Testing, System Design, Cloud, CI/CD, Containers, Operating Systems, Algorithms, Data Modeling, Security, Communication, Teamwork

---

## Important Design Notes

1. **JSONB arrays** (concepts, skills_built, etc.) are used in MVP for flexibility. Migrate to proper join tables when content volume grows.
2. **Slugs** are used for URL routing and static data references. They must be unique and URL-safe.
3. **Progress without auth** — for demo purposes, progress can be stored in `localStorage` keyed by a session ID, with the same `UserCourseProgress` shape.
4. **Graph traversal** — the frontend loads the full `CourseGraph` (nodes + edges) once and traverses it client-side for visualization. With 26 courses this is well within client-side limits.
