/**
 * PostgreSQL connection pool.
 *
 * Uses parameterized queries exclusively to protect against SQL injection.
 */

import { Pool, type PoolClient, type QueryResultRow } from 'pg';
import { config } from './env';

let pool: Pool | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(config.databaseUrl && config.databaseUrl.trim().length > 0);
}

export function getPool(): Pool {
  if (!pool) {
    if (!isDatabaseConfigured()) {
      throw new Error(
        'DATABASE_URL is not set. Configure PostgreSQL in backend/.env to run database-backed routes.',
      );
    }
    pool = new Pool({
      connectionString: config.databaseUrl,
      ssl:
        config.nodeEnv === 'production' && !config.databaseUrl?.includes('localhost') && !config.databaseUrl?.includes('127.0.0.1')
          ? { rejectUnauthorized: false }
          : false,
      max: 10,
      idleTimeoutMillis: 30_000,
      connectionTimeoutMillis: 5_000,
    });
  }
  return pool;
}

export async function query<T extends QueryResultRow = QueryResultRow>(
  text: string,
  params?: unknown[],
): Promise<T[]> {
  const client = getPool();
  const result = await client.query<T>(text, params);
  return result.rows;
}

export async function withClient<T>(fn: (client: PoolClient) => Promise<T>): Promise<T> {
  const client = await getPool().connect();
  try {
    return await fn(client);
  } finally {
    client.release();
  }
}

export async function testConnection(): Promise<boolean> {
  if (!isDatabaseConfigured()) return false;
  try {
    await query('SELECT 1 AS ok');
    return true;
  } catch {
    return false;
  }
}

export async function closePool(): Promise<void> {
  if (pool) {
    await pool.end();
    pool = null;
  }
}
