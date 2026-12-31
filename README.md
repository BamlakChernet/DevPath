# DevPath

**Find Your Way Through Software Engineering**

DevPath is a full-stack learning and career navigation platform for Software Engineering students. It helps connect university coursework to practical engineering skills, real career paths, technical interview preparation, and measurable personal progress.

```
University Courses → Concepts & Skills → Practical Applications → Career Paths → DSA & Interviews → Personal Progress
```

DevPath is **not** an LMS, university management system, LeetCode clone, job board, or generic AI chatbot.

---

## The Problem DevPath Solves

Software Engineering students often study courses in isolation — passing exams without seeing how Fundamentals of Programming, OOP, Data Structures & Algorithms, Databases, and Operating Systems connect to each other, to real jobs, or to technical interviews.

DevPath answers those missing questions in one place:
- **What am I learning, and why does it matter?**
- **How do my courses build on one another?**
- **Where is this knowledge used in practice?**
- **Which skills and career paths does it support?**
- **How do I start practicing DSA and technical interviews without getting overwhelmed?**
- **Where am I in my journey, and what should I focus on next?**

---

## Main Features

- **Landing Page (`/`)** — Introduces DevPath's core connection model, featured curriculum track, career paths, DSA guide, and dashboard.
- **Course Explorer (`/courses`)** — Browse 26 courses, search by name, description, concept, or skill, and filter by academic year (`Year 2`, `Year 3`, `Year 4`) and category (`Foundation`, `Core`, `Advanced`) with live progress badges.
- **Course Detail Pages (`/courses/:slug`)** — Full DevPath breakdowns for 6 core courses (why it matters, concepts, skills built, practical use, industry & interview relevance, course connections, career connections, practice ideas, DSA links, recommended next steps) plus metadata, relationships, and progress tracking for all 26 courses.
- **Interactive Curriculum Roadmap (`/roadmap`)** — Lazy-loaded ReactFlow graph displaying all 26 courses and 48 typed relationships (`prerequisite`, `builds_on`, `leads_to`, `related_to`) with aligned year column headers, edge filters, deep links (`?course=<slug>`), inspector panel, minimap, and a mobile-first **List View**.
- **Career Explorer & Detail (`/careers`, `/careers/:slug`)** — 8 Software Engineering career paths with demand filters, mapped key skills (`Essential`, `Important`, `Nice to have`), connected university courses, commonly used technologies, and interview topics.
- **Skills Explorer (`/skills`)** — Browse, search, and filter 20 core skills with related courses, related career paths, and 5-state progress tracking.
- **DSA & LeetCode Journey (`/dsa`, `/dsa/:slug`)** — 10 ordered DSA topics with beginner-friendly LeetCode guidance, curated free external learning resources, example problems, prerequisite and course links, and independent **Attempted** and **Solved** counters.
- **Student Dashboard (`/dashboard`)** — Real progress across courses, skills, and DSA using a unified calculation (`overall = round((courses% + skills% + dsa%) / 3)`), academic year breakdown, tracked courses, `Needs Review` count, prerequisite-based suggested next courses, and next DSA topic.
- **Authentication & Profile (`/login`, `/register`, `/profile`)** — Account registration, login, session restoration, profile updates (`name` and `academicYear`), and sign out.
- **Quick-Start Onboarding (`/onboarding`)** — Lightweight, account-free goal selector pointing students directly to the best starting route.

---

## Screenshots

> Screenshots have not been captured yet. Add images under `docs/screenshots/` and link them here when available.

- *Landing Page & Core Track* — placeholder
- *Course Explorer & Course Detail* — placeholder
- *Interactive Curriculum Roadmap (Desktop Map View & Mobile List View)* — placeholder
- *Skills Explorer & Career Detail* — placeholder
- *DSA Journey & Student Dashboard* — placeholder

---

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript (strict), Vite, Tailwind CSS, Radix UI primitives, React Router, ReactFlow, Lucide React |
| Backend | Node.js, Express, TypeScript (strict), Zod (v4), `bcryptjs`, `jsonwebtoken`, Helmet, `express-rate-limit`, CORS |
| Database | PostgreSQL (`pg` connection pool with parameterized queries and SQL migrations) |
| Testing & Linting | Vitest (frontend unit & data-integrity tests), Node API + PostgreSQL integration suite, ESLint |
| Workspace | npm workspaces (`frontend`, `backend`) |

---

## Architecture Overview

```
Browser (React + Vite SPA)
        │  REST / JSON (JWT Bearer Auth)
        ▼
Node.js / Express API (TypeScript)
  Routes → Middleware (auth, rate limit, Zod) → Controllers → Services → Models
        │  Parameterized SQL (pg)
        ▼
PostgreSQL (users, course_progress, dsa_progress, skill_progress)
```

- **Full-stack API mode (`VITE_USE_STATIC_DATA=false`):** Frontend authenticates against `/api/v1/auth/*` and persists student progress in PostgreSQL.
- **Static demo mode (`VITE_USE_STATIC_DATA=true`):** Frontend runs standalone using local seed data and browser `localStorage` for progress (useful for backend-free demos).

Backend seed data under `backend/src/data/` is synced with `frontend/src/data/` so both modes serve consistent courses, relationships, careers, skills, and DSA topics.

---

## Project Structure

```
devpath/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg         # DevPath D-monogram browser icon
│   │   └── site.webmanifest    # Browser app metadata
│   ├── src/
│   │   ├── components/         # ui/, common/ (incl. ErrorBoundary), layout/
│   │   ├── context/            # AuthContext
│   │   ├── data/               # Canonical curriculum seed data + integrity tests
│   │   ├── features/           # courses/, landing/, roadmap/
│   │   ├── hooks/              # useCourses, useCourseDetail, useCareers, useDSA, useSkills, useProgress
│   │   ├── layouts/            # AppLayout, PublicLayout
│   │   ├── pages/              # Route-level page components
│   │   ├── services/           # API client + domain services
│   │   ├── types/              # Shared TypeScript interfaces
│   │   └── utils/              # cn, formatters, graphUtils, progressUtils (+ tests)
│   ├── .eslintrc.cjs
│   ├── .env.example
│   └── vitest.config.ts
├── backend/
│   ├── scripts/
│   │   └── test-api.js         # API & PostgreSQL integration test suite (32 tests)
│   ├── src/
│   │   ├── config/             # env.ts, db.ts
│   │   ├── controllers/        # Thin HTTP controllers
│   │   ├── data/               # Synced mirrors of curriculum seed data
│   │   ├── db/                 # SQL migrations, migrate.ts, seed.ts
│   │   ├── middleware/         # auth, error, rateLimit, validate
│   │   ├── models/             # Parameterized PostgreSQL queries
│   │   ├── routes/             # Express routers mounted at /api/v1
│   │   ├── services/           # Business logic
│   │   ├── types/              # Backend shared types
│   │   └── utils/              # auth, progress, errors, logger
│   ├── .eslintrc.cjs
│   └── .env.example
├── docs/
│   ├── product.md
│   ├── architecture.md
│   ├── data-model.md
│   ├── api.md
│   ├── roadmap.md
│   └── deployment.md
├── .env.example
├── vercel.json                 # Vercel frontend build & SPA rewrite config
├── render.yaml                 # Render backend deployment blueprint
└── package.json                # npm workspace scripts
```

---

## Database Overview

Defined in `backend/src/db/migrations/001_initial_schema.sql` and tracked via `schema_migrations`:

| Table | Purpose |
|---|---|
| `users` | Student accounts (`id` UUID PK, `name`, unique lowercase `email`, `password_hash`, nullable `academic_year`, timestamps) |
| `course_progress` | Per-user course progress (`UNIQUE(user_id, course_slug)`, 5-state `CHECK`, percentage `0–100`, `notes`, timestamps) |
| `dsa_progress` | Per-user DSA topic progress (`UNIQUE(user_id, dsa_topic_slug)`, 5-state `CHECK`, `problems_attempted`, `problems_solved`, `needs_review`, timestamps) |
| `skill_progress` | Per-user skill progress (`UNIQUE(user_id, skill_slug)`, 5-state `CHECK`, percentage `0–100`, timestamp) |

All user-owned progress tables reference `users(id)` with `ON DELETE CASCADE`, have `updated_at` triggers, and are queried strictly with parameterized SQL scoped by `user_id`.

---

## Authentication & Progress Tracking

- **Password security:** Hashed with `bcryptjs` (salt rounds: 10); password hashes are never returned in API responses.
- **Sessions:** Signed JWT Bearer tokens (`JWT_SECRET`, configurable `JWT_EXPIRES_IN`, default `7d`). Protected endpoints enforce `requireAuth`; expired/invalid tokens trigger clean sign-out in `AuthContext`.
- **Rate limiting & hardening:** `express-rate-limit` protects `/api/v1/auth/register` and `/api/v1/auth/login`; Helmet headers, explicit CORS allowlist, and Zod request validation are enabled.
- **5 Progress States** (shared across courses, skills, and DSA topics):
  - `not_started` (`0%`) → `started` (`10%`) → `in_progress` (`50%`) → `completed` (`100%`) → `needs_review` (`75%`) → `in_progress`
  - Students can reset any course, skill, or DSA topic back to `not_started` via `DELETE /api/v1/progress/{courses|skills|dsa}/:slug`.
- **Isolation:** Every progress and dashboard query is scoped to the authenticated user's JWT `sub` claim — one student cannot view or modify another student's data.

---

## Prerequisites

- **Node.js** 18 or later
- **npm** 9+ (workspaces support)
- **PostgreSQL** 14 or later (required for full-stack API mode; not required for static demo mode)

---

## Local Development Setup

### 1. Clone and install dependencies

```bash
git clone <repository-url>
cd <repository-folder>
npm install
```

### 2. Configure environment variables

Copy the example files (never commit `.env` files):

```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```

- In `backend/.env`, set:
  - `DATABASE_URL` — your local PostgreSQL connection string (e.g. `postgresql://postgres:<password>@127.0.0.1:5432/unlost`)
  - `JWT_SECRET` — a random secret string of **at least 32 characters**
  - `ALLOWED_ORIGINS` — `http://localhost:5173,http://localhost:4173`
- In `frontend/.env`, set:
  - `VITE_USE_STATIC_DATA=false` for full-stack API mode (or `true` for standalone static demo mode)
  - `VITE_API_BASE_URL=http://localhost:3001/api/v1`

Reference templates: [.env.example](.env.example), [backend/.env.example](backend/.env.example), [frontend/.env.example](frontend/.env.example).

### 3. Create the database, run migrations, and verify seed

Create an empty PostgreSQL database named `devpath` (or keep `unlost` for existing local setups), then run:

```bash
npm run build --workspace=backend
npm run db:migrate --workspace=backend
npm run db:seed --workspace=backend
```

Migrations are idempotent. Seeding verifies tables and curriculum counts without inserting fake student accounts (`SEED_DEMO_USER=true` is strictly opt-in).

### 4. Start the backend and frontend

```bash
# Terminal 1 — Backend API (http://localhost:3001)
npm run dev:backend

# Terminal 2 — Frontend (http://localhost:5173)
npm run dev:frontend
```

Verify backend connectivity at `http://localhost:3001/health` (expected: `{"status":"ok","database":"connected",...}`).

---

## Testing, Linting & Builds

```bash
npm run type-check                    # TypeScript strict checks (frontend + backend)
npm run lint                          # ESLint checks (frontend + backend, 0 warnings allowed)
npm run test --workspace=frontend     # Vitest unit & data-integrity tests (12 tests)
npm run test:api --workspace=backend  # Backend API + PostgreSQL integration suite (32 tests)
npm run build                         # Production builds (frontend + backend)
```

---

## Deployment

This repository is prepared for deployment (not yet publicly deployed). Full instructions for managed PostgreSQL, backend hosting (Render via `render.yaml`), and frontend hosting (Vercel via `vercel.json`) are documented in [docs/deployment.md](docs/deployment.md).

---

## Current Limitations & Future Improvements

- **Course content depth:** 6 of 26 courses have full detailed DevPath breakdowns; the other 20 currently provide metadata, relationships, and honest notices pending verified syllabus details. 12 courses without verified career links display a `"still being mapped"` notice instead of generic fallbacks.
- **AI roadmap endpoint:** `POST /api/v1/ai/roadmap` is intentionally gated behind authentication and Zod validation and returns `501 NOT_IMPLEMENTED` until a live AI provider is integrated.
- **Auth features:** Uses a single 7-day JWT without refresh tokens, email verification, or password-reset flow yet.
- **Dependency roadmap:** `react-router-dom` remains on v6 (pure client-side SPA; SSR advisories do not apply) and Express `4.x` carries a transitive moderate `qs` advisory — plan upgrades deliberately with regression testing.
- **Planned additions:** Official screenshots, richer course/project content, external problem links for DSA practice items, and browser E2E CI automation.
