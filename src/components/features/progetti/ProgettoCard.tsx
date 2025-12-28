import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ArrowRight, Euro } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { ProgressBar } from '@/components/ui/progress-bar';
import { formatDate } from '@/lib/utils/date';
import { formatCurrency } from '@/lib/utils/format';
import { generateExcerpt } from '@/lib/utils/format';
import type { Progetto } from '@/lib/types';

interface ProgettoCardProps {
  progetto: Progetto;
}

export function ProgettoCard({ progetto }: ProgettoCardProps) {
  const {
    title,
    slug,
    excerpt,
    content,
    featured_image,
    stato = 'aperto',
    giorni_rimanenti,
    acf,
  } = progetto;

  const displayExcerpt = excerpt || generateExcerpt(content, 120);
  const avanzamento = acf?.stato_avanzamento || 0;
  const budget = acf?.budget;
  const dataScadenza = acf?.data_scadenza;

  return (
    <Card className="group h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow border-border hover:border-[#4274BE]">
      {/* Image */}
      {featured_image && (
        <Link href={`/progetti/${slug}`} className="block relative aspect-video overflow-hidden">
          <Image
            src={featured_image.medium || featured_image.full}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <StatusBadge stato={stato} giorni_rimanenti={giorni_rimanenti} size="sm" showDays={false} />
          </div>
        </Link>
      )}

      <CardContent className="flex-1 p-5">
        {/* Status if no image */}
        {!featured_image && (
          <div className="mb-3">
            <StatusBadge stato={stato} giorni_rimanenti={giorni_rimanenti} size="sm" showDays={false} />
          </div>
        )}

        {/* Title */}
        <Link href={`/progetti/${slug}`}>
          <h3 className="text-lg font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p
          className="text-sm text-[#7A7A7A] line-clamp-2 mb-4"
          dangerouslySetInnerHTML={{ __html: displayExcerpt }}
        />

        {/* Progress */}
        <ProgressBar value={avanzamento} className="mb-4" />

        {/* Meta */}
        <div className="space-y-2">
          {budget && (
            <div className="flex items-center gap-2 text-sm text-[#54595F]">
              <Euro className="h-4 w-4 text-[#4274BE]" />
              <span>Budget: {formatCurrency(budget)}</span>
            </div>
          )}
          {dataScadenza && (
            <div className="flex items-center gap-2 text-sm text-[#54595F]">
              <Calendar className="h-4 w-4 text-[#4274BE]" />
              <span>Scadenza: {formatDate(dataScadenza)}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button asChild variant="outline" className="w-full group/btn hover:bg-[#4274BE] hover:text-white hover:border-[#4274BE]">
          <Link href={`/progetti/${slug}`}>
            Scopri di più
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

