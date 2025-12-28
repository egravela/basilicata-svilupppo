import Link from 'next/link';
import { ArrowRight, Newspaper, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { NewsCard } from '@/components/features/news/NewsCard';
import { EventoCard } from '@/components/features/eventi/EventoCard';
import type { News, Evento } from '@/lib/types';

interface NewsEventiWidgetProps {
  news: News[];
  eventi: Evento[];
}

export function NewsEventiWidget({ news, eventi }: NewsEventiWidgetProps) {
  const hasNews = news && news.length > 0;
  const hasEventi = eventi && eventi.length > 0;

  if (!hasNews && !hasEventi) {
    return null;
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* News Section - 2 columns */}
          {hasNews && (
            <div className="lg:col-span-2">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#6EC1E4]/10 text-[#4274BE]">
                    <Newspaper className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold text-[#003E58]">
                    Ultime News
                  </h2>
                </div>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-[#4274BE] hover:text-[#003E58]"
                >
                  <Link href="/news">
                    Tutte le news
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {news.slice(0, 4).map((item) => (
                  <NewsCard key={item.id} news={item} />
                ))}
              </div>
            </div>
          )}

          {/* Eventi Section - 1 column */}
          {hasEventi && (
            <div className="lg:col-span-1">
              <div className="flex items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-[#6EC1E4]/10 text-[#4274BE]">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <h2 className="text-xl font-bold text-[#003E58]">
                    Prossimi Eventi
                  </h2>
                </div>
                <Button
                  asChild
                  variant="ghost"
                  size="sm"
                  className="text-[#4274BE] hover:text-[#003E58]"
                >
                  <Link href="/eventi">
                    Tutti
                    <ArrowRight className="ml-1 h-4 w-4" />
                  </Link>
                </Button>
              </div>

              <div className="space-y-4">
                {eventi.slice(0, 3).map((evento) => (
                  <EventoCard key={evento.id} evento={evento} variant="compact" />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

