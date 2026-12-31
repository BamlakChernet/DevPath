import dotenv from 'dotenv';
import path from 'path';

// Load backend/.env when present (falls back to root process env)
dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config();

function optionalEnv(key: string, defaultValue: string): string {
  const value = process.env[key];
  return value && value.length > 0 ? value : defaultValue;
}

const nodeEnv = optionalEnv('NODE_ENV', 'development');
const rawJwtSecret = process.env['JWT_SECRET'];

if (nodeEnv === 'production' && (!rawJwtSecret || rawJwtSecret.length < 32)) {
  throw new Error('JWT_SECRET must be set to a secure string of at least 32 characters in production.');
}

export const config = {
  port: parseInt(optionalEnv('PORT', '3001'), 10),
  nodeEnv,
  allowedOrigins: optionalEnv('ALLOWED_ORIGINS', 'http://localhost:5173,http://localhost:4173')
    .split(',')
    .map((origin) => origin.trim())
    .filter(Boolean),

  // Database
  databaseUrl: process.env['DATABASE_URL'],
  databaseSsl: process.env['DATABASE_SSL'],
  databaseSslRejectUnauthorized: process.env['DATABASE_SSL_REJECT_UNAUTHORIZED'],

  // Supabase — optional
  supabaseUrl: process.env['SUPABASE_URL'],
  supabaseServiceRoleKey: process.env['SUPABASE_SERVICE_ROLE_KEY'],

  // Auth
  jwtSecret: rawJwtSecret && rawJwtSecret.length > 0 ? rawJwtSecret : 'dev-only-jwt-secret-change-me-in-production',
  jwtExpiresIn: optionalEnv('JWT_EXPIRES_IN', '7d'),
  authRateLimitWindowMs: parseInt(optionalEnv('AUTH_RATE_LIMIT_WINDOW_MS', String(15 * 60 * 1000)), 10),
  authRateLimitMax: parseInt(optionalEnv('AUTH_RATE_LIMIT_MAX', '30'), 10),

  // AI
  aiProvider: optionalEnv('AI_PROVIDER', 'mock') as 'openai' | 'anthropic' | 'mock',
  openAiApiKey: process.env['OPENAI_API_KEY'],
  anthropicApiKey: process.env['ANTHROPIC_API_KEY'],
} as const;
