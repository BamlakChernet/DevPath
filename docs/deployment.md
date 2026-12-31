# DevPath — Deployment Guide

This guide covers deploying DevPath as a production full-stack application with:
- **Frontend:** Vercel (Vite React SPA)
- **Backend:** Render (Node.js + Express + TypeScript)
- **Database:** Managed PostgreSQL (Supabase, Neon, Render Postgres, or Railway)

> **Never commit `.env` files or paste passwords/JWT secrets into source control.**

---

## 1. Provision Managed PostgreSQL

1. Create a PostgreSQL 14+ database on your chosen provider (e.g., Neon, Supabase, Render Postgres).
2. Copy the connection string (`DATABASE_URL`), including SSL parameters if required by your provider.
3. Ensure automated backups/snapshots are enabled in your provider settings.

Do **not** use SQLite or ephemeral disk storage for production.

---

## 2. Deploy the Backend (Render)

You can use the included `render.yaml` blueprint or configure the service manually:

- **Root directory:** repository root
- **Build command:** `npm install && npm run build --workspace=backend`
- **Start command:** `npm run db:migrate --workspace=backend && npm start --workspace=backend`
- **Health check path:** `/health`

### Required Backend Environment Variables

| Variable | Example / Guidance |
|---|---|
| `NODE_ENV` | `production` |
| `PORT` | `3001` (or assigned by host) |
| `DATABASE_URL` | `postgresql://user:pass@host:5432/unlost?sslmode=require` |
| `JWT_SECRET` | Cryptographically random string, **at least 32 characters** |
| `JWT_EXPIRES_IN` | `7d` |
| `ALLOWED_ORIGINS` | Exact frontend URL, e.g. `https://devpath.vercel.app` (comma-separated for multiple) |
| `AUTH_RATE_LIMIT_WINDOW_MS` | `900000` (15 min) |
| `AUTH_RATE_LIMIT_MAX` | `30` |

### Migrations & Seeding
- Migrations are tracked in `schema_migrations` and run idempotently on startup (`npm run db:migrate --workspace=backend`).
- Optionally verify table counts with `npm run db:seed --workspace=backend` (leaves `SEED_DEMO_USER=false` so no fake student accounts or statistics are inserted).

After deploying, verify:
```bash
curl https://<your-api-domain>/health
# Expected: {"status":"ok","database":"connected","timestamp":"..."}
```

---

## 3. Deploy the Frontend (Vercel)

The repository includes `vercel.json` configured for the npm workspace monorepo:
- **Install command:** `npm install`
- **Build command:** `npm run build --workspace=frontend`
- **Output directory:** `frontend/dist`
- **SPA rewrite:** `/(.*)` → `/index.html`

### Required Frontend Environment Variables

**Full-stack mode (recommended):**
| Variable | Value |
|---|---|
| `VITE_USE_STATIC_DATA` | `false` |
| `VITE_API_BASE_URL` | `https://<your-api-domain>/api/v1` |

**Static demo mode (frontend-only, no backend required):**
| Variable | Value |
|---|---|
| `VITE_USE_STATIC_DATA` | `true` |

---

## 4. Post-Deployment Verification Checklist

- [ ] `GET /health` returns `{"status":"ok","database":"connected"}`
- [ ] Registering a new account works and redirects to `/dashboard`
- [ ] Refreshing deep links works (`/courses/data-structures-algorithms`, `/roadmap`, `/skills`, `/dsa/arrays`, `/careers/backend-engineer`)
- [ ] Updating course, skill, and DSA progress persists across sign-out and sign-in
- [ ] Two separate accounts cannot see each other's progress
- [ ] No browser console errors or failed CORS requests
- [ ] No `localhost` API URLs appear in production network requests
