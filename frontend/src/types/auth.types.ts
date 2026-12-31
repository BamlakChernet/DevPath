/**
 * Authentication and student profile types.
 */

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  academicYear: number | null;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: AuthUser;
  token: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  academicYear?: number | null;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface UpdateProfilePayload {
  name?: string;
  academicYear?: number | null;
}
