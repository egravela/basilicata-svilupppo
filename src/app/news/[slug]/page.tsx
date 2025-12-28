import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, ArrowLeft, Share2 } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/button';
import { getNewsItem, getAllNewsSlugs } from '@/lib/api/news';
import { formatDate } from '@/lib/utils/date';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllNewsSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const news = await getNewsItem(slug);

  if (!news) {
    return { title: 'News non trovata' };
  }

  return {
    title: news.title,
    description: news.excerpt || `Leggi la news: ${news.title}`,
    openGraph: {
      title: news.title,
      description: news.excerpt,
      type: 'article',
      publishedTime: news.date,
      images: news.featured_image?.large ? [news.featured_image.large] : [],
    },
  };
}

export default async function NewsDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const news = await getNewsItem(slug);

  if (!news) {
    notFound();
  }

  const { title, content, date, featured_image } = news;

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'News', href: '/news' },
              { label: title },
            ]}
          />
        </div>
      </div>

      {/* Article */}
      <article className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            {/* Back Link */}
            <Button
              asChild
              variant="ghost"
              className="mb-6 text-[#7A7A7A] hover:text-[#4274BE]"
            >
              <Link href="/news">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Torna alle News
              </Link>
            </Button>

            {/* Header */}
            <header className="mb-8">
              <div className="flex items-center gap-4 text-[#7A7A7A] mb-4">
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4" />
                  <time dateTime={date}>{formatDate(date)}</time>
                </div>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-[#003E58] mb-6">
                {title}
              </h1>

              {/* Share */}
              <div className="flex items-center gap-4">
                <span className="text-sm text-[#7A7A7A]">Condividi:</span>
                <Button variant="outline" size="sm" asChild>
                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== 'undefined' ? window.location.href : '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Share2 className="h-4 w-4 mr-1" />
                    Facebook
                  </a>
                </Button>
              </div>
            </header>

            {/* Featured Image */}
            {featured_image && (
              <div className="relative aspect-video rounded-xl overflow-hidden mb-8">
                <Image
                  src={featured_image.large || featured_image.full}
                  alt={title}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
            )}

            {/* Content */}
            <div
              className="prose prose-lg max-w-none prose-headings:text-[#003E58] prose-a:text-[#4274BE] prose-img:rounded-xl"
              dangerouslySetInnerHTML={{ __html: content }}
            />
          </div>
        </div>
      </article>
    </>
  );
}

