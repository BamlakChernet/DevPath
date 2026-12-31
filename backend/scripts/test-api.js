/**
 * DevPath Backend Integration Test Suite
 *
 * Runs against an isolated ephemeral HTTP port (app.listen(0)) using Node's
 * built-in fetch + assert.
 *
 * - Always tests public curriculum APIs, validation, CORS, 404s, and 401 auth guards.
 * - When DATABASE_URL (or TEST_DATABASE_URL) is configured and reachable,
 *   runs full PostgreSQL-backed tests:
 *     migrations, registration, duplicate registration, login, invalid login,
 *     profile get/update, all 5 course progress states, reset course progress,
 *     DSA progress + problems solved + reset, dashboard stats & next steps,
 *     and cross-user data isolation between Student A and Student B.
 *   Cleans up all test users at the end (ON DELETE CASCADE removes progress rows).
 */

const assert = require('assert');
const crypto = require('crypto');

const testDbUrl = process.env.TEST_DATABASE_URL || process.env.DATABASE_URL;
if (testDbUrl) {
  process.env.DATABASE_URL = testDbUrl;
}

const app = require('../dist/index').default;
const { closePool, isDatabaseConfigured, testConnection, query } = require('../dist/config/db');
const { runMigrations } = require('../dist/db/migrate');

let baseUrl = '';
let passed = 0;
let skipped = 0;
const createdEmails = [];

async function test(name, fn) {
  try {
    await fn();
    passed += 1;
    console.log(`  PASS  ${name}`);
  } catch (err) {
    console.error(`  FAIL  ${name}`);
    console.error(`        ${err.message}`);
    process.exitCode = 1;
  }
}

async function req(method, path, { body, token } = {}) {
  const headers = { 'Content-Type': 'application/json' };
  if (token) headers['Authorization'] = `Bearer ${token}`;
  const res = await fetch(`${baseUrl}${path}`, {
    method,
    headers,
    body: body !== undefined ? JSON.stringify(body) : undefined,
  });
  let json = null;
  try {
    json = await res.json();
  } catch {
    json = null;
  }
  return { status: res.status, json };
}

async function run() {
  const server = await new Promise((resolve) => {
    const s = app.listen(0, '127.0.0.1', () => resolve(s));
  });
  const addr = server.address();
  baseUrl = `http://127.0.0.1:${addr.port}`;

  console.log(`\n[DEVPATH TEST] Running API tests against ${baseUrl}\n`);

  try {
    // ── Public & Security Tests ──────────────────────────────────────────────
    await test('GET /health returns ok', async () => {
      const { status, json } = await req('GET', '/health');
      assert.strictEqual(status, 200);
      assert.strictEqual(json.status, 'ok');
    });

    await test('GET /api/v1/courses returns 26 courses', async () => {
      const { status, json } = await req('GET', '/api/v1/courses');
      assert.strictEqual(status, 200);
      assert.strictEqual(json.success, true);
      assert.strictEqual(json.data.length, 26);
    });

    await test('GET /api/v1/courses?year=2 returns 6 courses', async () => {
      const { status, json } = await req('GET', '/api/v1/courses?year=2');
      assert.strictEqual(status, 200);
      assert.strictEqual(json.data.length, 6);
    });

    await test('GET /api/v1/courses?search=sql matches via concepts/keywords', async () => {
      const { status, json } = await req('GET', '/api/v1/courses?search=sql');
      assert.strictEqual(status, 200);
      assert.ok(json.data.some((c) => c.slug === 'database'));
    });

    await test('GET /api/v1/courses/graph returns 26 nodes and 48 edges', async () => {
      const { status, json } = await req('GET', '/api/v1/courses/graph');
      assert.strictEqual(status, 200);
      assert.strictEqual(json.data.nodes.length, 26);
      assert.strictEqual(json.data.edges.length, 48);
    });

    await test('GET /api/v1/courses/systems-analysis-modeling includes full DevPath content', async () => {
      const { status, json } = await req('GET', '/api/v1/courses/systems-analysis-modeling');
      assert.strictEqual(status, 200);
      assert.ok(json.data.whyItMatters);
      assert.ok(json.data.concepts.length > 0);
    });

    await test('GET /api/v1/courses/nonexistent returns 404', async () => {
      const { status, json } = await req('GET', '/api/v1/courses/nonexistent');
      assert.strictEqual(status, 404);
      assert.strictEqual(json.success, false);
    });

    await test('GET /api/v1/courses/data-structures-algorithms/relationships returns edges', async () => {
      const { status, json } = await req('GET', '/api/v1/courses/data-structures-algorithms/relationships');
      assert.strictEqual(status, 200);
      assert.ok(json.data.relationships.length >= 6);
    });

    await test('GET /api/v1/courses?year=abc returns 400 validation error', async () => {
      const { status, json } = await req('GET', '/api/v1/courses?year=abc');
      assert.strictEqual(status, 400);
      assert.strictEqual(json.error.code, 'VALIDATION_ERROR');
    });

    await test('GET /api/v1/careers returns 8 careers & backend-engineer includes courses + requiredSkills', async () => {
      const list = await req('GET', '/api/v1/careers');
      assert.strictEqual(list.status, 200);
      assert.strictEqual(list.json.data.length, 8);
      const detail = await req('GET', '/api/v1/careers/backend-engineer');
      assert.strictEqual(detail.status, 200);
      assert.ok(detail.json.data.recommendedCourses.length > 0);
      assert.ok(detail.json.data.requiredSkills.length > 0);
    });

    await test('GET /api/v1/skills & ?career= filter work', async () => {
      const all = await req('GET', '/api/v1/skills');
      assert.strictEqual(all.status, 200);
      assert.strictEqual(all.json.data.length, 20);
      const be = await req('GET', '/api/v1/skills?career=backend-engineer');
      assert.strictEqual(be.status, 200);
      assert.ok(be.json.data.some((s) => s.slug === 'sql'));
    });

    await test('GET /api/v1/roadmap?career=backend-engineer filters real courses', async () => {
      const { status, json } = await req('GET', '/api/v1/roadmap?career=backend-engineer');
      assert.strictEqual(status, 200);
      assert.ok(json.data.phases.length > 0);
      assert.strictEqual(json.data.totalEstimatedWeeks, 0);
    });

    await test('POST /api/v1/ai/roadmap rejects unauthenticated request (401)', async () => {
      const { status } = await req('POST', '/api/v1/ai/roadmap', { body: {} });
      assert.strictEqual(status, 401);
    });

    await test('GET /api/v1/dsa/topics returns 10 ordered topics & synced resources/courses', async () => {
      const { status, json } = await req('GET', '/api/v1/dsa/topics');
      assert.strictEqual(status, 200);
      assert.strictEqual(json.data.length, 10);
      assert.strictEqual(json.data[0].slug, 'arrays');
      const strings = await req('GET', '/api/v1/dsa/topics/strings');
      assert.strictEqual(strings.status, 200);
      assert.ok(strings.json.data.resources.length > 0);
      assert.ok(strings.json.data.relatedCourses.length > 0);
    });

    await test('Protected endpoints reject unauthenticated requests (401)', async () => {
      for (const path of ['/api/v1/auth/me', '/api/v1/progress', '/api/v1/progress/courses', '/api/v1/dashboard']) {
        const { status, json } = await req('GET', path);
        assert.strictEqual(status, 401, `Expected 401 for ${path}, got ${status}`);
        assert.strictEqual(json.success, false);
      }
    });

    await test('Protected endpoints reject invalid JWT token (401)', async () => {
      const { status } = await req('GET', '/api/v1/auth/me', { token: 'invalid.jwt.token' });
      assert.strictEqual(status, 401);
    });

    await test('POST /api/v1/auth/register rejects invalid payload (400)', async () => {
      const { status, json } = await req('POST', '/api/v1/auth/register', {
        body: { name: 'A', email: 'not-an-email', password: '123' },
      });
      assert.strictEqual(status, 400);
      assert.strictEqual(json.error.code, 'VALIDATION_ERROR');
    });

    await test('Unknown /api route returns 404', async () => {
      const { status } = await req('GET', '/api/v1/does-not-exist');
      assert.strictEqual(status, 404);
    });

    // ── Database-Backed Full Auth & Progress Tests ───────────────────────────
    const dbReady = isDatabaseConfigured() && (await testConnection());
    if (!dbReady) {
      skipped = 1;
      console.log(
        '\n  SKIP  Database-backed tests (DATABASE_URL not configured or unreachable).',
      );
      return;
    }

    await test('Migrations run idempotently against PostgreSQL', async () => {
      await runMigrations();
      const again = await runMigrations();
      assert.strictEqual(again.length, 0);
    });

    const suffix = crypto.randomBytes(4).toString('hex');
    const emailA = `student-a-${suffix}@unlost.test`;
    const emailB = `student-b-${suffix}@unlost.test`;
    const passwordA = 'StrongPass!123';
    const passwordB = 'OtherPass!456';
    createdEmails.push(emailA, emailB);

    let tokenA = '';
    let tokenB = '';

    await test('Register Student A returns 201 + JWT without password hash', async () => {
      const { status, json } = await req('POST', '/api/v1/auth/register', {
        body: { name: 'Student Alpha', email: emailA, password: passwordA, academicYear: 3 },
      });
      assert.strictEqual(status, 201);
      assert.strictEqual(json.data.user.email, emailA);
      assert.strictEqual(json.data.user.academicYear, 3);
      assert.strictEqual(json.data.user.password_hash, undefined);
      assert.strictEqual(json.data.user.passwordHash, undefined);
      assert.ok(json.data.token);
      tokenA = json.data.token;
    });

    await test('Duplicate registration returns 409 EMAIL_EXISTS', async () => {
      const { status, json } = await req('POST', '/api/v1/auth/register', {
        body: { name: 'Duplicate', email: emailA.toUpperCase(), password: passwordA },
      });
      assert.strictEqual(status, 409);
      assert.strictEqual(json.error.code, 'EMAIL_EXISTS');
    });

    await test('Login with invalid password returns 401', async () => {
      const { status, json } = await req('POST', '/api/v1/auth/login', {
        body: { email: emailA, password: 'WrongPassword!' },
      });
      assert.strictEqual(status, 401);
      assert.strictEqual(json.error.code, 'INVALID_CREDENTIALS');
    });

    await test('Login with valid credentials returns 200 + token', async () => {
      const { status, json } = await req('POST', '/api/v1/auth/login', {
        body: { email: emailA, password: passwordA },
      });
      assert.strictEqual(status, 200);
      assert.ok(json.data.token);
      assert.strictEqual(json.data.user.email, emailA);
      tokenA = json.data.token;
    });

    await test('GET /auth/me and PATCH /auth/me persist profile updates', async () => {
      const me = await req('GET', '/api/v1/auth/me', { token: tokenA });
      assert.strictEqual(me.status, 200);
      assert.strictEqual(me.json.data.name, 'Student Alpha');

      const upd = await req('PATCH', '/api/v1/auth/me', {
        token: tokenA,
        body: { name: 'Student Alpha Updated', academicYear: 4 },
      });
      assert.strictEqual(upd.status, 200);
      assert.strictEqual(upd.json.data.name, 'Student Alpha Updated');
      assert.strictEqual(upd.json.data.academicYear, 4);
    });

    await test('All 5 course progress states persist and compute expected percentages', async () => {
      const expected = [
        ['not_started', 0],
        ['started', 10],
        ['in_progress', 50],
        ['completed', 100],
        ['needs_review', 75],
      ];
      for (const [st, pct] of expected) {
        const res = await req('PATCH', '/api/v1/progress/courses/data-structures-algorithms', {
          token: tokenA,
          body: { status: st },
        });
        assert.strictEqual(res.status, 200);
        assert.strictEqual(res.json.data.status, st);
        assert.strictEqual(res.json.data.progressPercentage, pct);
      }
      // Also complete Fundamentals of Programming to verify prerequisite-based dashboard suggestion
      await req('PATCH', '/api/v1/progress/courses/fundamentals-of-programming', {
        token: tokenA,
        body: { status: 'completed' },
      });
    });

    await test('Invalid course slug returns 404', async () => {
      const res = await req('PATCH', '/api/v1/progress/courses/fake-course-slug', {
        token: tokenA,
        body: { status: 'started' },
      });
      assert.strictEqual(res.status, 404);
    });

    await test('POST /api/v1/ai/roadmap validates empty body (400) and returns 501 for valid payload', async () => {
      const bad = await req('POST', '/api/v1/ai/roadmap', { token: tokenA, body: {} });
      assert.strictEqual(bad.status, 400);
      const valid = await req('POST', '/api/v1/ai/roadmap', {
        token: tokenA,
        body: {
          currentLevel: 'beginner',
          completedCourses: [],
          currentSkills: [],
          careerGoal: 'backend-engineer',
          availableHoursPerWeek: 10,
        },
      });
      assert.strictEqual(valid.status, 501);
      assert.strictEqual(valid.json.error.code, 'NOT_IMPLEMENTED');
    });

    await test('Skill progress PATCH, dashboard stats, and DELETE reset work', async () => {
      const patch = await req('PATCH', '/api/v1/progress/skills/sql', {
        token: tokenA,
        body: { status: 'completed' },
      });
      assert.strictEqual(patch.status, 200);
      assert.strictEqual(patch.json.data.progressPercentage, 100);

      const dash = await req('GET', '/api/v1/dashboard', { token: tokenA });
      assert.strictEqual(dash.status, 200);
      assert.strictEqual(dash.json.data.summary.skills.acquired, 1);
      assert.strictEqual(dash.json.data.summary.skills.percentage, 5);
      // Verify unified formula: round((course% + skill% + dsa%) / 3)
      const s = dash.json.data.summary;
      assert.strictEqual(
        s.overall,
        Math.round((s.courses.percentage + s.skills.percentage + s.dsa.percentage) / 3),
      );

      const del = await req('DELETE', '/api/v1/progress/skills/sql', { token: tokenA });
      assert.strictEqual(del.status, 200);
      assert.strictEqual(del.json.data.reset, true);
    });

    await test('DSA progress and problems solved persist', async () => {
      const res = await req('PATCH', '/api/v1/progress/dsa/arrays', {
        token: tokenA,
        body: { status: 'in_progress', problemsSolved: 3 },
      });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.data.status, 'in_progress');
      assert.strictEqual(res.json.data.problemsSolved, 3);
      assert.strictEqual(res.json.data.problemsAttempted, 3);
    });

    await test('Dashboard returns real Student A stats', async () => {
      const res = await req('GET', '/api/v1/dashboard', { token: tokenA });
      assert.strictEqual(res.status, 200);
      assert.strictEqual(res.json.data.summary.courses.completed, 1);
      assert.strictEqual(res.json.data.needsReviewCount, 1);
      assert.strictEqual(res.json.data.totalProblemsSolved, 3);
      assert.strictEqual(res.json.data.nextDSATopic.slug, 'arrays');
    });

    await test('Student B is strictly isolated from Student A progress', async () => {
      const regB = await req('POST', '/api/v1/auth/register', {
        body: { name: 'Student Beta', email: emailB, password: passwordB, academicYear: 2 },
      });
      assert.strictEqual(regB.status, 201);
      tokenB = regB.json.data.token;

      const dashB = await req('GET', '/api/v1/dashboard', { token: tokenB });
      assert.strictEqual(dashB.status, 200);
      assert.strictEqual(dashB.json.data.summary.courses.completed, 0);
      assert.strictEqual(dashB.json.data.needsReviewCount, 0);
      assert.strictEqual(dashB.json.data.totalProblemsSolved, 0);
      assert.strictEqual(dashB.json.data.courseProgress.length, 0);
      assert.strictEqual(dashB.json.data.dsaProgress.length, 0);
    });

    await test('DELETE /progress/courses/:slug resets Student A course progress', async () => {
      const del = await req('DELETE', '/api/v1/progress/courses/data-structures-algorithms', {
        token: tokenA,
      });
      assert.strictEqual(del.status, 200);
      assert.strictEqual(del.json.data.reset, true);
      // Student B remains unaffected
      const dashA = await req('GET', '/api/v1/dashboard', { token: tokenA });
      assert.strictEqual(dashA.json.data.needsReviewCount, 0);
    });
  } finally {
    if (createdEmails.length > 0 && isDatabaseConfigured()) {
      try {
        await query('DELETE FROM users WHERE email = ANY($1::text[])', [createdEmails]);
      } catch {
        // ignore cleanup error if DB was unavailable
      }
    }
    await closePool();
    await new Promise((resolve) => server.close(resolve));
    console.log(`\n[DEVPATH TEST] Passed: ${passed}, Skipped DB suite: ${skipped}\n`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
