import type { ProgressStatus } from '../types/shared.types';

/**
 * Matches frontend/src/utils/progressUtils.ts statusToPercentage conventions.
 */
export function statusToPercentage(status: ProgressStatus): number {
  const map: Record<ProgressStatus, number> = {
    not_started: 0,
    started: 10,
    in_progress: 50,
    completed: 100,
    needs_review: 75,
  };
  return map[status];
}
