# UNLOST

**Find your way through Software Engineering.**

UNLOST is a learning and career navigation platform that connects university courses to real-world software engineering skills, career paths, and interview preparation — so students finally understand not just *what* they're learning, but *why* and *where it leads*.

---

## Live Demo

> Coming soon — see Phase 14 of `docs/roadmap.md`

---

## The Problem

Students study university courses mainly to pass exams, without understanding:
- Why the course matters
- Where the knowledge is used
- What courses build on it
- What skills it develops
- Which careers use those skills
- When and how to start interview prep (LeetCode)

## The Solution

UNLOST connects:

**University Courses → Concepts → Skills → Practical Applications → Career Paths → Industry Expectations → Projects → Interview Preparation → Progress**

---

## Quick Start

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm
- PostgreSQL (or a Supabase account)

### Setup

```bash
# Clone the repository
git clone <repo-url>
cd unlost

# Install dependencies
pnpm install

# Set up environment variables
cp .env.example .env
# Edit .env with your values

# Start the frontend
pnpm --filter frontend dev

# Start the backend
pnpm --filter backend dev
```

Frontend runs at: `http://localhost:5173`
Backend runs at: `http://localhost:3001`

---

## Project Structure

```
unlost/
├── frontend/          # React + Vite + TypeScript frontend
├── backend/           # Node.js + Express + TypeScript API
├── docs/              # Architecture and product documentation
├── AGENTS.md          # Guide for AI agents working in this repo
└── README.md
```

See `docs/architecture.md` for the full structure.

---

## Documentation

| Document | Description |
|---|---|
| [`AGENTS.md`](./AGENTS.md) | Rules and guide for all AI agents working in this repo |
| [`docs/product.md`](./docs/product.md) | Product vision, features, and philosophy |
| [`docs/architecture.md`](./docs/architecture.md) | Technical architecture decisions |
| [`docs/data-model.md`](./docs/data-model.md) | Database schema and TypeScript types |
| [`docs/api.md`](./docs/api.md) | REST API design and endpoint reference |
| [`docs/roadmap.md`](./docs/roadmap.md) | Development phases and task breakdown |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18, TypeScript, Vite, Tailwind CSS, shadcn/ui |
| Backend | Node.js, Express, TypeScript |
| Database | PostgreSQL (Supabase) |
| AI (future) | Abstraction layer — provider TBD |

---

## Hackathon Demo Story

> This is the demo we're building toward.

A student says: *"I don't understand why I'm learning DSA."*

1. They open UNLOST
2. They find **Data Structures & Algorithms**
3. UNLOST shows: prerequisites, why it matters, career connections, interview relevance
4. UNLOST introduces the LeetCode journey
5. The student starts tracking their progress
6. UNLOST recommends the next step

---

## Contributing

Read `AGENTS.md` before making any changes. Every agent (human or AI) must follow the rules in that file.

---

## License

MIT
