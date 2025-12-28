import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calendar, Euro, ArrowLeft, Download, Mail, Phone, User } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { StatusBadge } from '@/components/ui/status-badge';
import { ProgressBar } from '@/components/ui/progress-bar';
import { DocumentList } from '@/components/ui/document-list';
import { getProgetto, getAllProgettiSlugs } from '@/lib/api/progetti';
import { formatDate } from '@/lib/utils/date';
import { formatCurrency } from '@/lib/utils/format';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllProgettiSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const progetto = await getProgetto(slug);

  if (!progetto) {
    return { title: 'Progetto non trovato' };
  }

  return {
    title: progetto.title,
    description: progetto.excerpt || `Scopri il progetto ${progetto.title}`,
    openGraph: {
      title: progetto.title,
      description: progetto.excerpt,
      type: 'article',
    },
  };
}

export default async function ProgettoDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const progetto = await getProgetto(slug);

  if (!progetto) {
    notFound();
  }

  const {
    title,
    content,
    stato = 'aperto',
    acf,
  } = progetto;

  const dataInizio = acf?.data_inizio;
  const dataScadenza = acf?.data_scadenza;
  const budget = acf?.budget;
  const avanzamento = acf?.stato_avanzamento || 0;
  const contatti = acf?.contatti_riferimento || [];
  const documenti = acf?.documenti_progetto || [];

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Progetti', href: '/progetti' },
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
            <Link href="/progetti">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Torna ai Progetti
            </Link>
          </Button>

          <div className="flex flex-wrap items-start gap-4 mb-4">
            <StatusBadge
              stato={stato}
              size="lg"
              showDays={false}
            />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold mb-6">{title}</h1>

          {/* Progress Bar */}
          <div className="max-w-md">
            <ProgressBar value={avanzamento} size="lg" />
          </div>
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
                  {dataInizio && (
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Data Inizio</p>
                        <p className="font-medium text-[#54595F]">{formatDate(dataInizio)}</p>
                      </div>
                    </div>
                  )}

                  {dataScadenza && (
                    <div className="flex items-start gap-3">
                      <Calendar className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Data Fine Prevista</p>
                        <p className="font-medium text-[#54595F]">{formatDate(dataScadenza)}</p>
                      </div>
                    </div>
                  )}

                  {budget && (
                    <div className="flex items-start gap-3">
                      <Euro className="h-5 w-5 text-[#4274BE] mt-0.5" />
                      <div>
                        <p className="text-sm text-[#7A7A7A]">Budget</p>
                        <p className="font-medium text-[#54595F]">{formatCurrency(budget)}</p>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Contacts */}
              {contatti.length > 0 && (
                <Card>
                  <CardHeader>
                    <CardTitle className="text-[#003E58] flex items-center gap-2">
                      <User className="h-5 w-5" />
                      Contatti
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {contatti.map((contatto, index) => (
                      <div key={index} className="p-3 rounded-lg bg-gray-50">
                        <p className="font-medium text-[#003E58]">{contatto.nome_contatto}</p>
                        {contatto.ruolo && (
                          <p className="text-sm text-[#7A7A7A] mb-2">{contatto.ruolo}</p>
                        )}
                        <div className="space-y-1">
                          {contatto.email && (
                            <a
                              href={`mailto:${contatto.email}`}
                              className="flex items-center gap-2 text-sm text-[#4274BE] hover:underline"
                            >
                              <Mail className="h-4 w-4" />
                              {contatto.email}
                            </a>
                          )}
                          {contatto.telefono && (
                            <a
                              href={`tel:${contatto.telefono}`}
                              className="flex items-center gap-2 text-sm text-[#4274BE] hover:underline"
                            >
                              <Phone className="h-4 w-4" />
                              {contatto.telefono}
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              )}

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

