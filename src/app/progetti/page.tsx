import { Metadata } from 'next';
import { Suspense } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { ProgettoCard } from '@/components/features/progetti/ProgettoCard';
import { Pagination } from '@/components/ui/pagination';
import { FilterBar } from '@/components/ui/filter-bar';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getProgettiAperti, getProgettiChiusi } from '@/lib/api/progetti';
import { getArchiveYears } from '@/lib/api/homepage';
import type { Progetto } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Progetti',
  description: 'Esplora i progetti di sviluppo territoriale e le iniziative in corso in Basilicata.',
};

export const revalidate = 60;

interface PageProps {
  searchParams: Promise<{
    page?: string;
    stato?: string;
    anno?: string;
  }>;
}

export default async function ProgettiPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentPage = parseInt(params.page || '1');
  const stato = params.stato || 'aperti';
  
  const years = await getArchiveYears();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Progetti' }]} />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Progetti</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Scopri le nostre iniziative per lo sviluppo economico e sociale del territorio lucano.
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
                <a href="/progetti?stato=aperti">In Corso</a>
              </TabsTrigger>
              <TabsTrigger value="chiusi" asChild>
                <a href="/progetti?stato=chiusi">Conclusi</a>
              </TabsTrigger>
            </TabsList>

            <TabsContent value="aperti" className="space-y-8">
              <Suspense fallback={<ListSkeleton />}>
                <ProgettiList 
                  tipo="aperti" 
                  page={currentPage} 
                  years={years}
                />
              </Suspense>
            </TabsContent>

            <TabsContent value="chiusi" className="space-y-8">
              <Suspense fallback={<ListSkeleton />}>
                <ProgettiList 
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

async function ProgettiList({ 
  tipo, 
  page,
  years 
}: { 
  tipo: 'aperti' | 'chiusi'; 
  page: number;
  years: string[];
}) {
  const fetcher = tipo === 'aperti' ? getProgettiAperti : getProgettiChiusi;
  const { data: progetti, total, totalPages } = await fetcher(page, 12);

  return (
    <>
      {/* Filters */}
      <FilterBar years={years} showSearch />

      {/* Results */}
      {progetti.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {progetti.map((progetto: Progetto) => (
              <ProgettoCard key={progetto.id} progetto={progetto} />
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
          title={tipo === 'aperti' ? 'Nessun progetto in corso' : 'Nessun progetto concluso'}
          description={
            tipo === 'aperti'
              ? 'Al momento non ci sono progetti attivi.'
              : 'Non sono presenti progetti nell\'archivio.'
          }
          icon="file"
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

