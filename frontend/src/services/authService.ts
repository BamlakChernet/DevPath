import type {
  AuthResponse,
  AuthUser,
  LoginPayload,
  RegisterPayload,
  UpdateProfilePayload,
} from '../types/auth.types';
import { apiClient, USE_STATIC_DATA } from './api';

export async function register(payload: RegisterPayload): Promise<AuthResponse> {
  if (USE_STATIC_DATA) {
    throw new Error('Authentication requires backend API mode (VITE_USE_STATIC_DATA=false).');
  }
  return apiClient.post<AuthResponse>('/auth/register', payload);
}

export async function login(payload: LoginPayload): Promise<AuthResponse> {
  if (USE_STATIC_DATA) {
    throw new Error('Authentication requires backend API mode (VITE_USE_STATIC_DATA=false).');
  }
  return apiClient.post<AuthResponse>('/auth/login', payload);
}

export async function fetchCurrentUser(): Promise<AuthUser> {
  if (USE_STATIC_DATA) {
    throw new Error('Authentication requires backend API mode (VITE_USE_STATIC_DATA=false).');
  }
  return apiClient.get<AuthUser>('/auth/me');
}

export async function updateProfile(payload: UpdateProfilePayload): Promise<AuthUser> {
  if (USE_STATIC_DATA) {
    throw new Error('Profile updates require backend API mode (VITE_USE_STATIC_DATA=false).');
  }
  return apiClient.patch<AuthUser>('/auth/me', payload);
}
