import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Users, Euro, ArrowLeft, Download, ExternalLink } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge, CountdownBadge } from '@/components/ui/status-badge';
import { DocumentList, LinkList } from '@/components/ui/document-list';
import { getIncentivo, getAllIncentiviSlugs } from '@/lib/api/incentivi';
import { formatDate, getDaysRemaining } from '@/lib/utils/date';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllIncentiviSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const incentivo = await getIncentivo(slug);

  if (!incentivo) {
    return { title: 'Incentivo non trovato' };
  }

  return {
    title: incentivo.title,
    description: incentivo.excerpt || `Scopri l'incentivo ${incentivo.title}`,
    openGraph: {
      title: incentivo.title,
      description: incentivo.excerpt,
      type: 'article',
    },
  };
}

export default async function IncentivoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const incentivo = await getIncentivo(slug);

  if (!incentivo) {
    notFound();
  }

  const {
    title,
    content,
    stato = 'aperto',
    acf,
  } = incentivo;

  const dataApertura = acf?.data_apertura;
  const dataScadenza = acf?.data_scadenza;
  const importo = acf?.importo_disponibile;
  const destinatari = acf?.destinatari;
  const documenti = acf?.documenti_allegati || [];
  const links = acf?.link_esterni || [];

  const giorniRimanenti = dataScadenza ? getDaysRemaining(dataScadenza) : null;

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Incentivi', href: '/incentivi' },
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
            <Link href="/incentivi">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Torna agli Incentivi
            </Link>
          </Button>

          <div className="flex flex-wrap items-start gap-4 mb-4">
            <StatusBadge
              stato={stato}
              giorni_rimanenti={giorniRimanenti}
              size="lg"
              showDays={false}
            />
            {stato === 'aperto' && giorniRimanenti !== null && (
              <CountdownBadge days={giorniRimanenti} size="lg" />
            )}
          </div>

          <h1 className="text-3xl md:text-4xl font-bold">{title}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              <div
                className="prose prose-lg max-w-none prose-headings:text-[#003E58] prose-a:text-[#4274BE]"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Info Card */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-[#003E58]">Informazioni</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {dataApertura && (
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Data Apertura</p>
                        <p className="font-medium text-[#54595F]">{formatDate(dataApertura)}</p>
                      </div>
                    </div>
                  )}

                  {dataScadenza && (
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Data Scadenza</p>
                        <p className="font-medium text-[#54595F]">{formatDate(dataScadenza)}</p>
                      </div>
                    </div>
                  )}

                  {importo && (
                    <div className="flex items-start gap-3">
                      <Euro className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Importo Disponibile</p>
                        <p className="font-medium text-[#54595F]">{importo}</p>
                      </div>
                    </div>
                  )}

                  {destinatari && (
                    <div className="flex items-start gap-3">
                      <Users className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Destinatari</p>
                        <p className="font-medium text-[#54595F]">{destinatari}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Documents */}
              {documenti.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[#003E58] flex items-center gap-2">
                      <Download className="h-5 w-5" />
                      Documenti
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <DocumentList
                      documents={documenti.map((d) => ({
                        titolo: d.titolo_documento,
                        url: d.file?.url || '',
                        filename: d.file?.filename,
                        filesize: d.file?.filesize,
                      }))}
                    />
                  </CardContent>
                </Card>
              )}

              {/* External Links */}
              {links.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[#003E58] flex items-center gap-2">
                      <ExternalLink className="h-5 w-5" />
                      Link Utili
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <LinkList
                      links={links.map((l) => ({
                        titolo: l.titolo_link,
                        url: l.url,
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

