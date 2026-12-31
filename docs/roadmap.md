# DevPath — Development Roadmap

> This is the authoritative task breakdown for building DevPath.
> Each phase includes: Objective, Tasks, Dependencies, Definition of Done, Complexity, and Assigned Agent.

---

## MVP Priority Summary

| Priority | Features |
|---|---|
| **MUST HAVE** | Landing page, Course Explorer, Course Detail, Visual Roadmap, Career Connections, Progress Tracking, DSA/LeetCode Guidance, 5 deep course examples |
| **SHOULD HAVE** | Full curriculum data, More careers, Projects, Resources, Auth, Beginner onboarding |
| **NICE TO HAVE** | AI roadmap, GitHub integration, Live job data, Advanced analytics, Notifications |

---

## Phase 1 — Architecture & Repository Foundation

**Objective:** Set up the monorepo, tooling, and project skeleton so every other agent can work without friction.

**Status: ✅ COMPLETE**

**Tasks:**
- [x] Create `AGENTS.md` with full rules and agent roster
- [x] Create `docs/product.md`
- [x] Create `docs/architecture.md`
- [x] Create `docs/data-model.md`
- [x] Create `docs/api.md`
- [x] Create `docs/roadmap.md`
- [x] Initialize frontend project (Vite + React + TypeScript)
- [x] Configure Tailwind CSS
- [x] Initialize backend project (Express + TypeScript)
- [x] Set up monorepo structure (npm workspaces)
- [x] Create `.env.example`
- [x] Create `README.md`
- [x] Configure TypeScript strict mode for both frontend and backend
- [x] Create all empty directory placeholders (`.gitkeep` files)
- [x] Create TypeScript type files (`types/`) with all interfaces from data model
- [x] Create static seed data files in `frontend/src/data/`

**Complexity:** Low-Medium

**Assigned Agent:** Kiro (architecture setup), Codex (tooling and config)

---

## Phase 2 — Frontend Shell

**Objective:** Create the navigation, layouts, routing, and design system foundation.

**Status: ✅ COMPLETE**

**Tasks:**
- [x] Create `AppLayout.tsx` with responsive header and footer
- [x] Create `PublicLayout.tsx` for landing/marketing pages
- [x] React Router with all routes defined
- [x] Create `Header` component — responsive with mobile drawer (hamburger menu)
- [x] Create `PublicHeader` component — marketing variant
- [x] Create `Footer` component
- [x] Tailwind theme tokens (colors, typography, spacing) — in `tailwind.config.ts` and `index.css`
- [x] shadcn/ui-style primitive components in `components/ui/`: Button, Badge, Card, Progress, Separator, Breadcrumb, Skeleton, Tabs
- [x] Common components in `components/common/`: PageContainer, LoadingSpinner, PageLoader, ErrorMessage, PageError, EmptyState
- [x] `cn()` utility in `utils/cn.ts`
- [x] Barrel exports for all component directories
- [x] Updated all placeholder pages to use `PageContainer` for consistent layout
- [x] Built full `NotFoundPage` (404) with DevPath branding
- [x] Accessibility: skip-to-content link, focus-visible rings, aria attributes, role attributes
- [x] Fixed TypeScript strict mode errors (vite/client types, unused imports)
- [x] `npm run type-check` — 0 errors
- [x] `npm run build` — clean production build

**Dependencies:** Phase 1 complete

**Complexity:** Medium

**Assigned Agent:** Kiro

---

## Phase 3 — Landing Page

**Objective:** Create a compelling, conversion-oriented landing page that communicates DevPath's core value.

**Status: ✅ COMPLETE**

**Tasks:**
- [x] Hero section — headline, tagline, product visual (showing Courses → Skills → Practice → Career → Next Step), CTA buttons to /roadmap and /courses
- [x] Problem section — "Ever studied a course just to pass the exam?" with 4 relatable problem cards
- [x] Solution section — "You're not behind. You just need direction." with 2 flow examples using real course data (DSA track, Database/Backend track)
- [x] How It Works section — 4 steps: Explore, Connect, Practice, Progress
- [x] Course Connections section — interactive mini roadmap using real slugs, links to course detail pages
- [x] DSA & LeetCode section — progression visual, guidance list, required disclaimer re: LeetCode not being universal
- [x] Career Paths section — all 8 careers from real seed data with demand level and tech tags
- [x] Progress teaser section — dashboard mockup showing 5 progress states, progress bars
- [x] Final CTA section — "Stop wondering what to learn next."
- [x] Responsive design (mobile-first, all sections stack properly)
- [x] Real seed data used throughout (no invented data, no fake statistics)
- [x] All CTAs navigate to correct routes
- [x] `npm run type-check` — 0 errors
- [x] `npm run build` — clean (257KB / 77KB gzipped)
- [x] All 11 routes tested — all 200

**Architecture note:** Section components live in `frontend/src/features/landing/` (8 components). `HomePage.tsx` composes them. This keeps the page maintainable and each section independently editable.

**Dependencies:** Phase 2 complete

**Complexity:** Medium

**Assigned Agent:** Kiro

---

## Phase 4 — Course Data & Course Explorer

**Objective:** Build the course explorer with real data and filtering.

**Status: ✅ COMPLETE**

**Tasks:**
- [x] Static seed data for all 26 courses in `frontend/src/data/courses.ts` — all have id, slug, name, year, category, shortDescription; 5 priority courses fully developed
- [x] `CoursesPage` with course grid grouped by year
- [x] Filter bar: by year (2/3/4), by category (foundation/core/advanced), search with clear button
- [x] `useCourses` hook implemented and wired
- [x] `coursesService.ts` reads from static data (VITE_USE_STATIC_DATA mode)
- [x] Responsive grid layout (1 → 2 → 3 columns)
- [x] Course cards with category accent bar, badges, metadata
- [x] Clicking a course card navigates to `/courses/:slug`
- [x] Empty state when no results found
- [x] `npm run type-check` — 0 errors
- [x] `npm run build` — clean

**Dependencies:** Phase 2 complete, Phase 1 types complete

**Complexity:** Medium

**Assigned Agent:** Kiro

---

## Phase 5 — Course Detail Experience

**Objective:** Build the full DevPath course detail experience — the core content page that answers all 10 student questions.

**Status: ✅ COMPLETE**

**Tasks:**
- [x] `useCourseDetail` hook — fetches course, resolves relationship groups, loads progress
- [x] `CourseHero` — name, year, category, interview relevance badges, description, progress card with cycle button
- [x] `CourseWhyMatters` — "Why does this matter?" — brand-highlighted, most important section
- [x] `CourseConcepts` — "What you'll learn" — scannable 2-column checklist grid
- [x] `CourseSkills` — "Skills you'll gain" — pill tags
- [x] `CoursePracticalUse` — "Where will you use this?" — practical + industry cards
- [x] `CourseConnections` — prerequisites / builds-on / leads-to / related grouped list, links to related pages, link to roadmap
- [x] `CourseCareerConnection` — relevant careers grid with demand level badges, links to /careers/:slug
- [x] `CoursePractice` — numbered practice/project ideas
- [x] `CourseInterviewRelevance` — visual intensity meter (4 bars), level + explanation
- [x] `CourseDSAConnection` — shown only for DSA-connected courses, progression guide, CTA to /dsa
- [x] `CourseWhatNext` — "What's next?" — recommended next courses from data, links to course pages, CTA to roadmap
- [x] Two-column layout on desktop (main content + sidebar), single column on mobile
- [x] Invalid slug → error state with retry + link back to /courses
- [x] Minimal-content notice for non-priority courses
- [x] Progress persists via localStorage, cycles through all 5 states
- [x] All feature components in `frontend/src/features/courses/` with barrel export
- [x] `npm run type-check` — 0 errors
- [x] `npm run build` — clean (1636 modules, 33.44 kB CSS, 325 kB JS)
- [x] All 8 routes tested (/, /courses, 5 priority course slugs, invalid slug) — all 200

**Routes verified:**
- `/courses/fundamentals-of-programming` ✅
- `/courses/data-structures-algorithms` ✅
- `/courses/database` ✅
- `/courses/object-oriented-programming` ✅
- `/courses/operating-systems` ✅
- `/courses/invalid-slug` ✅ (error state)

**Dependencies:** Phase 4 complete

**Complexity:** Medium-High

**Assigned Agent:** Kiro

---

## Phase 6 — Interactive Curriculum Roadmap

**Objective:** Build the visual course relationship graph — the primary visual feature of DevPath.

**Tasks:**
- [ ] Evaluate and confirm `reactflow` (already in package.json) for graph rendering
- [ ] Create `RoadmapPage` with full curriculum graph using `courseRelationships.ts` data
- [ ] Implement nodes: color-coded by year/category
- [ ] Implement edges: styled by relationship type (prerequisite, leads_to, builds_on, related_to)
- [ ] Click on a node → navigate to course detail page
- [ ] Hover on a node → show mini tooltip with course name, category, year
- [ ] Highlight a course's direct connections on hover/select
- [ ] Legend for node colors and edge types
- [ ] Filter by year or category (highlights subgraph)
- [ ] Responsive — works on desktop (primary) and tablet
- [ ] "View in full roadmap" deep-link from course detail pages

**Dependencies:** Phase 5 complete (course detail pages with relationship data)

**Definition of Done:**
- All 26 courses visible as nodes
- All 70+ relationship edges rendered
- Clicking a node navigates to course detail
- Graph is readable and not cluttered
- Demo story flow is visually clear (Programming → OOP → DSA)

**Complexity:** High (graph layout and interactivity)

**Assigned Agent:** Codex

**Technical Note:** `reactflow` is already declared in `frontend/package.json`. Use it unless a specific issue arises. Document the choice in `architecture.md`.

---

## Phase 7 — Course Relationships (Deep)

**Objective:** Make the course relationships interactive and explorable within course detail pages.

**Tasks:**
- [ ] Create `CourseRelationshipGraph` component — mini embedded graph on course detail page
- [ ] Show the course's direct neighborhood: prerequisites → this course → what it leads to
- [ ] Implement `GET /api/v1/courses/:slug/relationships` (or static data equivalent)
- [ ] "View in full roadmap" link from course detail → opens roadmap with this course highlighted
- [ ] "Prerequisites" section shows progress state of each prerequisite
- [ ] Visual indicator: "You are ready for this course" vs "Missing prerequisites"

**Dependencies:** Phase 5 (roadmap visualization), Phase 6 (course detail)

**Definition of Done:**
- Every course detail page shows its relationship context
- Prerequisite readiness indicator works
- Mini-graph is embedded and interactive
- Links between related courses work correctly

**Complexity:** Medium

**Assigned Agent:** Codex

---

## Phase 8 — Career Explorer

**Objective:** Build the career exploration feature connecting courses to SE career paths.

**Tasks:**
- [ ] Create static seed data for all 8 careers in `frontend/src/data/careers.ts`
  - Include: skills, required courses, technologies, interview topics
- [ ] Create `CareerCard` component
- [ ] Create `CareersPage` with career grid
- [ ] Create `CareerDetailPage` with:
  - Career overview
  - Required skills (with importance levels)
  - Recommended courses (linked)
  - Skill progression path
  - Technologies commonly used
  - Interview topics
  - Project ideas
- [ ] On course detail pages: "Careers that use this" section links to career pages
- [ ] On career pages: "Courses that build this career" links back to courses

**Dependencies:** Phase 6 complete

**Definition of Done:**
- All 8 careers have working detail pages
- Skills are categorized as essential/important/nice-to-have
- Course ↔ Career links are bidirectional and working
- Career pages show a clear skill progression path

**Complexity:** Medium

**Assigned Agent:** Codex (components), Claude (career content)

---

## Phase 9 — Progress Tracking

**Objective:** Build the progress tracking system and dashboard.

**Tasks:**
- [ ] Create progress state machine (`not_started → started → in_progress → completed / needs_review`)
- [ ] Create `useProgress` hook with localStorage persistence
- [ ] Create `ProgressContext` for global progress state
- [ ] Add "Mark Progress" controls to course cards and detail pages
- [ ] Create `DashboardPage` with:
  - Overall journey progress bar
  - Courses progress breakdown (by year/category)
  - Skills progress
  - DSA progress
  - Recently updated courses
  - Suggested next steps
- [ ] Add progress badges to course cards in the explorer
- [ ] Add progress indicator to roadmap nodes
- [ ] Create `progressService.ts` (localStorage for demo, API-ready interface)

**Dependencies:** Phase 6, Phase 8

**Definition of Done:**
- Progress persists across page reloads (localStorage)
- Dashboard shows accurate totals and percentages
- Progress state changes immediately update all relevant UI
- The demo flow (Not Started → Started → In Progress → Completed) works end-to-end

**Complexity:** Medium

**Assigned Agent:** Codex

---

## Phase 10 — DSA & LeetCode Journey

**Objective:** Build the DSA learning journey — one of DevPath's core differentiators.

**Tasks:**
- [ ] Create DSA topic seed data in `frontend/src/data/dsaTopics.ts`
  - 10 topics in order: Arrays, Strings, Hash Maps, Two Pointers, Sliding Window, Linked Lists, Stacks/Queues, Trees, Graphs, Dynamic Programming
  - Each topic: difficulty, why it matters, interview relevance, typical problems, prerequisites
- [ ] Create `DSAPage` with:
  - "What is LeetCode?" onboarding section (for beginners)
  - "When should you start?" guidance
  - DSA topic progression visualization (linear or graph)
  - Progress tracking per topic
- [ ] Create `DSATopicPage` with topic detail:
  - Description, difficulty, why it matters
  - Interview relevance
  - Typical problem types
  - Related university courses
  - Practice resources
  - Progress tracking (problems attempted/solved)
- [ ] LeetCode onboarding section (all items from product.md)
- [ ] DSA ↔ Course links (DSA course detail links to DSA journey, and vice versa)

**Dependencies:** Phase 9 (progress tracking)

**Definition of Done:**
- All 10 DSA topics are visible with full content
- Progress tracking works per topic
- LeetCode onboarding section covers all items from the product doc
- The connection between university DSA course and practical LeetCode prep is clear
- Demo story works: Student discovers DSA → sees LeetCode guidance → starts tracking

**Complexity:** Medium-High

**Assigned Agent:** Codex (components), Claude (educational content)

---

## Phase 11 — Beginner Onboarding

**Objective:** Create an onboarding flow for users new to Software Engineering.

**Tasks:**
- [ ] Create `OnboardingPage` multi-step flow
- [ ] Step 1: "Have you programmed before?" (Yes/No)
- [ ] Step 2: "What interests you?" (multi-select from SE areas)
- [ ] Step 3: "What is your current level?" (beginner/intermediate/advanced)
- [ ] Step 4: "What is your goal?" (career path selector)
- [ ] Step 5: "How many hours per week can you study?"
- [ ] Step 6: "Do you have a preferred programming language?"
- [ ] Generate and display a beginner path based on answers
- [ ] Save onboarding answers to localStorage / user profile
- [ ] Show a "Start Here" CTA on landing page that links to onboarding

**Dependencies:** Phase 8 (careers), Phase 4 (courses)

**Definition of Done:**
- All 6 onboarding steps work
- A relevant beginner path is generated based on answers
- The generated path shows actionable first steps
- Onboarding can be skipped

**Complexity:** Medium

**Assigned Agent:** Codex (flow/logic), Claude (copy and path generation logic)

---

## Phase 12 — AI Personalized Roadmap

**Objective:** Integrate an AI provider to generate personalized learning roadmaps.

**Tasks:**
- [ ] Choose AI provider (OpenAI, Anthropic, or other)
- [ ] Implement `AIProvider` interface in `backend/src/services/ai.service.ts`
- [ ] Create provider implementation file (e.g., `openai.provider.ts`)
- [ ] Implement `POST /api/v1/ai/roadmap` endpoint
- [ ] Create `RoadmapGeneratorForm` component (collects user context)
- [ ] Create `PersonalizedRoadmapPage` to display AI output
- [ ] Handle loading states, errors, and retries gracefully
- [ ] Ensure mock/static fallback works when AI is unavailable

**Dependencies:** Phase 11 (onboarding data), all previous phases for context

**Definition of Done:**
- AI roadmap endpoint accepts user context and returns structured output
- Frontend displays the personalized roadmap clearly
- Fallback to static roadmap works without AI
- Provider can be swapped by changing only the provider implementation file

**Complexity:** High

**Assigned Agent:** Codex (integration), Kiro (abstraction design)

---

## Phase 13 — Testing

**Objective:** Add sufficient test coverage for demo confidence.

**Tasks:**
- [ ] Set up Vitest for frontend unit tests
- [ ] Set up Jest (or Vitest) for backend unit tests
- [ ] Test utility functions (progress calculations, graph traversal)
- [ ] Test `useProgress` hook
- [ ] Test API endpoints with supertest
- [ ] Test course relationship graph data integrity (no circular prerequisites in wrong direction)
- [ ] Manual demo walkthrough — verify all demo story steps work

**Dependencies:** All phases complete

**Definition of Done:**
- Core utilities have unit test coverage
- API endpoints have basic integration tests
- Demo walkthrough completes without errors

**Complexity:** Medium

**Assigned Agent:** Codex

---

## Phase 14 — Deployment

**Objective:** Deploy DevPath to a public URL for the hackathon demo.

**Tasks:**
- [ ] Deploy frontend to Vercel
- [ ] Deploy backend to Render or Railway
- [ ] Set up Supabase project (database + optional auth)
- [ ] Run database migrations / seed scripts
- [ ] Configure environment variables in deployment platforms
- [ ] Set up CORS for frontend ↔ backend communication
- [ ] Verify all demo story steps work on the deployed URL
- [ ] Set up custom domain if available

**Dependencies:** Phase 13

**Definition of Done:**
- Public URL is accessible
- All demo story steps work end-to-end on the deployed version
- No console errors in production

**Complexity:** Medium

**Assigned Agent:** Codex

---

## Phase 15 — Hackathon Demo & Presentation

**Objective:** Polish the demo and prepare the presentation.

**Tasks:**
- [ ] Run the full demo story end-to-end and fix any issues
- [ ] Add any missing copy or placeholder content
- [ ] Ensure the 5 priority courses have complete, polished content
- [ ] Prepare a demo script (the student DSA discovery story)
- [ ] Create slides or screen recording if needed
- [ ] Polish visual details: spacing, typography, colors
- [ ] Test on the presentation device/screen
- [ ] Write the final README.md with project description and live URL

**Dependencies:** Phase 14

**Definition of Done:**
- Demo runs without issues
- All must-have features work
- The product story is clear and compelling

**Complexity:** Low (polish)

**Assigned Agent:** All agents

---

## Critical Path (Fastest Route to Demo)

The minimum path to a working hackathon demo:

```
Phase 1 (Foundation)          ✅ Complete
    ↓
Phase 2 (Frontend Shell)      ✅ Complete
    ↓
Phase 3 (Landing Page)        ✅ Complete
    ↓
Phase 4 (Course Explorer)     ✅ Complete
    ↓
Phase 5 (Course Detail)       ✅ Complete
    ↓
Phase 6 (Visual Roadmap)      ← NEXT
    ↓
Phase 9 (Progress Tracking)
    ↓
Phase 10 (DSA Journey)
    ↓
Phase 14 (Deploy)
    ↓
Phase 15 (Polish & Demo)
```

Phases 7 (Deep Relationships), 8 (Career Explorer), 11 (Onboarding), and 12 (AI) can be added in parallel or deferred to post-demo.

---

## Technical Risks

| Risk | Phase | Severity | Mitigation |
|---|---|---|---|
| Graph visualization complexity | 5 | High | Use `reactflow` or fallback to table/list layout for demo |
| Static data volume | 4 | Medium | Start with 5 courses, add others incrementally |
| Auth integration time | 9 | Medium | Use localStorage for demo; auth is SHOULD HAVE not MUST HAVE |
| AI API costs/latency | 12 | Medium | Stub with mock data; real AI is NICE TO HAVE |
| Course content quality | 4, 6 | High | Claude agent prioritizes content for the 5 priority courses |
| Deployment issues | 14 | Medium | Test deployment early (after Phase 2) |
