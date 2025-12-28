import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ArrowRight, Users } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { StatusBadge } from '@/components/ui/status-badge';
import { formatDate } from '@/lib/utils/date';
import { generateExcerpt } from '@/lib/utils/format';
import type { Incentivo } from '@/lib/types';

interface IncentivoCardProps {
  incentivo: Incentivo;
}

export function IncentivoCard({ incentivo }: IncentivoCardProps) {
  const {
    title,
    slug,
    excerpt,
    content,
    featured_image,
    stato = 'aperto',
    giorni_rimanenti,
    acf,
  } = incentivo;

  const displayExcerpt = excerpt || generateExcerpt(content, 120);
  const scadenza = acf?.data_scadenza;
  const destinatari = acf?.destinatari;

  return (
    <Card className="group h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow border-border hover:border-[#4274BE]">
      {/* Image */}
      {featured_image && (
        <Link href={`/incentivi/${slug}`} className="block relative aspect-video overflow-hidden">
          <Image
            src={featured_image.medium || featured_image.full}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className="absolute top-3 left-3">
            <StatusBadge stato={stato} giorni_rimanenti={giorni_rimanenti} size="sm" />
          </div>
        </Link>
      )}

      <CardContent className="flex-1 p-5">
        {/* Status if no image */}
        {!featured_image && (
          <div className="mb-3">
            <StatusBadge stato={stato} giorni_rimanenti={giorni_rimanenti} size="sm" />
          </div>
        )}

        {/* Title */}
        <Link href={`/incentivi/${slug}`}>
          <h3 className="text-lg font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>

        {/* Excerpt */}
        <p
          className="text-sm text-[#7A7A7A] line-clamp-3 mb-4"
          dangerouslySetInnerHTML={{ __html: displayExcerpt }}
        />

        {/* Meta */}
        <div className="space-y-2">
          {scadenza && (
            <div className="flex items-center gap-2 text-sm text-[#54595F]">
              <Calendar className="h-4 w-4 text-[#4274BE]" />
              <span>Scadenza: {formatDate(scadenza)}</span>
            </div>
          )}
          {destinatari && (
            <div className="flex items-center gap-2 text-sm text-[#54595F]">
              <Users className="h-4 w-4 text-[#4274BE]" />
              <span className="line-clamp-1">{destinatari}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button asChild variant="outline" className="w-full group/btn hover:bg-[#4274BE] hover:text-white hover:border-[#4274BE]">
          <Link href={`/incentivi/${slug}`}>
            Scopri di più
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

