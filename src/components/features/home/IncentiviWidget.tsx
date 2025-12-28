import Link from 'next/link';
import { ArrowRight, Briefcase } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { IncentivoCard } from '@/components/features/incentivi/IncentivoCard';
import type { Incentivo } from '@/lib/types';

interface IncentiviWidgetProps {
  incentivi: Incentivo[];
}

export function IncentiviWidget({ incentivi }: IncentiviWidgetProps) {
  if (!incentivi || incentivi.length === 0) {
    return null;
  }

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#6EC1E4]/10 text-[#4274BE]">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <h2 className="text-2xl md:text-3xl font-bold text-[#003E58]">
                Incentivi Aperti
              </h2>
              <p className="text-[#7A7A7A] mt-1">
                Scopri i bandi e le opportunità disponibili
              </p>
            </div>
          </div>

          <Button
            asChild
            variant="outline"
            className="group hover:bg-[#4274BE] hover:text-white hover:border-[#4274BE]"
          >
            <Link href="/incentivi">
              Vedi tutti
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {incentivi.slice(0, 4).map((incentivo) => (
            <IncentivoCard key={incentivo.id} incentivo={incentivo} />
          ))}
        </div>
      </div>
    </section>
  );
}

