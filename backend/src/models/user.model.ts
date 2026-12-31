import { query } from '../config/db';
import type { UserProfile } from '../types/shared.types';

export interface UserRow {
  id: string;
  name: string;
  email: string;
  password_hash: string;
  academic_year: number | null;
  created_at: Date;
  updated_at: Date;
}

export function mapUserProfile(row: Omit<UserRow, 'password_hash'>): UserProfile {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    academicYear: row.academic_year,
    createdAt: row.created_at.toISOString(),
    updatedAt: row.updated_at.toISOString(),
  };
}

export async function findUserByEmail(email: string): Promise<UserRow | null> {
  const rows = await query<UserRow>(
    `SELECT id, name, email, password_hash, academic_year, created_at, updated_at
     FROM users
     WHERE email = $1
     LIMIT 1`,
    [email],
  );
  return rows[0] ?? null;
}

export async function findUserById(id: string): Promise<UserProfile | null> {
  const rows = await query<Omit<UserRow, 'password_hash'>>(
    `SELECT id, name, email, academic_year, created_at, updated_at
     FROM users
     WHERE id = $1
     LIMIT 1`,
    [id],
  );
  return rows[0] ? mapUserProfile(rows[0]) : null;
}

export async function createUser(input: {
  name: string;
  email: string;
  passwordHash: string;
  academicYear: number | null;
}): Promise<UserProfile> {
  const rows = await query<Omit<UserRow, 'password_hash'>>(
    `INSERT INTO users (name, email, password_hash, academic_year)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, academic_year, created_at, updated_at`,
    [input.name, input.email, input.passwordHash, input.academicYear],
  );
  return mapUserProfile(rows[0]);
}

export async function updateUserProfile(
  id: string,
  updates: { name?: string; academicYear?: number | null },
): Promise<UserProfile | null> {
  const setClauses: string[] = [];
  const params: unknown[] = [];

  if (updates.name !== undefined) {
    params.push(updates.name);
    setClauses.push(`name = $${params.length}`);
  }
  if (updates.academicYear !== undefined) {
    params.push(updates.academicYear);
    setClauses.push(`academic_year = $${params.length}`);
  }

  if (setClauses.length === 0) {
    return findUserById(id);
  }

  params.push(id);
  const rows = await query<Omit<UserRow, 'password_hash'>>(
    `UPDATE users
     SET ${setClauses.join(', ')}
     WHERE id = $${params.length}
     RETURNING id, name, email, academic_year, created_at, updated_at`,
    params,
  );
  return rows[0] ? mapUserProfile(rows[0]) : null;
}
