import { fetchAPI, buildQueryString, APIResponse } from './client';
import type { Incentivo } from '../types';

export interface IncentiviListParams {
  page?: number;
  per_page?: number;
  anno?: string;
  categoria?: string;
  search?: string;
}

/**
 * Get all incentivi with pagination
 */
export async function getIncentivi(
  params: IncentiviListParams = {}
): Promise<APIResponse<Incentivo[]>> {
  const { page = 1, per_page = 10, ...rest } = params;
  const query = buildQueryString({ page, per_page, ...rest });
  return fetchAPI<Incentivo[]>(`/incentivi${query}`);
}

/**
 * Get only open incentivi
 */
export async function getIncentiviAperti(
  page = 1,
  perPage = 10
): Promise<APIResponse<Incentivo[]>> {
  const query = buildQueryString({ page, per_page: perPage });
  return fetchAPI<Incentivo[]>(`/incentivi/aperti${query}`);
}

/**
 * Get closed incentivi (archive)
 */
export async function getIncentiviChiusi(
  page = 1,
  perPage = 10
): Promise<APIResponse<Incentivo[]>> {
  const query = buildQueryString({ page, per_page: perPage });
  return fetchAPI<Incentivo[]>(`/incentivi/chiusi${query}`);
}

/**
 * Get single incentivo by slug
 */
export async function getIncentivo(slug: string): Promise<Incentivo | null> {
  try {
    const { data } = await fetchAPI<Incentivo>(`/incentivi/${slug}`);
    return data;
  } catch {
    return null;
  }
}

/**
 * Get all incentivi slugs for static generation
 */
export async function getAllIncentiviSlugs(): Promise<string[]> {
  try {
    const { data } = await fetchAPI<Incentivo[]>('/incentivi?per_page=100');
    return data.map((item) => item.slug);
  } catch {
    return [];
  }
}

