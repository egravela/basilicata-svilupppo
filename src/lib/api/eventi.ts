import { fetchAPI, buildQueryString, APIResponse } from './client';
import type { Evento } from '../types';

export interface EventiListParams {
  page?: number;
  per_page?: number;
  anno?: string;
  search?: string;
}

/**
 * Get all eventi with pagination
 */
export async function getEventi(
  params: EventiListParams = {}
): Promise<APIResponse<Evento[]>> {
  const { page = 1, per_page = 10, ...rest } = params;
  const query = buildQueryString({ page, per_page, ...rest });
  return fetchAPI<Evento[]>(`/eventi${query}`);
}

/**
 * Get upcoming events
 */
export async function getEventiProssimi(
  page = 1,
  perPage = 10
): Promise<APIResponse<Evento[]>> {
  const query = buildQueryString({ page, per_page: perPage });
  return fetchAPI<Evento[]>(`/eventi/prossimi${query}`);
}

/**
 * Get past events
 */
export async function getEventiPassati(
  page = 1,
  perPage = 10
): Promise<APIResponse<Evento[]>> {
  const query = buildQueryString({ page, per_page: perPage });
  return fetchAPI<Evento[]>(`/eventi/passati${query}`);
}

/**
 * Get single evento by slug
 */
export async function getEvento(slug: string): Promise<Evento | null> {
  try {
    const { data } = await fetchAPI<Evento>(`/eventi/${slug}`);
    return data;
  } catch {
    return null;
  }
}

/**
 * Get all eventi slugs for static generation
 */
export async function getAllEventiSlugs(): Promise<string[]> {
  try {
    const { data } = await fetchAPI<Evento[]>('/eventi?per_page=100');
    return data.map((item) => item.slug);
  } catch {
    return [];
  }
}

