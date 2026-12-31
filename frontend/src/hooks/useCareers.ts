/**
 * useCareers hook — fetches the career list.
 * TODO Phase 8: Implement with real data and loading/error states.
 */

import { useState, useEffect } from 'react';
import type { CareerSummary } from '../types/career.types';
import { getCareers } from '../services/careersService';

interface UseCareersResult {
  careers: CareerSummary[];
  loading: boolean;
  error: string | null;
}

export function useCareers(): UseCareersResult {
  const [careers, setCareers] = useState<CareerSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getCareers()
      .then((data) => { if (!cancelled) setCareers(data); })
      .catch((err: unknown) => { if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load careers'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { careers, loading, error };
}
