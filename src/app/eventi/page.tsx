import { Metadata } from 'next';
import { Suspense } from 'react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { EventoCard } from '@/components/features/eventi/EventoCard';
import { Pagination } from '@/components/ui/pagination';
import { EmptyState } from '@/components/ui/empty-state';
import { Skeleton } from '@/components/ui/skeleton';
import { getEventiProssimi, getEventiPassati } from '@/lib/api/eventi';
import type { Evento } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Eventi',
  description: 'Scopri i prossimi eventi, conferenze e appuntamenti organizzati da Sviluppo Basilicata.',
};

export const revalidate = 60;

interface PageProps {
  searchParams: Promise<{
    page?: string;
  }>;
}

export default async function EventiPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const currentPage = parseInt(params.page || '1');

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Eventi' }]} />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Eventi</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Partecipa ai nostri eventi, conferenze e workshop dedicati allo sviluppo del territorio.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 space-y-12">
          {/* Upcoming Events */}
          <div>
            <h2 className="text-2xl font-bold text-[#003E58] mb-6">Prossimi Eventi</h2>
            <Suspense fallback={<EventiSkeleton />}>
              <UpcomingEvents />
            </Suspense>
          </div>

          {/* Past Events */}
          <div>
            <h2 className="text-2xl font-bold text-[#003E58] mb-6">Eventi Passati</h2>
            <Suspense fallback={<EventiSkeleton />}>
              <PastEvents page={currentPage} />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}

async function UpcomingEvents() {
  const { data: eventi } = await getEventiProssimi(1, 6);

  if (eventi.length === 0) {
    return (
      <EmptyState
        title="Nessun evento in programma"
        description="Al momento non ci sono eventi programmati. Torna a trovarci!"
        icon="calendar"
      />
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {eventi.map((evento: Evento) => (
        <EventoCard key={evento.id} evento={evento} variant="horizontal" />
      ))}
    </div>
  );
}

async function PastEvents({ page }: { page: number }) {
  const { data: eventi, total, totalPages } = await getEventiPassati(page, 6);

  if (eventi.length === 0) {
    return (
      <p className="text-[#7A7A7A] text-center py-8">
        Non ci sono eventi passati da mostrare.
      </p>
    );
  }

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {eventi.map((evento: Evento) => (
          <EventoCard key={evento.id} evento={evento} />
        ))}
      </div>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        totalItems={total}
        className="mt-8"
      />
    </>
  );
}

function EventiSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {Array.from({ length: 4 }).map((_, i) => (
        <Skeleton key={i} className="h-48" />
      ))}
    </div>
  );
}

