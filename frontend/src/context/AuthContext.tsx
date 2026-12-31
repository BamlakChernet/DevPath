import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  AUTH_EXPIRED_EVENT,
  getStoredAuthToken,
  setStoredAuthToken,
  USE_STATIC_DATA,
} from '../services/api';
import * as AuthService from '../services/authService';
import type {
  AuthUser,
  LoginPayload,
  RegisterPayload,
  UpdateProfilePayload,
} from '../types/auth.types';

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  isStaticMode: boolean;
  loading: boolean;
  sessionExpired: boolean;
  login: (payload: LoginPayload) => Promise<AuthUser>;
  register: (payload: RegisterPayload) => Promise<AuthUser>;
  updateProfile: (payload: UpdateProfilePayload) => Promise<AuthUser>;
  logout: () => void;
  clearSessionExpired: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [token, setToken] = useState<string | null>(() =>
    USE_STATIC_DATA ? null : getStoredAuthToken(),
  );
  const [loading, setLoading] = useState<boolean>(() => !USE_STATIC_DATA && Boolean(getStoredAuthToken()));
  const [sessionExpired, setSessionExpired] = useState(false);

  // Hydrate authenticated user on initial load when a token exists
  useEffect(() => {
    if (USE_STATIC_DATA) {
      setLoading(false);
      return;
    }

    const storedToken = getStoredAuthToken();
    if (!storedToken) {
      setLoading(false);
      return;
    }

    let cancelled = false;
    setLoading(true);
    AuthService.fetchCurrentUser()
      .then((profile) => {
        if (!cancelled) {
          setUser(profile);
          setToken(storedToken);
          setSessionExpired(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setStoredAuthToken(null);
          setToken(null);
          setUser(null);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Listen for 401 token-expiration events from apiClient
  useEffect(() => {
    const handleExpired = () => {
      setToken(null);
      setUser(null);
      setSessionExpired(true);
    };
    window.addEventListener(AUTH_EXPIRED_EVENT, handleExpired);
    return () => window.removeEventListener(AUTH_EXPIRED_EVENT, handleExpired);
  }, []);

  const login = useCallback(async (payload: LoginPayload): Promise<AuthUser> => {
    const res = await AuthService.login(payload);
    setStoredAuthToken(res.token);
    setToken(res.token);
    setUser(res.user);
    setSessionExpired(false);
    return res.user;
  }, []);

  const register = useCallback(async (payload: RegisterPayload): Promise<AuthUser> => {
    const res = await AuthService.register(payload);
    setStoredAuthToken(res.token);
    setToken(res.token);
    setUser(res.user);
    setSessionExpired(false);
    return res.user;
  }, []);

  const updateProfile = useCallback(async (payload: UpdateProfilePayload): Promise<AuthUser> => {
    const updated = await AuthService.updateProfile(payload);
    setUser(updated);
    return updated;
  }, []);

  const logout = useCallback(() => {
    setStoredAuthToken(null);
    setToken(null);
    setUser(null);
    setSessionExpired(false);
  }, []);

  const clearSessionExpired = useCallback(() => {
    setSessionExpired(false);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      token,
      isAuthenticated: Boolean(user && token),
      isStaticMode: USE_STATIC_DATA,
      loading,
      sessionExpired,
      login,
      register,
      updateProfile,
      logout,
      clearSessionExpired,
    }),
    [user, token, loading, sessionExpired, login, register, updateProfile, logout, clearSessionExpired],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside an AuthProvider.');
  }
  return ctx;
}
