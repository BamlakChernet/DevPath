import { AppError, NotFoundError } from '../middleware/error.middleware';
import {
  createUser,
  findUserByEmail,
  findUserById,
  updateUserProfile as updateUserProfileModel,
} from '../models/user.model';
import { hashPassword, signAuthToken, verifyPassword } from '../utils/auth';
import type { AuthResponse, UserProfile } from '../types/shared.types';

export interface RegisterInput {
  name: string;
  email: string;
  password: string;
  academicYear?: number | null;
}

export interface LoginInput {
  email: string;
  password: string;
}

export interface UpdateProfileInput {
  name?: string;
  academicYear?: number | null;
}

export async function registerStudent(input: RegisterInput): Promise<AuthResponse> {
  const email = input.email.trim().toLowerCase();
  const existing = await findUserByEmail(email);
  if (existing) {
    throw new AppError('EMAIL_EXISTS', 'An account with this email already exists.', 409);
  }

  const passwordHash = await hashPassword(input.password);
  const user = await createUser({
    name: input.name.trim(),
    email,
    passwordHash,
    academicYear: input.academicYear ?? null,
  });

  const token = signAuthToken({ sub: user.id, email: user.email });
  return { user, token };
}

export async function loginStudent(input: LoginInput): Promise<AuthResponse> {
  const email = input.email.trim().toLowerCase();
  const userRow = await findUserByEmail(email);

  if (!userRow) {
    throw new AppError('INVALID_CREDENTIALS', 'Invalid email or password.', 401);
  }

  const valid = await verifyPassword(input.password, userRow.password_hash);
  if (!valid) {
    throw new AppError('INVALID_CREDENTIALS', 'Invalid email or password.', 401);
  }

  const user: UserProfile = {
    id: userRow.id,
    name: userRow.name,
    email: userRow.email,
    academicYear: userRow.academic_year,
    createdAt: userRow.created_at.toISOString(),
    updatedAt: userRow.updated_at.toISOString(),
  };

  const token = signAuthToken({ sub: user.id, email: user.email });
  return { user, token };
}

export async function getCurrentStudent(userId: string): Promise<UserProfile> {
  const user = await findUserById(userId);
  if (!user) {
    throw new NotFoundError('User account not found.');
  }
  return user;
}

export async function updateCurrentStudent(
  userId: string,
  input: UpdateProfileInput,
): Promise<UserProfile> {
  const updated = await updateUserProfileModel(userId, input);
  if (!updated) {
    throw new NotFoundError('User account not found.');
  }
  return updated;
}
