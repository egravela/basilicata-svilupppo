import Link from 'next/link';
import { ArrowRight, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ProgettoCard } from '@/components/features/progetti/ProgettoCard';
import type { Progetto } from '@/lib/types';

interface ProgettiWidgetProps {
  progetti: Progetto[];
}

export function ProgettiWidget({ progetti }: ProgettiWidgetProps) {
  if (!progetti || progetti.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#6EC1E4]/10 text-[#4274BE]">
              <FileText className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#003E58]">
                Progetti in Corso
              </h2>
              <p className="text-[#7A7A7A] mt-1">
                Le nostre iniziative per lo sviluppo del territorio
              </p>
            </div>
          </div>

          <Button
            asChild
            variant="outline"
            className="group hover:bg-[#4274BE] hover:text-white hover:border-[#4274BE]"
          >
            <Link href="/progetti">
              Vedi tutti
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {progetti.slice(0, 4).map((progetto) => (
            <ProgettoCard key={progetto.id} progetto={progetto} />
          ))}
        </div>
      </div>
    </section>
  );
}

