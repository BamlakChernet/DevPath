# UNLOST

**Find your way through Software Engineering.**

UNLOST helps Software Engineering university students connect what they study to real-world engineering:

```
University Courses → Concepts & Skills → Practical Applications → Career Paths → DSA & Interviews → Personal Progress
```

UNLOST is not an LMS, university portal, LeetCode clone, job board, or generic AI chatbot.

---

## Main Features

- **Landing Page (`/`)** — Clear overview of the UNLOST journey and core tracks.
- **Course Explorer (`/courses`)** — Browse, search (including concepts & skills), and filter 26 courses by academic year and category, with live progress badges.
- **Course Detail Pages (`/courses/:slug`)** — Full UNLOST breakdowns for 6 core courses (why it matters, concepts, skills, practical use, industry/interview relevance, relationships, career connections, practice ideas, DSA links, what's next) plus metadata, connections, and progress tracking for all 26 courses.
- **Interactive Curriculum Roadmap (`/roadmap`)** — ReactFlow graph of all 26 courses and 48 typed relationships (`prerequisite`, `builds_on`, `leads_to`, `related_to`) with aligned year columns, edge filters, deep links (`?course=<slug>`), inspector panel, and mobile-first **List View**.
- **Career Explorer & Detail (`/careers`, `/careers/:slug`)** — 8 SE career paths linked bidirectionally to required skills, courses, technologies, and interview topics.
- **Skills Explorer (`/skills`)** — Browse, search, and filter 20 core skills with linked courses, careers, and 5-state progress tracking.
- **DSA & LeetCode Journey (`/dsa`, `/dsa/:slug`)** — 10 ordered DSA topics with beginner LeetCode guidance, curated free resources, example problems, prerequisite/course links, and tracked **Attempted** & **Solved** counts.
- **Student Dashboard (`/dashboard`)** — Unified real progress across courses, skills, and DSA (`overall = average of courses%, skills%, dsa%`), year-by-year breakdown, tracked courses, and prerequisite-based next steps.
- **Authentication & Profile (`/login`, `/register`, `/profile`)** — Secure JWT authentication, `bcryptjs` password hashing, rate limiting, and per-user PostgreSQL isolation.
- **Quick-Start Onboarding (`/onboarding`)** — Account-free goal selector recommending immediate entry routes.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript (strict), Vite, Tailwind CSS, React Router, ReactFlow |
| Backend | Node.js, Express, TypeScript (strict), Zod, bcryptjs, jsonwebtoken, Helmet, express-rate-limit |
| Database | PostgreSQL (`pg` with parameterized queries, SQL migrations) |
| Testing | Vitest (frontend unit/data tests), Node API+DB integration suite (`backend/scripts/test-api.js`) |
| Monorepo | npm workspaces (`frontend`, `backend`) |

---

## Repository Structure

```
unlost/
├── frontend/             # React + Vite SPA
│   └── src/
│       ├── components/   # ui/, common/ (incl. ErrorBoundary), layout/
│       ├── context/      # AuthContext
│       ├── data/         # Canonical curriculum seed data + Vitest integrity tests
│       ├── features/     # courses/, landing/, roadmap/
│       ├── hooks/        # useCourses, useCourseDetail, useCareers, useDSA, useSkills, useProgress
│       ├── layouts/      # AppLayout, PublicLayout
│       ├── pages/        # Route-level pages
│       ├── services/     # API client + domain services
│       ├── types/        # Shared TypeScript interfaces
│       └── utils/        # cn, formatters, graphUtils, progressUtils (+ Vitest tests)
├── backend/              # Express + TypeScript REST API
│   ├── scripts/          # test-api.js (26+ API & PostgreSQL integration tests)
│   └── src/
│       ├── config/       # env, db pool
│       ├── controllers/  # Thin HTTP controllers
│       ├── data/         # Synced mirrors of frontend seed data
│       ├── db/           # SQL migrations, migrate.ts, seed.ts
│       ├── middleware/   # auth, error, rateLimit, validate
│       ├── models/       # Parameterized PostgreSQL query modules
│       ├── routes/       # Express routers (/api/v1/*)
│       ├── services/     # Business logic
│       └── utils/        # auth, progress, errors, logger
├── docs/                 # product, architecture, data-model, api, roadmap, deployment
├── vercel.json           # Frontend Vercel config + SPA fallback rewrites
└── render.yaml           # Backend Render blueprint
```

---

## Local Setup

### Prerequisites
- Node.js **18+**
- PostgreSQL **14+** (for full-stack API mode)

### 1. Install dependencies
```bash
npm install
```

### 2. Configure environment variables
Copy the example files (never commit `.env` files):
```bash
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
```
In `backend/.env`, set `DATABASE_URL` and a random `JWT_SECRET` (at least 32 characters).
In `frontend/.env`, use `VITE_USE_STATIC_DATA=false` to connect to the backend (or `true` for static localStorage demo mode).

### 3. Build, migrate, and verify the database
Create an empty PostgreSQL database named `unlost`, then run:
```bash
npm run build --workspace=backend
npm run db:migrate --workspace=backend
npm run db:seed --workspace=backend
```

### 4. Run frontend and backend
```bash
# Terminal 1 — Backend API (http://localhost:3001)
npm run dev:backend

# Terminal 2 — Frontend (http://localhost:5173)
npm run dev:frontend
```

Health check: `http://localhost:3001/health`

---

## Verification & Quality Commands

```bash
npm run type-check                    # TypeScript strict checks (frontend + backend)
npm run lint                          # ESLint checks (frontend + backend)
npm run test --workspace=frontend     # Vitest unit & data-integrity tests
npm run test:api --workspace=backend  # Backend API + PostgreSQL integration tests
npm run build                         # Production builds (frontend + backend)
```

---

## Deployment

See [docs/deployment.md](docs/deployment.md) for complete managed PostgreSQL, Render backend, and Vercel frontend deployment instructions.
