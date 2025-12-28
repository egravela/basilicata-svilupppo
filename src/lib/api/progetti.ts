import { fetchAPI, buildQueryString, APIResponse } from './client';
import type { Progetto } from '../types';

export interface ProgettiListParams {
  page?: number;
  per_page?: number;
  anno?: string;
  categoria?: string;
  search?: string;
}

/**
 * Get all progetti with pagination
 */
export async function getProgetti(
  params: ProgettiListParams = {}
): Promise<APIResponse<Progetto[]>> {
  const { page = 1, per_page = 10, ...rest } = params;
  const query = buildQueryString({ page, per_page, ...rest });
  return fetchAPI<Progetto[]>(`/progetti${query}`);
}

/**
 * Get only open progetti
 */
export async function getProgettiAperti(
  page = 1,
  perPage = 10
): Promise<APIResponse<Progetto[]>> {
  const query = buildQueryString({ page, per_page: perPage });
  return fetchAPI<Progetto[]>(`/progetti/aperti${query}`);
}

/**
 * Get closed progetti (archive)
 */
export async function getProgettiChiusi(
  page = 1,
  perPage = 10
): Promise<APIResponse<Progetto[]>> {
  const query = buildQueryString({ page, per_page: perPage });
  return fetchAPI<Progetto[]>(`/progetti/chiusi${query}`);
}

/**
 * Get single progetto by slug
 */
export async function getProgetto(slug: string): Promise<Progetto | null> {
  try {
    const { data } = await fetchAPI<Progetto>(`/progetti/${slug}`);
    return data;
  } catch {
    return null;
  }
}

/**
 * Get all progetti slugs for static generation
 */
export async function getAllProgettiSlugs(): Promise<string[]> {
  try {
    const { data } = await fetchAPI<Progetto[]>('/progetti?per_page=100');
    return data.map((item) => item.slug);
  } catch {
    return [];
  }
}

