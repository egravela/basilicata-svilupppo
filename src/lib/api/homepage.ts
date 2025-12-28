import { fetchAPI } from './client';
import type { HomepageData, SearchResult } from '../types';

/**
 * Get aggregated homepage data
 */
export async function getHomepageData(): Promise<HomepageData | null> {
  try {
    const { data } = await fetchAPI<HomepageData>('/homepage');
    return data;
  } catch {
    return null;
  }
}

/**
 * Get archive years for filters
 */
export async function getArchiveYears(): Promise<string[]> {
  try {
    const { data } = await fetchAPI<string[]>('/archivio/anni');
    return data;
  } catch {
    return [];
  }
}

/**
 * Global search
 */
export async function searchContent(
  term: string,
  type?: 'incentivo' | 'progetto' | 'news' | 'evento' | 'documento'
): Promise<SearchResult[]> {
  try {
    const typeParam = type ? `&type=${type}` : '';
    const { data } = await fetchAPI<SearchResult[]>(
      `/search?q=${encodeURIComponent(term)}${typeParam}`
    );
    return data;
  } catch {
    return [];
  }
}

