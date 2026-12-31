import { useEffect, useState } from 'react';
import type { Skill, SkillCategory } from '../types/skill.types';
import { getSkills } from '../services/skillsService';

interface UseSkillsResult {
  skills: Skill[];
  loading: boolean;
  error: string | null;
}

export function useSkills(params?: { category?: SkillCategory; career?: string }): UseSkillsResult {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);

    getSkills(params)
      .then((data) => {
        if (!cancelled) setSkills(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) setError(err instanceof Error ? err.message : 'Failed to load skills.');
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });

    return () => {
      cancelled = true;
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params?.category, params?.career]);

  return { skills, loading, error };
}
