import dotenv from 'dotenv';

dotenv.config();

function requireEnv(key: string): string {
  const value = process.env[key];
  if (!value) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

function optionalEnv(key: string, defaultValue: string): string {
  return process.env[key] ?? defaultValue;
}

export const config = {
  port: parseInt(optionalEnv('PORT', '3001'), 10),
  nodeEnv: optionalEnv('NODE_ENV', 'development'),
  allowedOrigins: optionalEnv('ALLOWED_ORIGINS', 'http://localhost:5173').split(','),

  // Database — optional until DB is set up
  databaseUrl: process.env['DATABASE_URL'],

  // Supabase — optional
  supabaseUrl: process.env['SUPABASE_URL'],
  supabaseServiceRoleKey: process.env['SUPABASE_SERVICE_ROLE_KEY'],

  // Auth
  jwtSecret: optionalEnv('JWT_SECRET', 'dev-secret-change-in-production'),
  jwtExpiresIn: optionalEnv('JWT_EXPIRES_IN', '7d'),

  // AI
  aiProvider: optionalEnv('AI_PROVIDER', 'mock') as 'openai' | 'anthropic' | 'mock',
  openAiApiKey: process.env['OPENAI_API_KEY'],
  anthropicApiKey: process.env['ANTHROPIC_API_KEY'],
} as const;
