import Link from 'next/link';
import Image from 'next/image';
import { MapPin, Clock, ArrowRight, ExternalLink } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getEventDateParts, formatTime, isPastDate } from '@/lib/utils/date';
import { generateExcerpt } from '@/lib/utils/format';
import type { Evento } from '@/lib/types';

interface EventoCardProps {
  evento: Evento;
  variant?: 'default' | 'horizontal' | 'compact';
}

export function EventoCard({ evento, variant = 'default' }: EventoCardProps) {
  const { title, slug, excerpt, content, featured_image, acf } = evento;

  const displayExcerpt = excerpt || generateExcerpt(content, 120);
  const dataEvento = acf?.data_evento;
  const oraInizio = acf?.ora_inizio;
  const oraFine = acf?.ora_fine;
  const luogo = acf?.luogo_evento;
  const linkRegistrazione = acf?.link_registrazione;

  const { day, month } = dataEvento ? getEventDateParts(dataEvento) : { day: '--', month: '---' };
  const isPast = dataEvento ? isPastDate(dataEvento) : false;

  if (variant === 'compact') {
    return (
      <Link
        href={`/eventi/${slug}`}
        className="group flex items-start gap-4 p-4 rounded-lg hover:bg-[#6EC1E4]/5 transition-colors"
      >
        {/* Date Box */}
        <div className={`shrink-0 w-16 h-16 rounded-lg flex flex-col items-center justify-center ${
          isPast ? 'bg-gray-100 text-gray-500' : 'bg-[#4274BE] text-white'
        }`}>
          <span className="text-2xl font-bold leading-none">{day}</span>
          <span className="text-xs uppercase tracking-wide">{month}</span>
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-2 mb-1">
            {title}
          </h3>
          {luogo && (
            <p className="text-sm text-[#7A7A7A] flex items-center gap-1">
              <MapPin className="h-3 w-3" />
              <span className="truncate">{luogo}</span>
            </p>
          )}
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Card className={`group overflow-hidden hover:shadow-lg transition-shadow border-border hover:border-[#4274BE] ${isPast ? 'opacity-75' : ''}`}>
        <div className="flex flex-col sm:flex-row">
          {/* Date Box */}
          <div className={`sm:w-32 shrink-0 flex sm:flex-col items-center justify-center p-4 gap-2 sm:gap-0 ${
            isPast ? 'bg-gray-100 text-gray-500' : 'bg-[#4274BE] text-white'
          }`}>
            <span className="text-3xl sm:text-4xl font-bold leading-none">{day}</span>
            <span className="text-sm uppercase tracking-wide">{month}</span>
          </div>

          <div className="flex-1 p-5 flex flex-col">
            {isPast && (
              <Badge variant="secondary" className="w-fit mb-2 bg-gray-100 text-gray-600">
                Evento passato
              </Badge>
            )}

            <Link href={`/eventi/${slug}`}>
              <h3 className="text-lg font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-2 mb-2">
                {title}
              </h3>
            </Link>

            <div className="flex flex-wrap items-center gap-4 text-sm text-[#7A7A7A] mb-3">
              {oraInizio && (
                <span className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {formatTime(oraInizio)}
                  {oraFine && ` - ${formatTime(oraFine)}`}
                </span>
              )}
              {luogo && (
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {luogo}
                </span>
              )}
            </div>

            <p
              className="text-sm text-[#7A7A7A] line-clamp-2 flex-1"
              dangerouslySetInnerHTML={{ __html: displayExcerpt }}
            />

            <div className="mt-4 flex flex-wrap gap-2">
              <Button asChild variant="outline" size="sm" className="hover:bg-[#4274BE] hover:text-white hover:border-[#4274BE]">
                <Link href={`/eventi/${slug}`}>
                  Dettagli
                  <ArrowRight className="ml-1 h-4 w-4" />
                </Link>
              </Button>
              {linkRegistrazione && !isPast && (
                <Button asChild size="sm" className="bg-[#059669] hover:bg-[#047857]">
                  <a href={linkRegistrazione} target="_blank" rel="noopener noreferrer">
                    Iscriviti
                    <ExternalLink className="ml-1 h-4 w-4" />
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </Card>
    );
  }

  // Default variant
  return (
    <Card className={`group h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow border-border hover:border-[#4274BE] ${isPast ? 'opacity-75' : ''}`}>
      {featured_image && (
        <Link href={`/eventi/${slug}`} className="block relative aspect-video overflow-hidden">
          <Image
            src={featured_image.medium || featured_image.full}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {/* Date overlay */}
          <div className={`absolute top-3 left-3 px-3 py-2 rounded-lg ${
            isPast ? 'bg-gray-600' : 'bg-[#4274BE]'
          } text-white text-center`}>
            <span className="block text-2xl font-bold leading-none">{day}</span>
            <span className="block text-xs uppercase tracking-wide">{month}</span>
          </div>
        </Link>
      )}

      <CardContent className="flex-1 p-5">
        {!featured_image && (
          <div className={`inline-flex px-3 py-2 rounded-lg ${
            isPast ? 'bg-gray-100 text-gray-600' : 'bg-[#4274BE] text-white'
          } mb-3`}>
            <span className="text-xl font-bold mr-2">{day}</span>
            <span className="text-sm uppercase self-center">{month}</span>
          </div>
        )}

        {isPast && (
          <Badge variant="secondary" className="mb-2 bg-gray-100 text-gray-600">
            Evento passato
          </Badge>
        )}

        <Link href={`/eventi/${slug}`}>
          <h3 className="text-lg font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>

        <div className="space-y-1 mb-3">
          {oraInizio && (
            <p className="flex items-center gap-2 text-sm text-[#7A7A7A]">
              <Clock className="h-4 w-4 text-[#4274BE]" />
              {formatTime(oraInizio)}
              {oraFine && ` - ${formatTime(oraFine)}`}
            </p>
          )}
          {luogo && (
            <p className="flex items-center gap-2 text-sm text-[#7A7A7A]">
              <MapPin className="h-4 w-4 text-[#4274BE]" />
              <span className="line-clamp-1">{luogo}</span>
            </p>
          )}
        </div>

        <p
          className="text-sm text-[#7A7A7A] line-clamp-2"
          dangerouslySetInnerHTML={{ __html: displayExcerpt }}
        />
      </CardContent>

      <CardFooter className="p-5 pt-0 flex gap-2">
        <Button asChild variant="outline" className="flex-1 group/btn hover:bg-[#4274BE] hover:text-white hover:border-[#4274BE]">
          <Link href={`/eventi/${slug}`}>
            Scopri di più
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
        {linkRegistrazione && !isPast && (
          <Button asChild className="bg-[#059669] hover:bg-[#047857]">
            <a href={linkRegistrazione} target="_blank" rel="noopener noreferrer" aria-label="Iscriviti all'evento">
              <ExternalLink className="h-4 w-4" />
            </a>
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

