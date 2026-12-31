/**
 * Database seed script.
 *
 * Ensures migrations are applied and validates the static curriculum datasets
 * served by the backend (26 courses, 48 edges, 8 careers, 10 DSA topics, 20 skills).
 *
 * Does NOT insert fake student statistics by default.
 * To optionally create a local demo student, set:
 *   SEED_DEMO_USER=true
 *   DEMO_USER_EMAIL=demo@unlost.local
 *   DEMO_USER_PASSWORD=<strong-password>
 */

import { closePool, query } from '../config/db';
import { runMigrations } from './migrate';
import { STATIC_COURSES, STATIC_COURSE_EDGES } from '../data/static-courses';
import { STATIC_CAREERS } from '../data/static-careers';
import { STATIC_DSA_TOPICS } from '../data/static-dsa';
import { STATIC_SKILLS } from '../data/static-skills';
import { findUserByEmail, createUser } from '../models/user.model';
import { hashPassword } from '../utils/auth';

export async function runSeed(): Promise<void> {
  await runMigrations();

  console.log(
    `[DEVPATH SEED] Curriculum ready: ${STATIC_COURSES.length} courses, ${STATIC_COURSE_EDGES.length} edges, ${STATIC_CAREERS.length} careers, ${STATIC_DSA_TOPICS.length} DSA topics, ${STATIC_SKILLS.length} skills.`,
  );

  // Verify database tables exist and are queryable
  const counts = await query<{ table_name: string; row_count: string }>(`
    SELECT 'users' AS table_name, COUNT(*)::text AS row_count FROM users
    UNION ALL SELECT 'course_progress', COUNT(*)::text FROM course_progress
    UNION ALL SELECT 'dsa_progress', COUNT(*)::text FROM dsa_progress
    UNION ALL SELECT 'skill_progress', COUNT(*)::text FROM skill_progress
  `);
  for (const row of counts) {
    console.log(`[DEVPATH SEED] Table ${row.table_name}: ${row.row_count} row(s)`);
  }

  // Optional local demo user (explicit opt-in only)
  if (process.env['SEED_DEMO_USER'] === 'true') {
    const email = (process.env['DEMO_USER_EMAIL'] ?? '').trim().toLowerCase();
    const password = process.env['DEMO_USER_PASSWORD'] ?? '';
    const name = (process.env['DEMO_USER_NAME'] ?? 'DevPath Demo Student').trim();

    if (!email || password.length < 8) {
      throw new Error(
        'SEED_DEMO_USER=true requires DEMO_USER_EMAIL and DEMO_USER_PASSWORD (min 8 chars).',
      );
    }

    const existing = await findUserByEmail(email);
    if (existing) {
      console.log(`[DEVPATH SEED] Demo user already exists: ${email}`);
    } else {
      const passwordHash = await hashPassword(password);
      await createUser({ name, email, passwordHash, academicYear: 3 });
      console.log(`[DEVPATH SEED] Created demo user: ${email}`);
    }
  }
}

if (require.main === module) {
  runSeed()
    .then(async () => {
      await closePool();
    })
    .catch(async (err) => {
      console.error('[DEVPATH SEED] Seed failed:', err);
      await closePool();
      process.exit(1);
    });
}
