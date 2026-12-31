import type { DSATopic, DSATopicSummary } from '../types/dsa.types';
import { apiClient, USE_STATIC_DATA } from './api';
import { getDSATopicBySlug, getDSATopicsOrdered } from '../data/dsaTopics';

export async function getDSATopics(): Promise<DSATopicSummary[]> {
  if (USE_STATIC_DATA) return getDSATopicsOrdered();
  return apiClient.get<DSATopicSummary[]>('/dsa/topics');
}

export async function getDSATopic(slug: string): Promise<DSATopic | undefined> {
  if (USE_STATIC_DATA) return getDSATopicBySlug(slug);
  return apiClient.get<DSATopic>(`/dsa/topics/${slug}`);
}
