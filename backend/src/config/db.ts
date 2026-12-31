/**
 * PostgreSQL connection pool.
 *
 * Uses parameterized queries exclusively to protect against SQL injection.
 * Automatically enables verified TLS (rejectUnauthorized: true) for Neon
 * and non-local production PostgreSQL connections while keeping local dev
 * connections non-SSL by default.
 */

import { Pool, type PoolClient, type QueryResultRow } from 'pg';
import { config } from './env';

type SslConfig = false | { rejectUnauthorized: boolean };

const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '::1', '[::1]']);
const SSL_MODES_REQUIRING_TLS = new Set(['require', 'prefer', 'verify-ca', 'verify-full']);

let pool: Pool | null = null;

export function isDatabaseConfigured(): boolean {
  return Boolean(config.databaseUrl && config.databaseUrl.trim().length > 0);
}

/**
 * Determine pg SSL settings safely from the connection string and environment.
 * Strict certificate verification (rejectUnauthorized: true) is enabled by default.
 */
export function resolveSslConfig(
  connectionString: string,
  nodeEnv: string,
  sslOverride?: string,
  rejectUnauthorizedOverride?: string,
): SslConfig {
  const normalizedOverride = sslOverride?.trim().toLowerCase();
  if (normalizedOverride === 'false' || normalizedOverride === '0') {
    return false;
  }

  const rejectUnauthorized =
    rejectUnauthorizedOverride?.trim().toLowerCase() !== 'false';

  let hostname = '';
  let sslMode = '';
  try {
    const parsed = new URL(connectionString);
    hostname = parsed.hostname.toLowerCase();
    sslMode = (parsed.searchParams.get('sslmode') ?? '').trim().toLowerCase();
  } catch {
    // Fallback for non-standard connection strings: respect production/override only
    if (normalizedOverride === 'true' || normalizedOverride === '1' || nodeEnv === 'production') {
      return { rejectUnauthorized };
    }
    return false;
  }

  if (sslMode === 'disable') {
    return false;
  }

  if (normalizedOverride === 'true' || normalizedOverride === '1') {
    return { rejectUnauthorized };
  }

  const isLocal = LOCAL_HOSTS.has(hostname);
  if (isLocal) {
    return false;
  }

  const isNeonHost = hostname.endsWith('.neon.tech') || hostname === 'neon.tech';
  if (isNeonHost || SSL_MODES_REQUIRING_TLS.has(sslMode) || nodeEnv === 'production') {
    return { rejectUnauthorized };
  }

  return false;
}

export function getPool(): Pool {
  if (!pool) {
    if (!isDatabaseConfigured()) {
      throw new Error(
        'DATABASE_URL is not set. Configure PostgreSQL in backend/.env to run database-backed routes.',
      );
    }
    const connectionString = config.databaseUrl!;
    pool = new Pool({
      connectionString,
      ssl: resolveSslConfig(
        connectionString,
        config.nodeEnv,
        config.databaseSsl,
        config.databaseSslRejectUnauthorized,
      ),
      max: 10,
      idleTimeoutMillis: 30_000,
      // Allow enough time for serverless PostgreSQL (e.g. Neon) cold starts
      connectionTimeoutMillis: 15_000,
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
