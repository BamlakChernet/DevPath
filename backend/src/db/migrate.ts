/**
 * Database migration runner.
 *
 * Applies SQL files from src/db/migrations in lexical order, tracking
 * applied filenames in schema_migrations so migrations are idempotent.
 */

import fs from 'fs';
import path from 'path';
import { closePool, withClient } from '../config/db';

function resolveMigrationsDir(): string {
  const local = path.resolve(__dirname, 'migrations');
  if (fs.existsSync(local)) return local;
  const fromSrc = path.resolve(__dirname, '../../src/db/migrations');
  if (fs.existsSync(fromSrc)) return fromSrc;
  throw new Error('Could not locate database migrations directory.');
}

export async function runMigrations(): Promise<string[]> {
  const migrationsDir = resolveMigrationsDir();
  const files = fs
    .readdirSync(migrationsDir)
    .filter((f) => f.endsWith('.sql'))
    .sort();

  const appliedNow: string[] = [];

  await withClient(async (client) => {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename   VARCHAR(255) PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      );
    `);

    const existing = await client.query<{ filename: string }>(
      'SELECT filename FROM schema_migrations',
    );
    const appliedSet = new Set(existing.rows.map((r) => r.filename));

    for (const file of files) {
      if (appliedSet.has(file)) continue;

      const sql = fs.readFileSync(path.join(migrationsDir, file), 'utf8');
      await client.query('BEGIN');
      try {
        await client.query(sql);
        await client.query('INSERT INTO schema_migrations (filename) VALUES ($1)', [file]);
        await client.query('COMMIT');
        appliedNow.push(file);
        console.log(`[DEVPATH DB] Applied migration: ${file}`);
      } catch (err) {
        await client.query('ROLLBACK');
        throw err;
      }
    }
  });

  if (appliedNow.length === 0) {
    console.log('[DEVPATH DB] All migrations are already up to date.');
  }

  return appliedNow;
}

if (require.main === module) {
  runMigrations()
    .then(async () => {
      await closePool();
    })
    .catch(async (err) => {
      console.error('[DEVPATH DB] Migration failed:', err);
      await closePool();
      process.exit(1);
    });
}
