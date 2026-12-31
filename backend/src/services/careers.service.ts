import { NotFoundError } from '../middleware/error.middleware';
import type { Career, CareerSummary } from '../types/shared.types';
import { STATIC_CAREERS } from '../data/static-careers';

export async function getCareers(): Promise<CareerSummary[]> {
  return STATIC_CAREERS.map(toSummary);
}

export async function getCareer(slug: string): Promise<Career> {
  const career = STATIC_CAREERS.find((c) => c.slug === slug);
  if (!career) throw new NotFoundError(`Career not found: ${slug}`);
  return career;
}

function toSummary(career: Career): CareerSummary {
  return {
    id: career.id,
    slug: career.slug,
    name: career.name,
    description: career.description,
    demandLevel: career.demandLevel,
    icon: career.icon,
  };
}
