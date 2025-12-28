import { fetchAPI, buildQueryString, APIResponse } from './client';
import type { SezioneANAC, DocumentoTrasparenza } from '../types';

/**
 * Get ANAC structure (all sections with children)
 */
export async function getStrutturaANAC(): Promise<SezioneANAC[]> {
  try {
    const { data } = await fetchAPI<SezioneANAC[]>('/trasparenza/struttura');
    return data;
  } catch {
    return [];
  }
}

/**
 * Get all trasparenza documents
 */
export async function getDocumentiTrasparenza(
  page = 1,
  perPage = 20,
  anno?: string
): Promise<APIResponse<DocumentoTrasparenza[]>> {
  const query = buildQueryString({ page, per_page: perPage, anno });
  return fetchAPI<DocumentoTrasparenza[]>(`/trasparenza/documenti${query}`);
}

/**
 * Get documents for a specific ANAC section
 */
export async function getDocumentiSezione(
  slug: string,
  page = 1,
  perPage = 20
): Promise<APIResponse<DocumentoTrasparenza[]>> {
  const query = buildQueryString({ page, per_page: perPage });
  return fetchAPI<DocumentoTrasparenza[]>(`/trasparenza/sezione/${slug}${query}`);
}

/**
 * Find section by slug in ANAC structure
 */
export function findSezioneBySlug(
  struttura: SezioneANAC[],
  slug: string
): SezioneANAC | undefined {
  for (const sezione of struttura) {
    if (sezione.slug === slug) {
      return sezione;
    }
  }
  return undefined;
}

/**
 * Find child section by slug
 */
export function findSottoSezioneBySlug(
  struttura: SezioneANAC[],
  parentSlug: string,
  childSlug: string
): { parent: SezioneANAC; child: SezioneANAC['children'][0] } | undefined {
  const parent = findSezioneBySlug(struttura, parentSlug);
  if (!parent) return undefined;

  const child = parent.children.find((c) => c.slug === childSlug);
  if (!child) return undefined;

  return { parent, child };
}

