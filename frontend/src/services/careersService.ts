import type { Career, CareerSummary } from '../types/career.types';
import { apiClient, USE_STATIC_DATA } from './api';
import { ALL_CAREERS, getCareerBySlug } from '../data/careers';

export async function getCareers(): Promise<CareerSummary[]> {
  if (USE_STATIC_DATA) return ALL_CAREERS;
  return apiClient.get<CareerSummary[]>('/careers');
}

export async function getCareer(slug: string): Promise<Career | undefined> {
  if (USE_STATIC_DATA) return getCareerBySlug(slug);
  return apiClient.get<Career>(`/careers/${slug}`);
}
