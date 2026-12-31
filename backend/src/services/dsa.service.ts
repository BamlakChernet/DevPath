import { NotFoundError } from '../middleware/error.middleware';
import type { DSATopic, DSATopicSummary, DSAGraph } from '../types/shared.types';
import { STATIC_DSA_TOPICS } from '../data/static-dsa';

export async function getDSATopics(): Promise<DSATopicSummary[]> {
  return [...STATIC_DSA_TOPICS]
    .sort((a, b) => a.displayOrder - b.displayOrder)
    .map(toSummary);
}

export async function getDSATopic(slug: string): Promise<DSATopic> {
  const topic = STATIC_DSA_TOPICS.find((t) => t.slug === slug);
  if (!topic) throw new NotFoundError(`DSA topic not found: ${slug}`);
  return topic;
}

export async function getDSAGraph(): Promise<DSAGraph> {
  const nodes = STATIC_DSA_TOPICS.map((t) => ({
    slug: t.slug,
    name: t.name,
    difficulty: t.difficulty ?? 'beginner',
    displayOrder: t.displayOrder,
  }));

  const edges = STATIC_DSA_TOPICS.flatMap((t) =>
    (t.prerequisites ?? []).map((p) => ({
      from: p.slug,
      to: t.slug,
    })),
  );

  return { nodes, edges };
}

function toSummary(topic: DSATopic): DSATopicSummary {
  return {
    id: topic.id,
    slug: topic.slug,
    name: topic.name,
    difficulty: topic.difficulty,
    displayOrder: topic.displayOrder,
  };
}
