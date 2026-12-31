import { describe, expect, it } from 'vitest';
import {
  calculateOverallProgress,
  nextProgressStatus,
  statusToPercentage,
} from '../progressUtils';

describe('progressUtils', () => {
  it('cycles through all 5 states correctly including needs_review', () => {
    expect(nextProgressStatus('not_started')).toBe('started');
    expect(nextProgressStatus('started')).toBe('in_progress');
    expect(nextProgressStatus('in_progress')).toBe('completed');
    expect(nextProgressStatus('completed')).toBe('needs_review');
    expect(nextProgressStatus('needs_review')).toBe('in_progress');
  });

  it('maps each progress status to its expected percentage', () => {
    expect(statusToPercentage('not_started')).toBe(0);
    expect(statusToPercentage('started')).toBe(10);
    expect(statusToPercentage('in_progress')).toBe(50);
    expect(statusToPercentage('completed')).toBe(100);
    expect(statusToPercentage('needs_review')).toBe(75);
  });

  it('computes weighted overall progress and handles zero weight safely', () => {
    expect(
      calculateOverallProgress([
        { percentage: 100, weight: 1 },
        { percentage: 50, weight: 1 },
        { percentage: 0, weight: 1 },
      ]),
    ).toBe(50);

    expect(calculateOverallProgress([])).toBe(0);
    expect(calculateOverallProgress([{ percentage: 80, weight: 0 }])).toBe(0);
  });
});
