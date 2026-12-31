# AGENTS.md — DevPath Repository Guide

> Every AI agent working in this repository **must read this file first** before making any changes.

---

## 1. What is DevPath?

DevPath is a **Software Engineering learning and career navigation platform** that connects:

**University Courses → Concepts → Skills → Practical Applications → Career Paths → Industry Expectations → Projects → Interview Preparation → Progress**

It helps students answer:
- "What am I learning and why does it matter?"
- "Where will I use this knowledge?"
- "What should I learn next?"
- "How does this help my career?"
- "How do I practice this?"

### DevPath is NOT:
- A generic LMS or course marketplace
- A LeetCode clone
- A generic AI chatbot
- A job board
- A university management system

The unique value is the **relationship between academic learning and the real Software Engineering journey**.

---

## 2. Approved Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL (Supabase for auth/hosting optional) |
| AI (future) | Abstraction layer — provider TBD |
| Monorepo | npm workspaces or pnpm workspaces |

**Do not introduce technologies outside this list without documenting the reason in `docs/architecture.md` and getting approval.**

---

## 3. Repository Structure

```
unlost/
├── frontend/
│   └── src/
│       ├── components/       # Shared/reusable UI components
│       ├── pages/            # Route-level page components
│       ├── layouts/          # Page layout wrappers
│       ├── features/         # Feature-specific modules (courses, careers, dsa, etc.)
│       ├── hooks/            # Custom React hooks
│       ├── services/         # API call functions (all API calls go here)
│       ├── types/            # Shared TypeScript types/interfaces
│       ├── data/             # Static/seed data for MVP
│       ├── utils/            # Pure utility functions
│       └── assets/           # Images, icons, fonts
├── backend/
│   └── src/
│       ├── controllers/      # Route handler logic
│       ├── routes/           # Express route definitions
│       ├── services/         # Business logic layer
│       ├── models/           # Database models/queries
│       ├── middleware/        # Auth, validation, error handling
│       ├── config/           # Environment config
│       ├── utils/            # Utility functions
│       └── types/            # Shared TypeScript types
├── docs/
│   ├── product.md
│   ├── architecture.md
│   ├── data-model.md
│   ├── api.md
│   └── roadmap.md
├── AGENTS.md                 ← YOU ARE HERE
├── README.md
└── .env.example
```

---

## 4. Agent Roster & Responsibilities

| Agent | Role |
|---|---|
| **Kiro** | Architecture, specifications, planning, data modeling |
| **Codex** | Primary implementation engineer — builds features |
| **Claude** | Product content, UX copy, course data, educational content |
| Other tools | Supporting roles as needed |

---

## 5. Frontend Component & Design System Conventions

> These conventions were established during Phase 2. All agents building features must follow them.

### Component Locations
- **`frontend/src/components/ui/`** — Primitive UI components (Button, Badge, Card, Progress, Separator, Breadcrumb, Skeleton, Tabs). These wrap Radix UI primitives with DevPath Tailwind styles. Import from the barrel: `@/components/ui`.
- **`frontend/src/components/common/`** — Shared app-level components (PageContainer, LoadingSpinner, PageLoader, ErrorMessage, PageError, EmptyState). Import from barrel: `@/components/common`.
- **`frontend/src/components/layout/`** — Layout building blocks (Header, PublicHeader, Footer). Import from barrel: `@/components/layout`.
- **`frontend/src/features/`** — Feature-specific components (CourseCard, CareerCard, etc.). Build here in Phases 4–10.

### Component Conventions
- Always use `cn()` from `@/utils/cn` to merge Tailwind classes — never template strings.
- Use `class-variance-authority` (cva) for variant-driven components (Button, Badge pattern).
- All components use named exports, not default exports — except page components under `pages/`.
- Page-level components use `PageContainer` from `@/components/common` for consistent heading/breadcrumb/description layout.

### Styling Conventions
- Brand color: `brand-600` (#4f46e5 indigo). Use `bg-brand-600`, `text-brand-600`, `hover:bg-brand-700`.
- Semantic CSS variables defined in `index.css`: `--background`, `--foreground`, `--muted`, `--border`, `--ring`, etc.
- No dark mode in MVP — do not introduce `dark:` variants.
- Responsive breakpoints: `sm` (640px), `md` (768px), `lg` (1024px). All layouts are mobile-first.
- Max content width: `max-w-7xl` with `container mx-auto px-4 sm:px-6`.

### Accessibility Conventions
- All interactive elements must have focus-visible ring (`focus-visible:ring-2 focus-visible:ring-ring`).
- Icon-only buttons must have `aria-label`.
- Decorative icons use `aria-hidden="true"`.
- Status/loading elements use `role="status"` and `aria-live="polite"`.
- Skip-to-content link in `main.tsx` targets `#main-content` on both layouts.
- Page `<main>` always has `id="main-content"`.

---

## 6. Development Rules

### Architecture Rules
- Do not rewrite the architecture without documenting the reason and getting approval.
- Do not introduce unnecessary dependencies. Every dependency needs a reason.
- Do not duplicate components — check `components/` and `features/` before creating new ones.
- Keep TypeScript strict mode enabled at all times (`"strict": true` in tsconfig).
- Business logic belongs in `services/`, not in UI components or controllers.
- All API calls belong in `frontend/src/services/`. Never call APIs directly from components.
- Controllers should be thin — they call services and return responses.

### Code Quality Rules
- Use reusable, composable components.
- Prefer explicit types over `any`.
- Keep files focused — one clear responsibility per file.
- Use named exports for components and utilities.
- Use consistent naming: `PascalCase` for components, `camelCase` for functions/variables, `SCREAMING_SNAKE_CASE` for constants.

### Data Rules
- Never hard-code secrets or API keys in source files.
- Always use environment variables from `.env` (see `.env.example`).
- Never commit `.env` files.
- Do not hard-code the assumption that every university follows exactly one curriculum structure.
- Distinguish clearly between static seed data, mock data, and live data.
- Do not present mock/sample data as real-time facts.

### Safety Rules
- Do not delete existing functionality without checking all dependencies.
- Do not replace working features with mock implementations.
- Do not silently change product decisions — document deviations.
- Preserve existing product decisions from `docs/product.md`.
- Always check if a component, hook, or service already exists before creating a new one.

---

## 6. Key Product Decisions (Do Not Change Without Approval)

1. **Course relationships are a graph**, not a flat list. The `CourseRelationship` model with typed edges (`prerequisite`, `builds_on`, `leads_to`, `related_to`) is intentional.
2. **Progress has 5 states**: `not_started`, `started`, `in_progress`, `completed`, `needs_review` — not just a boolean.
3. **DSA + LeetCode is a core feature**, not an afterthought. It has its own data model and learning journey.
4. **AI is behind an abstraction layer**. Never bind the app directly to a single AI provider's SDK.
5. **Initial scope is Software Engineering only**. Do not attempt to support all tech careers in the MVP.
6. **The Hackathon Demo Story** (see `docs/product.md`) is the north star for MVP priorities.

---

## 7. MVP Must-Haves (Build These First)

1. Landing page
2. Course Explorer
3. Course Detail page (with full relationship context)
4. Interactive Curriculum Roadmap (visual)
5. Career Connections
6. Progress Tracking
7. DSA / LeetCode Guidance section
8. At least 5 deeply developed course examples:
   - Fundamentals of Programming
   - Object-Oriented Programming
   - Data Structures & Algorithms
   - Database
   - Operating Systems

---

## 8. Development Phases Summary

See `docs/roadmap.md` for the full phase breakdown.

| Phase | Focus |
|---|---|
| 1 | Architecture & repo foundation |
| 2 | Frontend shell (nav, layout, routing, design system) |
| 3 | Landing page |
| 4 | Course data & Course Explorer |
| 5 | Interactive curriculum roadmap |
| 6 | Course detail pages |
| 7 | Course relationships |
| 8 | Career Explorer |
| 9 | Progress tracking |
| 10 | DSA & LeetCode journey |
| 11 | Beginner onboarding |
| 12 | AI personalized roadmap |
| 13 | Testing |
| 14 | Deployment |
| 15 | Hackathon demo & presentation |

---

## 9. Before You Write Any Code

Checklist for every agent before modifying the repository:

- [ ] Have you read this `AGENTS.md` file?
- [ ] Have you read `docs/product.md` to understand the product vision?
- [ ] Have you read `docs/architecture.md` to understand how systems connect?
- [ ] Have you checked if the component/service/type you need already exists?
- [ ] Are you working within the approved tech stack?
- [ ] Will your changes break any existing functionality?
- [ ] Are you keeping secrets out of source code?
- [ ] Are you respecting the TypeScript strict mode requirement?

---

## 10. Questions?

If a requirement is ambiguous or technically problematic, **document the issue** in the relevant `docs/` file and propose a better solution. Do not silently change product decisions.
