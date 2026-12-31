# DevPath — API Design

---

## Overview

The DevPath REST API is versioned under `/api/v1`. All responses follow a consistent envelope format.

**Base URL:** `http://localhost:3001/api/v1` (development)

---

## Response Envelope

All API responses follow this shape:

```typescript
// Success
{
  "success": true,
  "data": <payload>,
  "meta": {               // optional, for paginated responses
    "total": 26,
    "page": 1,
    "pageSize": 20
  }
}

// Error
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "Course not found",
    "details": {}        // optional validation errors
  }
}
```

---

## Authentication

For MVP demo purposes, the API supports two modes:
1. **No auth** — public endpoints return all data (used for hackathon demo)
2. **Bearer token** — Supabase JWT in `Authorization: Bearer <token>` header

Progress endpoints require authentication in production, but will accept a `session_id` query param for anonymous demo use.

---

## Endpoints

---

### Courses

#### `GET /api/v1/courses`

Returns all courses. Supports filtering.

**Query params:**
- `year` — filter by academic year (`2`, `3`, `4`)
- `category` — filter by category (`foundation`, `core`, `advanced`)
- `search` — text search on name and description

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "slug": "data-structures-algorithms",
      "name": "Data Structures & Algorithms",
      "shortDescription": "...",
      "academicYear": 3,
      "category": "core",
      "difficulty": "intermediate",
      "interviewRelevanceLevel": "critical"
    }
  ],
  "meta": { "total": 26 }
}
```

---

#### `GET /api/v1/courses/:slug`

Returns a single course with full detail.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "slug": "data-structures-algorithms",
    "name": "Data Structures & Algorithms",
    "description": "...",
    "academicYear": 3,
    "category": "core",
    "difficulty": "intermediate",
    "whyItMatters": "...",
    "practicalUse": "...",
    "industryRelevance": "...",
    "interviewRelevance": "...",
    "interviewRelevanceLevel": "critical",
    "concepts": ["Arrays", "Trees", "Graphs", "Big-O Notation"],
    "skillsBuilt": ["Algorithmic Thinking", "Problem Solving"],
    "practiceSuggestions": ["Practice LeetCode Easy", "Implement from scratch"],
    "recommendedNext": ["advanced-algorithms", "interview-preparation"],
    "prerequisites": [
      { "id": "uuid", "slug": "fundamentals-of-programming", "name": "Fundamentals of Programming" },
      { "id": "uuid", "slug": "object-oriented-programming", "name": "Object-Oriented Programming" }
    ],
    "relatedCareers": [
      { "id": "uuid", "slug": "software-engineer", "name": "Software Engineer" },
      { "id": "uuid", "slug": "backend-engineer", "name": "Backend Engineer" }
    ],
    "relatedSkills": [
      { "id": "uuid", "slug": "dsa", "name": "DSA", "category": "dsa" }
    ],
    "projects": [...],
    "resources": [...]
  }
}
```

---

#### `GET /api/v1/courses/:slug/relationships`

Returns the course's relationship graph (for visualization).

**Response:**
```json
{
  "success": true,
  "data": {
    "course": { "id": "uuid", "slug": "...", "name": "..." },
    "relationships": [
      {
        "id": "uuid",
        "fromCourse": { "slug": "fundamentals-of-programming", "name": "Fundamentals of Programming" },
        "toCourse": { "slug": "data-structures-algorithms", "name": "Data Structures & Algorithms" },
        "relationshipType": "prerequisite",
        "weight": 3
      }
    ]
  }
}
```

---

#### `GET /api/v1/courses/graph`

Returns the **full curriculum graph** (all nodes and edges) for the roadmap visualization.

**Response:**
```json
{
  "success": true,
  "data": {
    "nodes": [
      { "id": "uuid", "slug": "...", "name": "...", "category": "core", "academicYear": 3 }
    ],
    "edges": [
      { "from": "fundamentals-of-programming", "to": "object-oriented-programming", "type": "leads_to", "weight": 3 }
    ]
  }
}
```

---

### Careers

#### `GET /api/v1/careers`

Returns all career paths.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "slug": "backend-engineer",
      "name": "Backend Engineer",
      "description": "...",
      "demandLevel": "high",
      "technologies": ["Node.js", "PostgreSQL", "Docker"],
      "icon": "server"
    }
  ]
}
```

---

#### `GET /api/v1/careers/:slug`

Returns a single career with full detail including skill requirements and course recommendations.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "slug": "backend-engineer",
    "name": "Backend Engineer",
    "description": "...",
    "technologies": ["Node.js", "PostgreSQL", "Redis", "Docker"],
    "interviewTopics": ["DSA", "System Design", "Databases", "APIs"],
    "requiredSkills": [
      { "id": "uuid", "slug": "programming", "name": "Programming", "importance": "essential" },
      { "id": "uuid", "slug": "dsa", "name": "DSA", "importance": "essential" },
      { "id": "uuid", "slug": "databases", "name": "Databases", "importance": "essential" }
    ],
    "recommendedCourses": [
      { "id": "uuid", "slug": "data-structures-algorithms", "name": "DSA", "relevance": "core" },
      { "id": "uuid", "slug": "database", "name": "Database", "relevance": "core" }
    ],
    "projects": [...]
  }
}
```

---

### Skills

#### `GET /api/v1/skills`

Returns all skills.

**Query params:**
- `category` — filter by category
- `career` — filter by career slug (returns skills relevant to that career)

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "slug": "dsa",
      "name": "Data Structures & Algorithms",
      "category": "dsa",
      "description": "...",
      "icon": "binary-tree"
    }
  ]
}
```

---

### DSA Topics

#### `GET /api/v1/dsa/topics`

Returns all DSA topics in learning order.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "slug": "arrays",
      "name": "Arrays",
      "description": "...",
      "difficulty": "beginner",
      "displayOrder": 1,
      "whyItMatters": "...",
      "interviewRelevance": "...",
      "typicalProblems": ["Two Sum", "Max Subarray", "Rotate Array"]
    }
  ]
}
```

---

#### `GET /api/v1/dsa/topics/:slug`

Returns a single DSA topic with relationships and resources.

**Response:**
```json
{
  "success": true,
  "data": {
    "id": "uuid",
    "slug": "trees",
    "name": "Trees",
    "difficulty": "intermediate",
    "displayOrder": 8,
    "prerequisites": [
      { "slug": "linked-lists", "name": "Linked Lists" }
    ],
    "relatedCourses": [
      { "slug": "data-structures-algorithms", "name": "Data Structures & Algorithms" }
    ],
    "resources": [...]
  }
}
```

---

#### `GET /api/v1/dsa/graph`

Returns the DSA progression graph.

**Response:**
```json
{
  "success": true,
  "data": {
    "nodes": [...],
    "edges": [
      { "from": "arrays", "to": "two-pointers", "type": "prerequisite" }
    ]
  }
}
```

---

### Roadmap

#### `GET /api/v1/roadmap`

Returns the full recommended roadmap for a given context. Used by the AI feature later.

**Query params (optional):**
- `career` — target career slug
- `year` — university year
- `level` — experience level

**Response:**
```json
{
  "success": true,
  "data": {
    "phases": [
      {
        "title": "Foundation",
        "description": "Core programming and computer science fundamentals",
        "courses": [...],
        "skills": [...],
        "estimatedWeeks": 8
      }
    ],
    "totalEstimatedWeeks": 52
  }
}
```

---

### Progress

All progress endpoints require authentication (or `session_id` for demo mode).

#### `GET /api/v1/progress`

Returns a summary of the current user's progress across all categories.

**Response:**
```json
{
  "success": true,
  "data": {
    "overall": 34,
    "courses": {
      "total": 26,
      "completed": 5,
      "inProgress": 3,
      "started": 2,
      "notStarted": 16,
      "percentage": 32
    },
    "skills": {
      "total": 20,
      "acquired": 4,
      "percentage": 20
    },
    "dsa": {
      "total": 10,
      "completed": 1,
      "inProgress": 1,
      "percentage": 15
    }
  }
}
```

---

#### `GET /api/v1/progress/courses`

Returns the user's progress for all courses.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "courseId": "uuid",
      "courseSlug": "data-structures-algorithms",
      "courseName": "Data Structures & Algorithms",
      "status": "in_progress",
      "progressPercentage": 45,
      "startedAt": "2026-01-15T10:00:00Z",
      "updatedAt": "2026-08-10T14:30:00Z"
    }
  ]
}
```

---

#### `PATCH /api/v1/progress/courses/:slug`

Updates the user's progress for a specific course.

**Request body:**
```json
{
  "status": "in_progress",
  "progressPercentage": 50,
  "notes": "Completed arrays and linked lists sections"
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "courseId": "uuid",
    "status": "in_progress",
    "progressPercentage": 50,
    "updatedAt": "2026-08-16T12:00:00Z"
  }
}
```

---

#### `PATCH /api/v1/progress/skills/:slug`

Updates the user's progress for a specific skill.

**Request body:**
```json
{
  "status": "in_progress",
  "progressPercentage": 60
}
```

---

#### `GET /api/v1/progress/dsa`

Returns the user's DSA progress across all topics.

---

#### `PATCH /api/v1/progress/dsa/:slug`

Updates DSA progress for a specific topic.

**Request body:**
```json
{
  "status": "in_progress",
  "problemsAttempted": 15,
  "problemsSolved": 12,
  "needsReview": false
}
```

---

### AI (Future)

#### `POST /api/v1/ai/roadmap`

Generates a personalized roadmap using the AI provider.

**Request body:**
```json
{
  "currentLevel": "intermediate",
  "universityYear": 3,
  "completedCourses": ["fundamentals-of-programming", "database"],
  "currentSkills": ["programming", "sql"],
  "careerGoal": "backend-engineer",
  "availableHoursPerWeek": 10,
  "weakAreas": ["dsa", "system-design"],
  "targetTimeframeWeeks": 24
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "assessment": "You have strong programming foundations...",
    "strengths": ["Programming", "Databases"],
    "skillGaps": ["DSA", "APIs", "System Design"],
    "recommendedCourses": [...],
    "recommendedSkills": [...],
    "recommendedProjects": [...],
    "dsaPlan": { "startWith": "arrays", "weeklyProblemTarget": 5 },
    "interviewPlan": { "startInWeeks": 16, "focusAreas": ["DSA", "System Design"] },
    "nextMilestone": "Complete Data Structures & Algorithms",
    "weeklyPlan": [...]
  }
}
```

> **Note:** This endpoint returns mock data in MVP. A stub service will be in place so the UI can be built without a real AI provider.

---

## Error Codes

| Code | HTTP Status | Description |
|---|---|---|
| `NOT_FOUND` | 404 | Resource not found |
| `VALIDATION_ERROR` | 400 | Invalid request parameters |
| `UNAUTHORIZED` | 401 | Missing or invalid auth token |
| `FORBIDDEN` | 403 | Insufficient permissions |
| `INTERNAL_ERROR` | 500 | Unexpected server error |

---

## Rate Limiting

For MVP, no rate limiting. Add before public launch.
Recommended: 100 requests per minute per IP for unauthenticated, 500 for authenticated.
