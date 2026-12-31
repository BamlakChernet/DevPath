/**
 * PostgreSQL connection pool.
 *
 * Not initialized until a DATABASE_URL is provided.
 * The MVP can run without a database by using the static data layer.
 */

import { Pool } from 'pg';
import { config } from './env';

let pool: Pool | null = null;

export function getPool(): Pool {
  if (!pool) {
    if (!config.databaseUrl) {
      throw new Error(
        'DATABASE_URL is not set. Configure it in .env or use static data mode (VITE_USE_STATIC_DATA=true).',
      );
    }
    pool = new Pool({
      connectionString: config.databaseUrl,
      ssl: config.nodeEnv === 'production' ? { rejectUnauthorized: false } : false,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 2_000,
    });
  }
  return pool;
}

export async function query<T extends object>(
  text: string,
  params?: unknown[],
): Promise<T[]> {
  const client = getPool();
  const result = await client.query<T>(text, params);
  return result.rows;
}
