/**
 * useDSA hook — fetches DSA topics in learning order.
 * TODO Phase 10: Add progress overlay and graph data.
 */

import { useState, useEffect } from 'react';
import type { DSATopicSummary } from '../types/dsa.types';
import { getDSATopics } from '../services/dsaService';

interface UseDSAResult {
  topics: DSATopicSummary[];
  loading: boolean;
  error: string | null;
}

export function useDSA(): UseDSAResult {
  const [topics, setTopics] = useState<DSATopicSummary[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    getDSATopics()
      .then((data) => { if (!cancelled) setTopics(data); })
      .catch((err: unknown) => { if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load DSA topics'); })
      .finally(() => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, []);

  return { topics, loading, error };
}
