import { Metadata } from 'next';
import Link from 'next/link';
import { Search, Briefcase, FileText, Newspaper, Calendar, File } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { EmptyState } from '@/components/ui/empty-state';
import { searchContent } from '@/lib/api/homepage';
import type { SearchResult } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Ricerca',
  description: 'Cerca tra incentivi, progetti, news, eventi e documenti.',
};

interface PageProps {
  searchParams: Promise<{
    q?: string;
    tipo?: string;
  }>;
}

const typeConfig: Record<string, { label: string; icon: typeof Briefcase; color: string }> = {
  incentivo: { label: 'Incentivo', icon: Briefcase, color: 'bg-[#059669]' },
  progetto: { label: 'Progetto', icon: FileText, color: 'bg-[#4274BE]' },
  news: { label: 'News', icon: Newspaper, color: 'bg-[#f59e0b]' },
  evento: { label: 'Evento', icon: Calendar, color: 'bg-[#6EC1E4]' },
  documento: { label: 'Documento', icon: File, color: 'bg-[#7A7A7A]' },
};

const typeFilters = [
  { id: 'all', label: 'Tutti' },
  { id: 'incentivo', label: 'Incentivi' },
  { id: 'progetto', label: 'Progetti' },
  { id: 'news', label: 'News' },
  { id: 'evento', label: 'Eventi' },
  { id: 'documento', label: 'Documenti' },
];

export default async function RicercaPage({ searchParams }: PageProps) {
  const { q: query, tipo } = await searchParams;
  const currentType = tipo || 'all';

  let results: SearchResult[] = [];
  if (query && query.trim()) {
    results = await searchContent(query, tipo as SearchResult['type'] | undefined);
  }

  // Group results by type
  const groupedResults = results.reduce((acc, result) => {
    if (!acc[result.type]) {
      acc[result.type] = [];
    }
    acc[result.type].push(result);
    return acc;
  }, {} as Record<string, SearchResult[]>);

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Ricerca' }]} />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Ricerca</h1>
          
          {/* Search Form */}
          <form action="/ricerca" method="GET" className="max-w-2xl">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-[#7A7A7A]" />
                <input
                  type="search"
                  name="q"
                  defaultValue={query}
                  placeholder="Cerca incentivi, progetti, news..."
                  className="w-full pl-12 pr-4 py-3 rounded-lg text-[#003E58] placeholder:text-[#7A7A7A] focus:outline-none focus:ring-2 focus:ring-[#6EC1E4]"
                />
              </div>
              <Button type="submit" className="bg-[#6EC1E4] hover:bg-white text-[#003E58] font-semibold px-6">
                Cerca
              </Button>
            </div>
          </form>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {query ? (
            <>
              {/* Type Filters */}
              <div className="flex flex-wrap gap-2 mb-8">
                {typeFilters.map((filter) => (
                  <Button
                    key={filter.id}
                    asChild
                    variant={currentType === filter.id ? 'default' : 'outline'}
                    size="sm"
                    className={currentType === filter.id ? 'bg-[#4274BE] hover:bg-[#003E58]' : ''}
                  >
                    <Link
                      href={`/ricerca?q=${encodeURIComponent(query)}${filter.id !== 'all' ? `&tipo=${filter.id}` : ''}`}
                    >
                      {filter.label}
                    </Link>
                  </Button>
                ))}
              </div>

              {/* Results */}
              {results.length > 0 ? (
                <div className="space-y-8">
                  <p className="text-[#7A7A7A]">
                    Trovati <span className="font-semibold text-[#003E58]">{results.length}</span> risultati
                    per &quot;<span className="font-semibold text-[#003E58]">{query}</span>&quot;
                  </p>

                  {currentType === 'all' ? (
                    // Grouped view
                    Object.entries(groupedResults).map(([type, items]) => {
                      const config = typeConfig[type] || typeConfig.documento;
                      return (
                        <div key={type}>
                          <h2 className="text-xl font-semibold text-[#003E58] mb-4 flex items-center gap-2">
                            <config.icon className="h-5 w-5 text-[#4274BE]" />
                            {config.label}
                            <Badge variant="secondary">{items.length}</Badge>
                          </h2>
                          <div className="space-y-3">
                            {items.slice(0, 5).map((result) => (
                              <ResultCard key={`${result.type}-${result.id}`} result={result} />
                            ))}
                          </div>
                          {items.length > 5 && (
                            <Button
                              asChild
                              variant="ghost"
                              className="mt-3 text-[#4274BE]"
                            >
                              <Link href={`/ricerca?q=${encodeURIComponent(query)}&tipo=${type}`}>
                                Vedi tutti i {items.length} risultati
                              </Link>
                            </Button>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    // Flat view for filtered results
                    <div className="space-y-3">
                      {results.map((result) => (
                        <ResultCard key={`${result.type}-${result.id}`} result={result} />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <EmptyState
                  title="Nessun risultato"
                  description={`Non sono stati trovati risultati per "${query}". Prova con termini diversi.`}
                  icon="search"
                />
              )}
            </>
          ) : (
            <EmptyState
              title="Cerca nel sito"
              description="Inserisci un termine di ricerca per trovare incentivi, progetti, news, eventi e documenti."
              icon="search"
            />
          )}
        </div>
      </section>
    </>
  );
}

function ResultCard({ result }: { result: SearchResult }) {
  const config = typeConfig[result.type] || typeConfig.documento;
  const Icon = config.icon;

  return (
    <Link
      href={result.url}
      className="block p-4 rounded-lg border border-border hover:border-[#4274BE] hover:bg-[#6EC1E4]/5 transition-colors group"
    >
      <div className="flex items-start gap-3">
        <div className={`shrink-0 p-2 rounded-lg ${config.color} text-white`}>
          <Icon className="h-4 w-4" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-medium text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-1">
            {result.title}
          </p>
          {result.excerpt && (
            <p
              className="text-sm text-[#7A7A7A] line-clamp-2 mt-1"
              dangerouslySetInnerHTML={{ __html: result.excerpt }}
            />
          )}
        </div>
      </div>
    </Link>
  );
}

