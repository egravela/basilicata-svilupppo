const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL || 'https://emanueleg51.sg-host.com/wp-json';
const REVALIDATE_TIME = parseInt(process.env.REVALIDATE_TIME || '60');

export interface FetchOptions extends RequestInit {
  revalidate?: number;
}

export interface APIResponse<T> {
  data: T;
  total: number;
  totalPages: number;
}

export class APIError extends Error {
  constructor(
    message: string,
    public status: number,
    public statusText: string
  ) {
    super(message);
    this.name = 'APIError';
  }
}

/**
 * Fetch wrapper with error handling and pagination support
 */
export async function fetchAPI<T>(
  endpoint: string,
  options?: FetchOptions
): Promise<APIResponse<T>> {
  const { revalidate = REVALIDATE_TIME, ...fetchOptions } = options || {};

  const url = endpoint.startsWith('http')
    ? endpoint
    : `${API_URL}/sviluppo-basilicata/v1${endpoint}`;

  try {
    const res = await fetch(url, {
      ...fetchOptions,
      next: { revalidate },
      headers: {
        'Content-Type': 'application/json',
        ...fetchOptions.headers,
      },
    });

    if (!res.ok) {
      throw new APIError(
        `API request failed: ${res.statusText}`,
        res.status,
        res.statusText
      );
    }

    const data = await res.json();

    return {
      data,
      total: parseInt(res.headers.get('X-WP-Total') || '0'),
      totalPages: parseInt(res.headers.get('X-WP-TotalPages') || '0'),
    };
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError(
      `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      0,
      'Network Error'
    );
  }
}

/**
 * Fetch from standard WordPress REST API
 */
export async function fetchWPAPI<T>(
  endpoint: string,
  options?: FetchOptions
): Promise<APIResponse<T>> {
  const { revalidate = REVALIDATE_TIME, ...fetchOptions } = options || {};

  const url = `${API_URL}/wp/v2${endpoint}`;

  try {
    const res = await fetch(url, {
      ...fetchOptions,
      next: { revalidate },
      headers: {
        'Content-Type': 'application/json',
        ...fetchOptions.headers,
      },
    });

    if (!res.ok) {
      throw new APIError(
        `WordPress API request failed: ${res.statusText}`,
        res.status,
        res.statusText
      );
    }

    const data = await res.json();

    return {
      data,
      total: parseInt(res.headers.get('X-WP-Total') || '0'),
      totalPages: parseInt(res.headers.get('X-WP-TotalPages') || '0'),
    };
  } catch (error) {
    if (error instanceof APIError) {
      throw error;
    }
    throw new APIError(
      `Network error: ${error instanceof Error ? error.message : 'Unknown error'}`,
      0,
      'Network Error'
    );
  }
}

/**
 * Build query string from params object
 */
export function buildQueryString(params: Record<string, string | number | undefined>): string {
  const searchParams = new URLSearchParams();
  
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== '') {
      searchParams.append(key, String(value));
    }
  });

  const query = searchParams.toString();
  return query ? `?${query}` : '';
}

