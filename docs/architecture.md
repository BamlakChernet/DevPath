# DevPath — Architecture Document

---

## Overview

DevPath is a monorepo containing a React frontend and a Node.js/Express backend, backed by PostgreSQL. For the MVP, the frontend can operate largely with static seed data, with the backend API layered in progressively.

```
┌─────────────────────────────────────────────────────────────┐
│                        Browser                              │
│                                                             │
│   ┌─────────────────────────────────────────────────────┐   │
│   │              React Frontend (Vite)                  │   │
│   │    TypeScript · Tailwind CSS · shadcn/ui            │   │
│   └───────────────────────┬─────────────────────────────┘   │
└───────────────────────────│─────────────────────────────────┘
                            │ HTTP / REST
┌───────────────────────────▼─────────────────────────────────┐
│                  Node.js / Express API                       │
│                     TypeScript                               │
│                                                             │
│  Routes → Controllers → Services → Models                   │
└───────────────────────────┬─────────────────────────────────┘
                            │ SQL / ORM
┌───────────────────────────▼─────────────────────────────────┐
│                      PostgreSQL                              │
│              (Supabase hosting optional)                     │
└─────────────────────────────────────────────────────────────┘
```

---

## Frontend Architecture

### Technology
- **React 18** with functional components and hooks
- **TypeScript** (strict mode)
- **Vite** for build tooling
- **Tailwind CSS** for styling
- **shadcn/ui** for accessible component primitives
- **React Router v6** for client-side routing

### Directory Structure

```
frontend/src/
├── components/          # Shared, reusable UI components
│   ├── ui/              # Base shadcn/ui re-exports and overrides
│   ├── layout/          # Header, Footer, Sidebar, Nav
│   └── common/          # Badges, Cards, Progress bars, etc.
├── pages/               # Route-level components (one per route)
│   ├── HomePage.tsx
│   ├── CoursesPage.tsx
│   ├── CourseDetailPage.tsx
│   ├── CareersPage.tsx
│   ├── CareerDetailPage.tsx
│   ├── DashboardPage.tsx
│   ├── DSAPage.tsx
│   ├── RoadmapPage.tsx
│   └── OnboardingPage.tsx
├── layouts/             # Page wrappers with nav/footer
│   ├── AppLayout.tsx    # Main authenticated layout
│   └── PublicLayout.tsx # Landing/marketing layout
├── features/            # Feature modules (self-contained)
│   ├── courses/         # Course explorer, course card, filters
│   ├── roadmap/         # Visual roadmap / relationship graph
│   ├── careers/         # Career explorer and detail
│   ├── dsa/             # DSA journey and topic list
│   ├── progress/        # Progress tracking UI
│   └── onboarding/      # Beginner onboarding flow
├── hooks/               # Custom React hooks
│   ├── useCourses.ts
│   ├── useCareers.ts
│   ├── useProgress.ts
│   └── useDSA.ts
├── services/            # ALL API calls live here
│   ├── api.ts           # Base axios/fetch client
│   ├── coursesService.ts
│   ├── careersService.ts
│   ├── skillsService.ts
│   ├── progressService.ts
│   ├── dsaService.ts
│   └── aiService.ts     # AI abstraction (stub for now)
├── types/               # Shared TypeScript interfaces
│   ├── course.types.ts
│   ├── career.types.ts
│   ├── skill.types.ts
│   ├── progress.types.ts
│   ├── dsa.types.ts
│   ├── user.types.ts
│   └── api.types.ts
├── data/                # Static seed data (MVP)
│   ├── courses.ts
│   ├── careers.ts
│   ├── skills.ts
│   ├── dsaTopics.ts
│   └── courseRelationships.ts
├── utils/               # Pure utility functions
│   ├── progressUtils.ts
│   ├── graphUtils.ts
│   └── formatters.ts
└── assets/
    ├── images/
    └── icons/
```

### Frontend Data Strategy (MVP)

For the hackathon MVP, the frontend will use **static seed data** from `src/data/` so the app is functional without a running backend. Services will be written to accept both static data and API responses, making the backend swap seamless.

```typescript
// Pattern: services can use static data or API
// In development without backend:
export async function getCourses(): Promise<Course[]> {
  if (import.meta.env.VITE_USE_STATIC_DATA === 'true') {
    return staticCourses; // from src/data/courses.ts
  }
  return apiClient.get('/courses');
}
```

### Routing Structure

```
/                         → HomePage (Landing)
/courses                  → CoursesPage (Explorer)
/courses/:id              → CourseDetailPage
/roadmap                  → RoadmapPage (Visual graph)
/careers                  → CareersPage (Explorer)
/careers/:id              → CareerDetailPage
/dsa                      → DSAPage (LeetCode journey)
/dsa/:topicId             → DSATopicPage
/dashboard                → DashboardPage (Progress)
/onboarding               → OnboardingPage (Beginner)
/profile                  → ProfilePage (future)
```

---

## Backend Architecture

### Technology
- **Node.js** with **Express**
- **TypeScript** (strict mode)
- **pg** (node-postgres) for database access
- **Zod** for request validation
- **dotenv** for environment config

### Directory Structure

```
backend/src/
├── controllers/          # Request/response handlers (thin)
│   ├── courses.controller.ts
│   ├── careers.controller.ts
│   ├── skills.controller.ts
│   ├── progress.controller.ts
│   ├── dsa.controller.ts
│   ├── roadmap.controller.ts
│   └── ai.controller.ts
├── routes/               # Express route definitions
│   ├── index.ts          # Aggregates all routes
│   ├── courses.routes.ts
│   ├── careers.routes.ts
│   ├── skills.routes.ts
│   ├── progress.routes.ts
│   ├── dsa.routes.ts
│   ├── roadmap.routes.ts
│   └── ai.routes.ts
├── services/             # Business logic (all logic here)
│   ├── courses.service.ts
│   ├── careers.service.ts
│   ├── skills.service.ts
│   ├── progress.service.ts
│   ├── dsa.service.ts
│   ├── roadmap.service.ts
│   └── ai.service.ts     # AI abstraction layer
├── models/               # DB queries / data access
│   ├── course.model.ts
│   ├── career.model.ts
│   ├── skill.model.ts
│   ├── progress.model.ts
│   ├── dsa.model.ts
│   └── user.model.ts
├── middleware/
│   ├── auth.middleware.ts
│   ├── validate.middleware.ts
│   └── error.middleware.ts
├── config/
│   ├── db.ts             # Database connection pool
│   └── env.ts            # Environment variable validation
├── utils/
│   ├── errors.ts         # Custom error classes
│   └── logger.ts
└── types/
    ├── express.d.ts      # Express type augmentations
    └── shared.types.ts
```

### Request Flow

```
Request
  → Express Router
    → Middleware (auth, validation)
      → Controller (thin — parse request, call service)
        → Service (business logic)
          → Model (database query)
            → PostgreSQL
          ← Model returns typed result
        ← Service returns domain object
      ← Controller sends response
```

---

## Database Architecture

See `docs/data-model.md` for full entity definitions.

### PostgreSQL on Supabase (Recommended for MVP)
- Supabase provides hosted PostgreSQL + Auth + Row Level Security
- Removes the need to manage a separate auth service for MVP
- Can be replaced with self-hosted Postgres later

### Key Design Decisions
1. **Course relationships are a separate table** (`course_relationships`) with a typed edge — not a simple foreign key. This enables the graph traversal needed for the roadmap visualization.
2. **Progress is tracked per entity type** — separate progress records for courses, skills, and DSA topics.
3. **All IDs are UUIDs** — avoids enumerable ID attacks and makes multi-tenant support easier later.
4. **Curricula are first-class entities** — the database supports multiple curricula so DevPath can serve different universities.

---

## AI Abstraction Layer

The AI feature is designed for future integration. The abstraction layer is in `backend/src/services/ai.service.ts`.

```typescript
// Interface that any AI provider must implement
export interface AIProvider {
  generateRoadmap(input: RoadmapInput): Promise<RoadmapOutput>;
  suggestNextSteps(context: UserContext): Promise<Suggestion[]>;
}

// The service uses the provider, not the provider's SDK directly
export class AIService {
  constructor(private provider: AIProvider) {}

  async generatePersonalizedRoadmap(input: RoadmapInput): Promise<RoadmapOutput> {
    return this.provider.generateRoadmap(input);
  }
}
```

When an AI provider is chosen, only a new provider implementation file needs to be added — no other code changes required.

---

## Authentication Strategy

### MVP (Simple)
For the hackathon MVP, authentication can be:
- Supabase Auth (email/password + social login)
- Or a simple JWT-based system

Progress tracking works without auth (stored in `localStorage`) for demo purposes, with a migration path to server-side persistence.

### Future
- Full Supabase Auth integration with Row Level Security
- Social login (GitHub recommended — aligns with SE audience)

---

## Deployment Strategy

### MVP / Hackathon
- **Frontend:** Vercel (zero-config Vite deployment)
- **Backend:** Render or Railway (Node.js hosting)
- **Database:** Supabase (free tier)

### Environment Variables
See `.env.example` for required variables.

---

## Performance Considerations

- Course relationship graph data is small enough to be fully loaded client-side for MVP
- Static seed data (`src/data/`) eliminates API latency for critical demo paths
- Route-level code splitting with React.lazy() for non-critical pages
- Progress state managed locally for instant UI feedback, synced to backend

---

## Technical Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Relationship graph complexity | High | Start with a simple directed adjacency list; use a library (e.g., `d3` or `reactflow`) for visualization |
| AI provider lock-in | Medium | Abstraction layer isolates provider SDK |
| Auth complexity slowing MVP | Medium | Use localStorage for demo; Supabase Auth for real users |
| Over-engineering the data model | Medium | Start with the defined schema; avoid premature normalization |
| PostgreSQL setup time | Low | Supabase eliminates self-hosting overhead |
| TypeScript strictness friction | Low | Configure once, enforced via tsconfig |

---

## Deferred / Out of Scope for MVP

- Live job scraping / real-time job data
- GitHub integration
- Notifications
- Advanced analytics
- Multi-university curriculum management UI
- Native mobile app
- Real-time collaboration
