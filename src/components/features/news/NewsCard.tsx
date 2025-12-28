import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { formatDate, getRelativeTime } from '@/lib/utils/date';
import { generateExcerpt } from '@/lib/utils/format';
import type { News } from '@/lib/types';

interface NewsCardProps {
  news: News;
  variant?: 'default' | 'horizontal' | 'compact';
}

export function NewsCard({ news, variant = 'default' }: NewsCardProps) {
  const { title, slug, excerpt, content, date, featured_image } = news;

  const displayExcerpt = excerpt || generateExcerpt(content, 120);

  if (variant === 'compact') {
    return (
      <Link
        href={`/news/${slug}`}
        className="group flex items-start gap-4 p-4 rounded-lg hover:bg-[#6EC1E4]/5 transition-colors"
      >
        {featured_image && (
          <div className="relative w-20 h-20 shrink-0 rounded-lg overflow-hidden">
            <Image
              src={featured_image.thumbnail || featured_image.medium}
              alt={title}
              fill
              className="object-cover"
            />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-2 mb-1">
            {title}
          </h3>
          <p className="text-sm text-[#7A7A7A]">{getRelativeTime(date)}</p>
        </div>
      </Link>
    );
  }

  if (variant === 'horizontal') {
    return (
      <Card className="group overflow-hidden hover:shadow-lg transition-shadow border-border hover:border-[#4274BE]">
        <div className="flex flex-col sm:flex-row">
          {featured_image && (
            <Link href={`/news/${slug}`} className="relative w-full sm:w-48 aspect-video sm:aspect-square shrink-0 overflow-hidden">
              <Image
                src={featured_image.medium || featured_image.full}
                alt={title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
            </Link>
          )}
          <div className="flex-1 p-5 flex flex-col">
            <div className="flex items-center gap-2 text-sm text-[#7A7A7A] mb-2">
              <Calendar className="h-4 w-4" />
              <time dateTime={date}>{formatDate(date)}</time>
            </div>
            <Link href={`/news/${slug}`}>
              <h3 className="text-lg font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-2 mb-2">
                {title}
              </h3>
            </Link>
            <p
              className="text-sm text-[#7A7A7A] line-clamp-2 flex-1"
              dangerouslySetInnerHTML={{ __html: displayExcerpt }}
            />
            <div className="mt-4">
              <Link
                href={`/news/${slug}`}
                className="inline-flex items-center text-[#4274BE] hover:text-[#003E58] font-medium text-sm"
              >
                Leggi tutto
                <ArrowRight className="ml-1 h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </Card>
    );
  }

  // Default variant
  return (
    <Card className="group h-full flex flex-col overflow-hidden hover:shadow-lg transition-shadow border-border hover:border-[#4274BE]">
      {featured_image && (
        <Link href={`/news/${slug}`} className="block relative aspect-video overflow-hidden">
          <Image
            src={featured_image.medium || featured_image.full}
            alt={title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        </Link>
      )}

      <CardContent className="flex-1 p-5">
        <div className="flex items-center gap-2 text-sm text-[#7A7A7A] mb-3">
          <Calendar className="h-4 w-4" />
          <time dateTime={date}>{formatDate(date)}</time>
        </div>

        <Link href={`/news/${slug}`}>
          <h3 className="text-lg font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors line-clamp-2 mb-2">
            {title}
          </h3>
        </Link>

        <p
          className="text-sm text-[#7A7A7A] line-clamp-3"
          dangerouslySetInnerHTML={{ __html: displayExcerpt }}
        />
      </CardContent>

      <CardFooter className="p-5 pt-0">
        <Button asChild variant="outline" className="w-full group/btn hover:bg-[#4274BE] hover:text-white hover:border-[#4274BE]">
          <Link href={`/news/${slug}`}>
            Leggi tutto
            <ArrowRight className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </Button>
      </CardFooter>
    </Card>
  );
}

