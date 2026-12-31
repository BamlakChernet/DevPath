// ─────────────────────────────────────────────
// API Response Types
// ─────────────────────────────────────────────

/**
 * Standard API response envelope.
 * All backend responses follow this shape.
 */
export interface ApiResponse<T> {
  success: true;
  data: T;
  meta?: PaginationMeta;
}

export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, unknown>;
  };
}

export type ApiResult<T> = ApiResponse<T> | ApiError;

export interface PaginationMeta {
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

/**
 * Query parameters for course list endpoint.
 */
export interface CoursesQueryParams {
  year?: number;
  category?: string;
  search?: string;
}

/**
 * Query parameters for skills endpoint.
 */
export interface SkillsQueryParams {
  category?: string;
  career?: string;
}
