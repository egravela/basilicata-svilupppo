import { fetchAPI, buildQueryString, APIResponse } from './client';
import type { News } from '../types';

export interface NewsListParams {
  page?: number;
  per_page?: number;
  anno?: string;
  categoria?: string;
  search?: string;
}

/**
 * Get all news with pagination
 */
export async function getNews(
  params: NewsListParams = {}
): Promise<APIResponse<News[]>> {
  const { page = 1, per_page = 10, ...rest } = params;
  const query = buildQueryString({ page, per_page, ...rest });
  return fetchAPI<News[]>(`/news${query}`);
}

/**
 * Get single news by slug
 */
export async function getNewsItem(slug: string): Promise<News | null> {
  try {
    const { data } = await fetchAPI<News>(`/news/${slug}`);
    return data;
  } catch {
    return null;
  }
}

/**
 * Get all news slugs for static generation
 */
export async function getAllNewsSlugs(): Promise<string[]> {
  try {
    const { data } = await fetchAPI<News[]>('/news?per_page=100');
    return data.map((item) => item.slug);
  } catch {
    return [];
  }
}

