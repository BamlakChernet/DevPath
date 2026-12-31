-- DevPath initial relational schema
-- Requires PostgreSQL 13+ (gen_random_uuid() built-in, pgcrypto enabled as fallback)

CREATE EXTENSION IF NOT EXISTS pgcrypto;

-- ── Users ────────────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS users (
  id             UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name           VARCHAR(120) NOT NULL CHECK (char_length(trim(name)) >= 2),
  email          VARCHAR(255) NOT NULL UNIQUE,
  password_hash  VARCHAR(255) NOT NULL,
  academic_year  SMALLINT CHECK (academic_year IS NULL OR (academic_year >= 1 AND academic_year <= 6)),
  created_at     TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at     TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_email ON users (email);

-- ── Updated-at trigger helper ────────────────────────────────────────────────
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_users_updated_at ON users;
CREATE TRIGGER trg_users_updated_at
  BEFORE UPDATE ON users
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- ── Course progress ──────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS course_progress (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id              UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  course_slug          VARCHAR(120) NOT NULL,
  status               VARCHAR(20) NOT NULL DEFAULT 'not_started'
                         CHECK (status IN ('not_started', 'started', 'in_progress', 'completed', 'needs_review')),
  progress_percentage  SMALLINT NOT NULL DEFAULT 0
                         CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  notes                TEXT,
  started_at           TIMESTAMPTZ,
  completed_at         TIMESTAMPTZ,
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_course_progress_user_slug UNIQUE (user_id, course_slug)
);

CREATE INDEX IF NOT EXISTS idx_course_progress_user_id ON course_progress (user_id);
CREATE INDEX IF NOT EXISTS idx_course_progress_status ON course_progress (user_id, status);

DROP TRIGGER IF EXISTS trg_course_progress_updated_at ON course_progress;
CREATE TRIGGER trg_course_progress_updated_at
  BEFORE UPDATE ON course_progress
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- ── DSA progress ─────────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS dsa_progress (
  id                  UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id             UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  dsa_topic_slug      VARCHAR(120) NOT NULL,
  status              VARCHAR(20) NOT NULL DEFAULT 'not_started'
                        CHECK (status IN ('not_started', 'started', 'in_progress', 'completed', 'needs_review')),
  problems_attempted  INTEGER NOT NULL DEFAULT 0 CHECK (problems_attempted >= 0),
  problems_solved     INTEGER NOT NULL DEFAULT 0 CHECK (problems_solved >= 0),
  needs_review        BOOLEAN NOT NULL DEFAULT FALSE,
  last_practiced_at   TIMESTAMPTZ,
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_dsa_progress_user_slug UNIQUE (user_id, dsa_topic_slug)
);

CREATE INDEX IF NOT EXISTS idx_dsa_progress_user_id ON dsa_progress (user_id);

DROP TRIGGER IF EXISTS trg_dsa_progress_updated_at ON dsa_progress;
CREATE TRIGGER trg_dsa_progress_updated_at
  BEFORE UPDATE ON dsa_progress
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();

-- ── Skill progress ───────────────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS skill_progress (
  id                   UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id              UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  skill_slug           VARCHAR(120) NOT NULL,
  status               VARCHAR(20) NOT NULL DEFAULT 'not_started'
                         CHECK (status IN ('not_started', 'started', 'in_progress', 'completed', 'needs_review')),
  progress_percentage  SMALLINT NOT NULL DEFAULT 0
                         CHECK (progress_percentage >= 0 AND progress_percentage <= 100),
  updated_at           TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT uq_skill_progress_user_slug UNIQUE (user_id, skill_slug)
);

CREATE INDEX IF NOT EXISTS idx_skill_progress_user_id ON skill_progress (user_id);

DROP TRIGGER IF EXISTS trg_skill_progress_updated_at ON skill_progress;
CREATE TRIGGER trg_skill_progress_updated_at
  BEFORE UPDATE ON skill_progress
  FOR EACH ROW
  EXECUTE FUNCTION set_updated_at();
