# DevPath

**Find Your Way Through Software Engineering**

DevPath is a full-stack learning and career navigation platform for Software Engineering students. It connects university coursework to practical engineering concepts, core skills, real career paths, technical interview preparation, and personal progress — helping students see the bigger picture behind what they study.

```text
University Courses → Concepts & Skills → Practical Applications → Career Paths → DSA & Interviews → Personal Progress
```

- **Live Application (Vercel `main` branch URL):** https://dev-path-git-main-bamlakchernets-projects.vercel.app/
- **Backend API (Render):** https://devpath-api-bdpw.onrender.com
- **GitHub Repository:** https://github.com/BamlakChernet/DevPath

---

## 1. Project Introduction

### The Problem DevPath Solves

Software Engineering students often study courses one exam at a time without seeing how foundational subjects — such as Fundamentals of Programming, Object-Oriented Programming, Data Structures & Algorithms, Databases, and Operating Systems — connect to each other, to real engineering roles, or to technical interviews.

DevPath helps students answer:
- **What am I learning, and why does it matter?**
- **How do my courses build on one another?**
- **Where is this knowledge applied in real software engineering?**
- **Which technical skills and career paths rely on this course?**
- **How should I approach Data Structures & Algorithms (DSA) and interview prep?**
- **Where am I in my progress, and what should I focus on next?**

### Purpose & Target Users

- **Target users:** University Software Engineering students (especially early- to mid-program learners) and beginners navigating how academic coursework maps to industry expectations.
- **What DevPath is not:** It is not an LMS, university management system, LeetCode clone, job board, or generic AI chatbot.

---

## 2. Main Features

| Feature | Route(s) | Description |
|---|---|---|
| **Landing Page** | `/` | Introduces DevPath's learning model, featured curriculum track, career paths, DSA guide, and dashboard overview. |
| **Course Explorer** | `/courses` | Browse **26 courses**, search by name, description, concept, or skill, and filter by academic year (`Year 2`, `Year 3`, `Year 4`) and category (`Foundation`, `Core`, `Advanced`) with live progress indicators. |
| **Course Details** | `/courses/:slug` | Full breakdowns for **6 core courses** (why it matters, concepts, skills, practical use, industry & interview relevance, course/career connections, practice ideas, DSA links, and next steps), plus metadata, relationships, and progress tracking for all 26 courses. |
| **Interactive Curriculum Roadmap** | `/roadmap` | Lazy-loaded ReactFlow graph displaying **26 course nodes** and **48 typed connections** (`prerequisite`, `builds_on`, `leads_to`, `related_to`) with year column headers, edge filters, deep links (`?course=<slug>`), inspector panel, minimap, and a mobile-friendly **List View**. |
| **Career Explorer** | `/careers`, `/careers/:slug` | **8 Software Engineering career paths** with demand filters, mapped skills (`Essential`, `Important`, `Nice to have`), connected university courses, common technologies, and interview topics. |
| **Skills Explorer** | `/skills` | Browse, search, and filter **20 skills** across categories with linked courses, linked careers, and 5-state progress tracking. |
| **DSA Learning Section** | `/dsa`, `/dsa/:slug` | **10 ordered DSA topics** with beginner-friendly LeetCode guidance, curated free external resources, example problems, prerequisite and course connections, and separate **Attempted** and **Solved** counters. |
| **Personalized Dashboard** | `/dashboard` | Tracks real progress across courses, skills, and DSA using a unified calculation (`round((courses% + skills% + dsa%) / 3)`), academic year breakdown, `Needs Review` count, prerequisite-based suggested next courses, and next DSA topic. |
| **Authentication & Profile** | `/register`, `/login`, `/profile` | Student registration, login, session restoration, profile updates (`name` and `academicYear`), and sign out. |
| **Individual Progress Tracking** | Integrated across pages | Shared 5-state progress system (`not_started`, `started`, `in_progress`, `completed`, `needs_review`) with percentages and reset support (`DELETE`), persisted per authenticated user in PostgreSQL. |
| **Onboarding** | `/onboarding` | Lightweight, account-free goal selector that routes students directly to the best starting section. |

> **Note:** DevPath also includes a custom 404 page for unmatched routes and React error boundary handling.

---

## 3. Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 18, TypeScript (strict), Vite 5, React Router 6, ReactFlow 11, Tailwind CSS 3, Radix UI primitives, Lucide React, `clsx`, `tailwind-merge`, `class-variance-authority` |
| **Backend** | Node.js (>=18), Express 4, TypeScript (strict), Zod 4, `jsonwebtoken` (JWT), `bcryptjs`, Helmet, `express-rate-limit`, CORS, `dotenv` |
| **Database** | PostgreSQL (`pg` connection pool with parameterized SQL queries and SQL migrations); hosted on **Neon** in production |
| **Testing & Linting** | Vitest (12 frontend unit & data-integrity tests), Node API + PostgreSQL integration suite (32 tests), ESLint 8 |
| **Workspace** | npm workspaces (`frontend`, `backend`) |
| **Deployment** | **Vercel** (frontend), **Render** (backend), **Neon** (managed PostgreSQL) |

---

## 4. Architecture

DevPath uses a decoupled full-stack architecture with a React SPA communicating over REST/JSON with a Node.js/Express API backed by PostgreSQL.

```mermaid
flowchart LR
    Student["Student Browser"] --> FE["Frontend SPA<br/>React + Vite + React Router<br/>(Vercel)"]
    FE -- "HTTPS REST / JSON<br/>Authorization: Bearer JWT" --> BE["Backend API<br/>Node.js + Express + TypeScript<br/>(Render)"]
    BE -- "Helmet · CORS · Rate Limit · Zod" --> Logic["Controllers → Services → Models"]
    Logic -- "Parameterized SQL over TLS (pg)" --> DB["PostgreSQL Database<br/>users · course_progress<br/>dsa_progress · skill_progress<br/>(Neon)"]
```

### Runtime Modes

- **Full-stack API mode (`VITE_USE_STATIC_DATA=false`):** Used in production. The frontend calls `VITE_API_BASE_URL`, authenticates via JWT Bearer tokens, and persists all student progress in PostgreSQL.
- **Static demo mode (`VITE_USE_STATIC_DATA=true`):** Frontend-only mode using local seed data (`frontend/src/data/`) and browser `localStorage` for progress without requiring a backend or database.

Curriculum seed files in `backend/src/data/` mirror `frontend/src/data/` so both modes return consistent courses, relationships, careers, skills, and DSA topics.

### Database Schema

Defined in [backend/src/db/migrations/001_initial_schema.sql](backend/src/db/migrations/001_initial_schema.sql) and tracked via `schema_migrations`:

| Table | Purpose |
|---|---|
| `users` | Student accounts (`id` UUID PK, `name`, unique `email`, `password_hash`, nullable `academic_year`, timestamps) |
| `course_progress` | Per-user course progress (`UNIQUE(user_id, course_slug)`, 5-state `CHECK`, `progress_percentage` `0–100`, `notes`, timestamps) |
| `dsa_progress` | Per-user DSA progress (`UNIQUE(user_id, dsa_topic_slug)`, 5-state `CHECK`, `problems_attempted`, `problems_solved`, `needs_review`, timestamps) |
| `skill_progress` | Per-user skill progress (`UNIQUE(user_id, skill_slug)`, 5-state `CHECK`, `progress_percentage` `0–100`, timestamp) |

All progress tables reference `users(id)` with `ON DELETE CASCADE`, maintain `updated_at` triggers, and are queried strictly with parameterized SQL scoped to the authenticated user.

### Backend API Route Groups

| Prefix | Purpose |
|---|---|
| `GET /health` | Service health and database connectivity check (`connected`, `disconnected`, or `not_configured`) |
| `/api/v1/auth` | `POST /register`, `POST /login` (rate-limited), `GET /me`, `PATCH /me` (JWT protected) |
| `/api/v1/courses` | Course catalog, details, and relationship data |
| `/api/v1/careers` | Career paths, skills, and connected courses |
| `/api/v1/skills` | Core skills metadata and mappings |
| `/api/v1/dsa` | DSA topics, resources, and problem guidance |
| `/api/v1/roadmap` | Curriculum graph nodes and edges |
| `/api/v1/progress` | JWT-protected summary, `GET`/`PATCH`/`DELETE` for `courses`, `skills`, and `dsa` |
| `/api/v1/dashboard` | JWT-protected progress summaries and prerequisite-based next-step recommendations |
| `POST /api/v1/ai/roadmap` | Reserved endpoint (JWT + Zod validated); currently returns `501 NOT_IMPLEMENTED` |

### Authentication & Progress States

- **Passwords:** Hashed with `bcryptjs`; hashes are never exposed in API responses.
- **Sessions:** Signed JWT Bearer tokens (`JWT_SECRET`, configurable `JWT_EXPIRES_IN`, default `7d`). `401` responses trigger automatic sign-out in `AuthContext`.
- **Hardening:** Helmet security headers, explicit CORS origin allowlist (`ALLOWED_ORIGINS`), Zod request validation, and `express-rate-limit` on `/api/v1/auth/register` and `/api/v1/auth/login`.
- **5 Progress States** (consistent across courses, skills, and DSA topics):
  - `not_started` (`0%`) → `started` (`10%`) → `in_progress` (`50%`) → `completed` (`100%`) → `needs_review` (`75%`) → `in_progress`
  - Any item can be reset to `not_started` via `DELETE /api/v1/progress/{courses|skills|dsa}/:slug`.

---

## 5. Installation and Local Setup

### Prerequisites

- **Node.js** 18 or later
- **npm** 9+ (for npm workspaces)
- **PostgreSQL** 14 or later (required for full-stack API mode; optional if using static demo mode)

### 1. Clone the repository & install dependencies

```powershell
git clone https://github.com/BamlakChernet/DevPath.git
cd DevPath
npm install
```

### 2. Configure environment variables

Copy the example templates (never commit `.env` files):

```powershell
Copy-Item backend\.env.example backend\.env
Copy-Item frontend\.env.example frontend\.env
```

Edit `backend/.env` with your **local** development values (keep production Neon credentials strictly in Render, not in local files):
- `PORT=3001`
- `NODE_ENV=development`
- `DATABASE_URL` — your local non-SSL PostgreSQL connection string (for example, `postgresql://postgres:<password>@127.0.0.1:5432/unlost`)
- `TEST_DATABASE_URL` — optional separate local database for `test:api`
- `JWT_SECRET` — a random secret string of **at least 32 characters**
- `JWT_EXPIRES_IN=7d`
- `ALLOWED_ORIGINS=http://localhost:5173,http://localhost:4173`
- `AUTH_RATE_LIMIT_WINDOW_MS=900000`
- `AUTH_RATE_LIMIT_MAX=30`
- `SEED_DEMO_USER=false`

> **Local vs. Production PostgreSQL:** Local development connects without SSL to `127.0.0.1:5432`. In production, **Neon PostgreSQL** is configured via Render's `DATABASE_URL` and automatically uses verified TLS (`rejectUnauthorized: true`). Optional overrides in `backend/src/config/db.ts`: `DATABASE_SSL` and `DATABASE_SSL_REJECT_UNAUTHORIZED`.

Edit `frontend/.env`:
- `VITE_USE_STATIC_DATA=false` for full-stack API mode (or `true` for backend-free static demo mode)
- `VITE_API_BASE_URL=http://localhost:3001/api/v1`

You can generate a strong random `JWT_SECRET` locally in PowerShell with:

```powershell
-join ((48..57 + 65..90 + 97..122) | Get-Random -Count 48 | ForEach-Object { [char]$_ })
```

Reference templates: [backend/.env.example](backend/.env.example) and [frontend/.env.example](frontend/.env.example). *(The root [.env.example](.env.example) also lists optional future placeholders such as Supabase and AI provider keys that are not required to run DevPath.)*

### 3. Create the local PostgreSQL database & run migrations

Create an empty local PostgreSQL database matching the name in your `DATABASE_URL` (e.g., `unlost` or `devpath`) using `createdb` (from PostgreSQL's `bin` directory) or a GUI tool such as pgAdmin:

```powershell
createdb -U postgres unlost
```

Then build the backend (required because `db:migrate` and `db:seed` execute compiled files in `backend/dist/`) and run migrations:

```powershell
npm run build --workspace=backend
npm run db:migrate --workspace=backend
npm run db:seed --workspace=backend
```

Migrations are idempotent and tracked in `schema_migrations`. Seeding verifies tables and curriculum counts without inserting fake student accounts (`SEED_DEMO_USER=true` is opt-in only).

### 4. Start the backend and frontend

Open two PowerShell terminals at the repository root:

```powershell
# Terminal 1 — Backend API (http://localhost:3001)
npm run dev:backend
```

```powershell
# Terminal 2 — Frontend SPA (http://localhost:5173)
npm run dev:frontend
```

Verify the backend health endpoint:

```powershell
Invoke-RestMethod http://localhost:3001/health
```

Expected response shape: `status: "ok"`, `database: "connected"`, plus an ISO `timestamp`.

*(Vite also proxies `/api` requests to `http://localhost:3001` during local development.)*

### 5. Available checks & builds

```powershell
npm run type-check                    # TypeScript strict check (frontend + backend)
npm run lint                          # ESLint (frontend + backend, 0 warnings allowed)
npm run test --workspace=frontend     # Vitest unit & data-integrity tests (12 tests)
npm run build                         # Production builds (frontend + backend)
npm run test:api --workspace=backend  # API + PostgreSQL integration suite (32 tests; requires build first)
```

---

## 6. Deployment

DevPath is deployed as a split full-stack architecture:

| Component | Platform | URL / Configuration |
|---|---|---|
| **Frontend (SPA)** | Vercel | https://dev-path-git-main-bamlakchernets-projects.vercel.app/ (Root Directory: `frontend`; SPA rewrite configured in [frontend/vercel.json](frontend/vercel.json)) |
| **Backend (API)** | Render | https://devpath-api-bdpw.onrender.com (service `devpath-api`, blueprint in [render.yaml](render.yaml), health check `/health`) |
| **Database** | Neon PostgreSQL | Managed serverless PostgreSQL; TLS with strict certificate verification (`rejectUnauthorized: true`) is enabled automatically by [backend/src/config/db.ts](backend/src/config/db.ts). Use the direct (non-pooled) connection string when running migrations. |

### Production Environment Variable Names

Never commit real values or connection strings.

- **Render (Backend):** `NODE_ENV`, `PORT`, `DATABASE_URL`, `JWT_SECRET` (32+ chars), `JWT_EXPIRES_IN`, `ALLOWED_ORIGINS`, `AUTH_RATE_LIMIT_WINDOW_MS`, `AUTH_RATE_LIMIT_MAX`
- **Vercel (Frontend):** `VITE_USE_STATIC_DATA` (`false`), `VITE_API_BASE_URL` (production backend `/api/v1` URL)

### Deployment Guide

For full step-by-step provisioning, build commands, and verification checklists, see [docs/deployment.md](docs/deployment.md). Note that the live Vercel deployment uses `frontend` as its Root Directory, which is why [frontend/vercel.json](frontend/vercel.json) provides the SPA fallback rewrite (`/(.*)` → `/index.html`).

---

## 7. Known Limitations

- **Course & career content depth:** **6 of 26** courses have full detailed DevPath breakdowns; the remaining **20** show metadata, relationships, and notices pending verified syllabus content. **12 of 26** courses display a `"still being mapped"` notice instead of generic career fallbacks.
- **AI roadmap not yet implemented:** `POST /api/v1/ai/roadmap` is auth- and Zod-validated and returns `501 NOT_IMPLEMENTED` until a live AI provider is integrated.
- **Authentication scope:** Sessions use a single signed JWT (default `7d`). **Password reset**, **email verification**, and **refresh token rotation** are not implemented yet.
- **Hosting details:** The live frontend uses a Vercel `main`-branch URL rather than a custom domain (adding another domain requires updating `ALLOWED_ORIGINS` on Render), and Render's free tier may incur cold-start latency after inactivity.
- **Legacy internal identifiers:** Internal names from the project's previous name (`unlost` / `@unlost/*` workspaces, `unlost:auth:*` client keys, and the `unlost` example DB name) remain to avoid breaking existing setups.
- **Repo & dependency notes:** Screenshots and a `LICENSE` file have not been added yet, [docs/deployment.md](docs/deployment.md) still reflects the earlier root-level Vercel setup, and planned upgrades include `react-router-dom` v7 (currently v6 CSR SPA), Express 5 (transitive `qs` advisories in v4), and `sslmode=verify-full` ahead of `pg` v9.

---

## 8. Project Structure

```text
DevPath/
├── frontend/
│   ├── public/
│   │   ├── favicon.svg              # DevPath D-monogram favicon
│   │   └── site.webmanifest         # Web app metadata
│   ├── src/
│   │   ├── assets/                  # Static visual assets
│   │   ├── components/              # ui/, common/ (incl. ErrorBoundary), layout/
│   │   ├── context/                 # AuthContext (session & 401 expiry handling)
│   │   ├── data/                    # Canonical curriculum seed data + __tests__/
│   │   ├── features/                # Feature modules (courses, landing, roadmap)
│   │   ├── hooks/                   # Custom data & progress hooks
│   │   ├── layouts/                 # PublicLayout, AppLayout
│   │   ├── pages/                   # 15 route-level pages (incl. lazy RoadmapPage)
│   │   ├── services/                # API client & domain services
│   │   ├── types/                   # Shared TypeScript interfaces
│   │   └── utils/                   # cn, formatters, graphUtils, progressUtils (+ __tests__/)
│   ├── .env.example
│   ├── .eslintrc.cjs
│   ├── vercel.json                  # SPA rewrite for Vercel Root Directory = frontend
│   ├── vite.config.ts               # Path aliases & local /api proxy
│   └── vitest.config.ts
├── backend/
│   ├── scripts/
│   │   └── test-api.js              # API & PostgreSQL integration tests (32 tests)
│   ├── src/
│   │   ├── config/                  # env.ts, db.ts (TLS/pool helpers)
│   │   ├── controllers/             # Thin HTTP route controllers
│   │   ├── data/                    # Synced curriculum mirrors
│   │   ├── db/
│   │   │   ├── migrations/
│   │   │   │   └── 001_initial_schema.sql
│   │   │   ├── migrate.ts           # Idempotent migration runner
│   │   │   └── seed.ts              # Verification & optional demo seeding
│   │   ├── middleware/              # auth, error, rateLimit, validate
│   │   ├── models/                  # Parameterized PostgreSQL queries
│   │   ├── routes/                  # Express routers mounted under /api/v1
│   │   ├── services/                # Business logic layer
│   │   ├── types/                   # Backend TypeScript types
│   │   ├── utils/                   # Helpers (auth, progress, errors, logger)
│   │   └── index.ts                 # Express app & /health endpoint
│   ├── .env.example
│   └── .eslintrc.cjs
├── docs/
│   ├── api.md                       # API design reference
│   ├── architecture.md              # System architecture notes
│   ├── data-model.md                # Relational & graph data model
│   ├── deployment.md                # Production deployment guide
│   ├── product.md                   # Product vision & scope
│   └── roadmap.md                   # Development phase breakdown
├── .env.example                     # Root environment reference
├── AGENTS.md                        # Repository engineering conventions
├── package.json                     # npm workspace scripts
├── render.yaml                      # Render backend deployment blueprint
└── vercel.json                      # Root Vercel configuration
```

---

## 9. Contribution & Future Improvements

### Contributing

1. Read [AGENTS.md](AGENTS.md) and [docs/product.md](docs/product.md) before making changes.
2. Fork the repository and create a focused feature or fix branch.
3. Follow existing conventions: TypeScript strict mode, named exports for components/utilities (default exports for pages), API calls inside `frontend/src/services/`, parameterized SQL in `backend/src/models/`.
4. Do **not** commit `.env` files, credentials, or fabricated university syllabus details.
5. Run checks before opening a pull request:
   ```powershell
   npm run type-check
   npm run lint
   npm run test --workspace=frontend
   npm run build
   ```
   If your change touches backend routes, auth, or database logic, also run `npm run test:api --workspace=backend` (after `npm run build`) against a local or test PostgreSQL database.

### Potential Future Improvements

The following items are **planned or possible enhancements** (not currently implemented):
- Expand detailed learning content for the remaining 20 courses and verify career mappings for the 12 currently unmapped courses.
- Integrate an AI provider behind the abstraction layer for `POST /api/v1/ai/roadmap`.
- Add password reset, email verification, and refresh token rotation to authentication.
- Add direct external problem links to DSA practice examples.
- Capture and add application screenshots to the README and add browser E2E checks in CI.
- Attach a clean production domain on Vercel and keep `docs/deployment.md` aligned with the `frontend` Root Directory config.
- Plan deliberate upgrades for `react-router-dom` v7, Express 5, and `sslmode=verify-full` for `pg` v9.
