import type { ProgressStatus } from '../types/progress.types';

/**
 * Cycle through progress states in order.
 * Used by "Mark Progress" buttons throughout the app.
 *
 * not_started → started → in_progress → completed → needs_review → in_progress
 */
export function nextProgressStatus(current: ProgressStatus): ProgressStatus {
  const nextMap: Record<ProgressStatus, ProgressStatus> = {
    not_started: 'started',
    started: 'in_progress',
    in_progress: 'completed',
    completed: 'needs_review',
    needs_review: 'in_progress',
  };
  return nextMap[current] ?? 'started';
}

/**
 * Human-readable label for each progress state.
 */
export const PROGRESS_LABELS: Record<ProgressStatus, string> = {
  not_started: 'Not Started',
  started: 'Started',
  in_progress: 'In Progress',
  completed: 'Completed',
  needs_review: 'Needs Review',
};

/**
 * Tailwind CSS classes for progress state badges.
 */
export const PROGRESS_COLORS: Record<ProgressStatus, string> = {
  not_started: 'bg-slate-100 text-slate-600',
  started: 'bg-yellow-100 text-yellow-700',
  in_progress: 'bg-blue-100 text-blue-700',
  completed: 'bg-green-100 text-green-700',
  needs_review: 'bg-pink-100 text-pink-700',
};

/**
 * Returns a percentage (0–100) from a progress status when no explicit
 * percentage is stored. Used as a fallback for display purposes.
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

/**
 * Calculate overall percentage from a weighted set of sub-percentages.
 */
export function calculateOverallProgress(
  parts: Array<{ percentage: number; weight: number }>,
): number {
  const totalWeight = parts.reduce((sum, p) => sum + p.weight, 0);
  if (totalWeight === 0) return 0;
  const weighted = parts.reduce((sum, p) => sum + p.percentage * p.weight, 0);
  return Math.round(weighted / totalWeight);
}
