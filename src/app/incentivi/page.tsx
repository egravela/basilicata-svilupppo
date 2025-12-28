import { Metadata } from 'next';
import { Suspense } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { IncentivoCard } from '@/components/features/incentivi/IncentivoCard';
import { Pagination } from '@/components/ui/pagination';
import { FilterBar } from '@/components/ui/filter-bar';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getIncentiviAperti, getIncentiviChiusi } from '@/lib/api/incentivi';
import { getArchiveYears } from '@/lib/api/homepage';
import type { Incentivo } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Incentivi',
  description: 'Scopri tutti gli incentivi, bandi e opportunità di finanziamento disponibili per imprese e cittadini della Basilicata.',
};

export const revalidate = 60;

interface PageProps {
  searchParams: Promise<{
    page?: string;
    stato?: string;
    anno?: string;
    categoria?: string;
    search?: string;
  }>;
}

export default async function IncentiviPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentPage = parseInt(params.page || '1');
  const stato = params.stato || 'aperti';
  
  const years = await getArchiveYears();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Incentivi' }]} />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Incentivi e Bandi</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Esplora le opportunità di finanziamento e gli incentivi disponibili per imprese, 
            professionisti e cittadini della Basilicata.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {/* Tabs */}
          <Tabs defaultValue={stato} className="space-y-8">
            <TabsList className="grid w-full max-w-md grid-cols-2">
              <TabsTrigger value="aperti" asChild>
                <a href="/incentivi?stato=aperti">Aperti</a>
              </TabsTrigger>
              <TabsTrigger value="chiusi" asChild>
                <a href="/incentivi?stato=chiusi">Archivio</a>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="aperti" className="space-y-8">
              <Suspense fallback={<ListSkeleton />}>
                <IncentiviList 
                  tipo="aperti" 
                  page={currentPage} 
                  years={years}
                />
              </Suspense>
            </TabsContent>

            <TabsContent value="chiusi" className="space-y-8">
              <Suspense fallback={<ListSkeleton />}>
                <IncentiviList 
                  tipo="chiusi" 
                  page={currentPage} 
                  years={years}
                />
              </Suspense>
            </TabsContent>
          </Tabs>
        </div>
      </section>
    </>
  );
}

async function IncentiviList({ 
  tipo, 
  page,
  years 
}: { 
  tipo: 'aperti' | 'chiusi'; 
  page: number;
  years: string[];
}) {
  const fetcher = tipo === 'aperti' ? getIncentiviAperti : getIncentiviChiusi;
  const { data: incentivi, total, totalPages } = await fetcher(page, 12);

  return (
    <>
      {/* Filters */}
      <FilterBar years={years} showSearch />

      {/* Results */}
      {incentivi.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {incentivi.map((incentivo: Incentivo) => (
              <IncentivoCard key={incentivo.id} incentivo={incentivo} />
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={totalPages}
            totalItems={total}
          />
        </>
      ) : (
        <EmptyState
          title={tipo === 'aperti' ? 'Nessun incentivo aperto' : 'Nessun incentivo in archivio'}
          description={
            tipo === 'aperti'
              ? 'Al momento non ci sono incentivi aperti. Torna a trovarci presto!'
              : 'Non sono presenti incentivi nell\'archivio.'
          }
          icon="briefcase"
        />
      )}
    </>
  );
}

function ListSkeleton() {
  return (
    <div className="space-y-8">
      <Skeleton className="h-16 w-full" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <Skeleton key={i} className="h-80" />
        ))}
      </div>
    </div>
  );
}

