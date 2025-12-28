// ============================================
// Base Types
// ============================================

export interface FeaturedImage {
  thumbnail: string;
  medium: string;
  large: string;
  full: string;
}

export interface TaxonomyTerm {
  id: number;
  name: string;
  slug: string;
  parent: number;
}

export interface Taxonomies {
  [taxonomy: string]: TaxonomyTerm[];
}

export interface FileAttachment {
  url: string;
  filename: string;
  filesize?: number;
}

// ============================================
// Post Types
// ============================================

export interface Post {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  date: string;
  modified: string;
  link: string;
  featured_image: FeaturedImage | null;
  acf: Record<string, unknown>;
  taxonomies: Taxonomies;
  stato?: 'aperto' | 'chiuso';
  giorni_rimanenti?: number | null;
}

// ============================================
// ACF Field Types
// ============================================

export interface DocumentoAllegato {
  titolo_documento: string;
  file: FileAttachment;
}

export interface LinkEsterno {
  titolo_link: string;
  url: string;
}

export interface ContattoRiferimento {
  nome_contatto: string;
  ruolo: string;
  email: string;
  telefono: string;
}

// Incentivo ACF Fields
export interface IncentivoACF {
  data_apertura: string;
  data_scadenza: string;
  importo_disponibile: string;
  destinatari: string;
  documenti_allegati: DocumentoAllegato[];
  link_esterni: LinkEsterno[];
  progetti_correlati: number[];
}

// Progetto ACF Fields
export interface ProgettoACF {
  data_inizio: string;
  data_scadenza: string;
  budget: number;
  stato_avanzamento: number;
  descrizione_breve: string;
  contatti_riferimento: ContattoRiferimento[];
  documenti_progetto: DocumentoAllegato[];
  incentivi_correlati: number[];
  news_correlate: number[];
}

// Evento ACF Fields
export interface EventoACF {
  data_evento: string;
  ora_inizio: string;
  ora_fine: string;
  luogo_evento: string;
  indirizzo: string;
  mappa_url: string;
  link_registrazione: string;
  documenti_evento: DocumentoAllegato[];
}

// Documento Trasparenza ACF Fields
export interface DocumentoTrasparenzaACF {
  descrizione_documento: string;
  data_documento: string;
  numero_atto: string;
  file_principale: FileAttachment | null;
  allegati: Array<{
    titolo_allegato: string;
    file_allegato: { url: string };
  }>;
  link_correlati: Array<{
    titolo_link: string;
    url_link: string;
  }>;
}

// ============================================
// Typed Post Interfaces
// ============================================

export interface Incentivo extends Omit<Post, 'acf'> {
  acf: IncentivoACF;
}

export interface Progetto extends Omit<Post, 'acf'> {
  acf: ProgettoACF;
}

export interface Evento extends Omit<Post, 'acf'> {
  acf: EventoACF;
}

export interface News extends Post {}

export interface DocumentoTrasparenza extends Omit<Post, 'acf'> {
  acf: DocumentoTrasparenzaACF;
}

// ============================================
// ANAC Structure
// ============================================

export interface SezioneANACChild {
  id: number;
  name: string;
  slug: string;
  count: number;
}

export interface SezioneANAC {
  id: number;
  name: string;
  slug: string;
  description: string;
  count: number;
  children: SezioneANACChild[];
}

// ============================================
// Homepage Data
// ============================================

export interface KPIItem {
  kpi_label: string;
  kpi_valore: string;
  kpi_prefisso: string;
  kpi_suffisso: string;
  kpi_icona: string;
}

export interface KPIAuto {
  totale_incentivi: number;
  totale_progetti: number;
  totale_news: number;
  totale_eventi: number;
  totale_documenti: number;
}

export interface KPIData {
  mostra: boolean;
  titolo: string;
  items: KPIItem[];
  auto: KPIAuto;
}

export interface HomepageData {
  incentivi: Post[];
  progetti: Post[];
  news: Post[];
  eventi: Post[];
  kpi: KPIData;
}

// ============================================
// API Response Types
// ============================================

export interface PaginatedResponse<T> {
  data: T;
  total: number;
  totalPages: number;
}

export interface SearchResult {
  type: 'incentivo' | 'progetto' | 'news' | 'evento' | 'documento';
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  url: string;
}

export interface MenuItem {
  id: number;
  title: string;
  url: string;
  target: string;
  children: MenuItem[];
}

// ============================================
// Component Props Types
// ============================================

export interface PageParams {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
}

export interface ListPageParams {
  searchParams?: Promise<{
    page?: string;
    anno?: string;
    categoria?: string;
    search?: string;
  }>;
}

