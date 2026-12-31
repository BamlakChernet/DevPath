/**
 * Base API client.
 *
 * All API calls go through services/. Attaches the Bearer JWT token when
 * present and notifies AuthContext on 401 unauthorized/expired responses.
 *
 * When VITE_USE_STATIC_DATA=true, services return static seed data and
 * localStorage progress without requiring a running backend.
 */

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3001/api/v1';

export const USE_STATIC_DATA = import.meta.env.VITE_USE_STATIC_DATA === 'true';

export const AUTH_TOKEN_KEY = 'unlost:auth:token';
export const AUTH_EXPIRED_EVENT = 'unlost:auth:expired';

export function getStoredAuthToken(): string | null {
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

export function setStoredAuthToken(token: string | null): void {
  try {
    if (token) localStorage.setItem(AUTH_TOKEN_KEY, token);
    else localStorage.removeItem(AUTH_TOKEN_KEY);
  } catch {
    // ignore storage errors
  }
}

export class ApiError extends Error {
  constructor(
    public code: string,
    message: string,
    public status: number,
    public details?: Record<string, unknown>,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

async function request<T>(
  path: string,
  options: RequestInit = {},
): Promise<T> {
  const url = `${API_BASE_URL}${path}`;
  const token = getStoredAuthToken();

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...(options.headers as Record<string, string> | undefined),
  };

  let response: Response;
  try {
    response = await fetch(url, {
      ...options,
      headers,
    });
  } catch {
    throw new ApiError(
      'NETWORK_ERROR',
      'Unable to reach the DevPath server. Check that the backend is running.',
      0,
    );
  }

  let json: {
    success?: boolean;
    data?: T;
    error?: { code?: string; message?: string; details?: Record<string, unknown> };
  } | null = null;

  try {
    json = await response.json();
  } catch {
    json = null;
  }

  if (response.status === 401 && token && !path.startsWith('/auth/login') && !path.startsWith('/auth/register')) {
    setStoredAuthToken(null);
    window.dispatchEvent(new CustomEvent(AUTH_EXPIRED_EVENT));
  }

  if (!response.ok || !json?.success) {
    throw new ApiError(
      json?.error?.code ?? 'UNKNOWN_ERROR',
      json?.error?.message ?? 'An unexpected error occurred.',
      response.status,
      json?.error?.details,
    );
  }

  return json.data as T;
}

export const apiClient = {
  get: <T>(path: string) => request<T>(path),
  post: <T>(path: string, body: unknown) =>
    request<T>(path, { method: 'POST', body: JSON.stringify(body) }),
  patch: <T>(path: string, body: unknown) =>
    request<T>(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: <T>(path: string) => request<T>(path, { method: 'DELETE' }),
};
