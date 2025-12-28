import { Metadata } from 'next';
import { Suspense } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { NewsCard } from '@/components/features/news/NewsCard';
import { Pagination } from '@/components/ui/pagination';
import { FilterBar } from '@/components/ui/filter-bar';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { getNews } from '@/lib/api/news';
import { getArchiveYears } from '@/lib/api/homepage';
import type { News } from '@/lib/types';

export const metadata: Metadata = {
  title: 'News',
  description: 'Tutte le ultime notizie e comunicati da Sviluppo Basilicata.',
};

export const revalidate = 60;

interface PageProps {
  searchParams: Promise<{
    page?: string;
    anno?: string;
    search?: string;
  }>;
}

export default async function NewsPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentPage = parseInt(params.page || '1');
  
  const years = await getArchiveYears();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'News' }]} />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">News</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Resta aggiornato sulle ultime notizie, comunicati e novità da Sviluppo Basilicata.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 space-y-8">
          <Suspense fallback={<ListSkeleton />}>
            <NewsList page={currentPage} years={years} />
          </Suspense>
        </div>
      </section>
    </>
  );
}

async function NewsList({ 
  page,
  years 
}: { 
  page: number;
  years: string[];
}) {
  const { data: news, total, totalPages } = await getNews({ page, per_page: 12 });

  return (
    <>
      {/* Filters */}
      <FilterBar years={years} showSearch />

      {/* Results */}
      {news.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item: News) => (
              <NewsCard key={item.id} news={item} />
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
          title="Nessuna news"
          description="Non sono presenti news al momento."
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
          <Skeleton key={i} className="h-72" />
        ))}
      </div>
    </div>
  );
}

