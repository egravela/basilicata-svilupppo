import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, MapPin, ArrowLeft, ExternalLink, Download } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { DocumentList } from '@/components/ui/document-list';
import { getEvento, getAllEventiSlugs } from '@/lib/api/eventi';
import { formatDate, formatTime, isPastDate, getEventDateParts } from '@/lib/utils/date';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllEventiSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const evento = await getEvento(slug);

  if (!evento) {
    return { title: 'Evento non trovato' };
  }

  return {
    title: evento.title,
    description: evento.excerpt || `Scopri l'evento: ${evento.title}`,
    openGraph: {
      title: evento.title,
      description: evento.excerpt,
      type: 'article',
    },
  };
}

export default async function EventoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const evento = await getEvento(slug);

  if (!evento) {
    notFound();
  }

  const { title, content, featured_image, acf } = evento;

  const dataEvento = acf?.data_evento;
  const oraInizio = acf?.ora_inizio;
  const oraFine = acf?.ora_fine;
  const luogo = acf?.luogo_evento;
  const indirizzo = acf?.indirizzo;
  const mappaUrl = acf?.mappa_url;
  const linkRegistrazione = acf?.link_registrazione;
  const documenti = acf?.documenti_evento || [];

  const isPast = dataEvento ? isPastDate(dataEvento) : false;
  const { day, month } = dataEvento ? getEventDateParts(dataEvento) : { day: '--', month: '---' };

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Eventi', href: '/eventi' },
              { label: title },
            ]}
          />
        </div>
      </div>

      {/* Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <Button
            asChild
            variant="ghost"
            className="mb-4 text-white/80 hover:text-white hover:bg-white/10"
          >
            <Link href="/eventi">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Torna agli Eventi
            </Link>
          </Button>

          <div className="flex flex-wrap items-start gap-6">
            {/* Date Box */}
            <div className={`shrink-0 px-6 py-4 rounded-xl text-center ${
              isPast ? 'bg-white/20' : 'bg-[#6EC1E4]'
            }`}>
              <span className="block text-4xl font-bold leading-none text-[#003E58]">{day}</span>
              <span className="block text-sm uppercase tracking-wide text-[#003E58]">{month}</span>
            </div>

            <div className="flex-1">
              {isPast && (
                <Badge className="mb-2 bg-white/20 text-white">Evento passato</Badge>
              )}
              <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Featured Image */}
              {featured_image && (
                <div className="relative aspect-video rounded-xl overflow-hidden mb-8">
                  <Image
                    src={featured_image.large || featured_image.full}
                    alt={title}
                    fill
                    className="object-cover"
                  />
                </div>
              )}

              <div
                className="prose prose-lg max-w-none prose-headings:text-[#003E58] prose-a:text-[#4274BE]"
                dangerouslySetInnerHTML={{ __html: content }}
              />

              {/* Map Embed */}
              {mappaUrl && (
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-[#003E58] mb-4">Dove si svolge</h3>
                  <div className="aspect-video rounded-xl overflow-hidden border">
                    <iframe
                      src={mappaUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Mappa evento"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Info Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#003E58]">Dettagli Evento</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {dataEvento && (
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Data</p>
                        <p className="font-medium text-[#54595F]">{formatDate(dataEvento)}</p>
                      </div>
                    </div>
                  )}

                  {oraInizio && (
                    <div className="flex items-start gap-3">
                      <Clock className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Orario</p>
                        <p className="font-medium text-[#54595F]">
                          {formatTime(oraInizio)}
                          {oraFine && ` - ${formatTime(oraFine)}`}
                        </p>
                      </div>
                    </div>
                  )}

                  {(luogo || indirizzo) && (
                    <div className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Luogo</p>
                        {luogo && <p className="font-medium text-[#54595F]">{luogo}</p>}
                        {indirizzo && <p className="text-sm text-[#7A7A7A]">{indirizzo}</p>}
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Registration CTA */}
              {linkRegistrazione && !isPast && (
                <Card className="bg-[#059669] border-[#059669] text-white">
                  <CardContent className="p-6">
                    <h3 className="font-semibold text-lg mb-2">Partecipa all&apos;evento</h3>
                    <p className="text-white/90 text-sm mb-4">
                      Registrati ora per partecipare a questo evento.
                    </p>
                    <Button asChild className="w-full bg-white text-[#059669] hover:bg-gray-100">
                      <a href={linkRegistrazione} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Iscriviti
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              )}

              {/* Documents */}
              {documenti.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[#003E58] flex items-center gap-2">
                      <Download className="h-5 w-5" />
                      Materiali
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <DocumentList
                      documents={documenti.map((d) => ({
                        titolo: d.titolo_documento,
                        url: d.file?.url || '',
                      }))}
                    />
                  </CardContent>
                </Card>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

