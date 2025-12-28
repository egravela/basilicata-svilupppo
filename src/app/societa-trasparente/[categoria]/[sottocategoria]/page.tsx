import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, FileText, Download, Calendar, ExternalLink } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Pagination } from '@/components/ui/pagination';
import { FilterBar } from '@/components/ui/filter-bar';
import { EmptyState } from '@/components/ui/empty-state';
import { getStrutturaANAC, findSottoSezioneBySlug, getDocumentiSezione } from '@/lib/api/trasparenza';
import { getArchiveYears } from '@/lib/api/homepage';
import { formatDate } from '@/lib/utils/date';
import type { DocumentoTrasparenza } from '@/lib/types';

interface PageProps {
  params: Promise<{ categoria: string; sottocategoria: string }>;
  searchParams: Promise<{ page?: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categoria, sottocategoria } = await params;
  const struttura = await getStrutturaANAC();
  const result = findSottoSezioneBySlug(struttura, categoria, sottocategoria);

  if (!result) {
    return { title: 'Sezione non trovata' };
  }

  return {
    title: `${result.child.name} - Società Trasparente`,
    description: `Documenti della sezione ${result.child.name}`,
  };
}

export default async function SottocategoriaPage({ params, searchParams }: PageProps) {
  const { categoria, sottocategoria } = await params;
  const { page: pageParam } = await searchParams;
  const currentPage = parseInt(pageParam || '1');

  const struttura = await getStrutturaANAC();
  const result = findSottoSezioneBySlug(struttura, categoria, sottocategoria);

  if (!result) {
    notFound();
  }

  const { parent, child } = result;
  const { data: documenti, total, totalPages } = await getDocumentiSezione(sottocategoria, currentPage, 20);
  const years = await getArchiveYears();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Società Trasparente', href: '/societa-trasparente' },
              { label: parent.name, href: `/societa-trasparente/${parent.slug}` },
              { label: child.name },
            ]}
          />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <Button
            asChild
            variant="ghost"
            className="mb-4 text-white/80 hover:text-white hover:bg-white/10"
          >
            <Link href={`/societa-trasparente/${parent.slug}`}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Torna a {parent.name}
            </Link>
          </Button>

          <h1 className="text-3xl md:text-4xl font-bold">{child.name}</h1>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4 space-y-8">
          {/* Filters */}
          <FilterBar years={years} showSearch />

          {/* Documents */}
          {documenti.length > 0 ? (
            <>
              <div className="space-y-4">
                {documenti.map((doc: DocumentoTrasparenza) => (
                  <DocumentoCard key={doc.id} documento={doc} />
                ))}
              </div>

              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                totalItems={total}
              />
            </>
          ) : (
            <EmptyState
              title="Nessun documento"
              description="Non sono presenti documenti in questa sezione."
              icon="file"
            />
          )}
        </div>
      </section>
    </>
  );
}

function DocumentoCard({ documento }: { documento: DocumentoTrasparenza }) {
  const { title, acf } = documento;
  const descrizione = acf?.descrizione_documento;
  const dataDocumento = acf?.data_documento;
  const numeroAtto = acf?.numero_atto;
  const filePrincipale = acf?.file_principale;
  const allegati = acf?.allegati || [];
  const linkCorrelati = acf?.link_correlati || [];

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-start gap-4">
          {/* Icon */}
          <div className="shrink-0 p-3 rounded-xl bg-[#6EC1E4]/10 text-[#4274BE]">
            <FileText className="h-6 w-6" />
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <h3 className="text-lg font-semibold text-[#003E58] mb-2">{title}</h3>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 text-sm text-[#7A7A7A] mb-3">
              {dataDocumento && (
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {formatDate(dataDocumento)}
                </span>
              )}
              {numeroAtto && (
                <span className="font-medium text-[#54595F]">{numeroAtto}</span>
              )}
            </div>

            {descrizione && (
              <p className="text-[#7A7A7A] text-sm mb-4">{descrizione}</p>
            )}

            {/* Actions */}
            <div className="flex flex-wrap gap-2">
              {filePrincipale && (
                <Button asChild size="sm" className="bg-[#4274BE] hover:bg-[#003E58]">
                  <a href={filePrincipale.url} target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4 mr-1" />
                    Scarica
                  </a>
                </Button>
              )}

              {allegati.map((allegato, index) => (
                <Button key={index} asChild variant="outline" size="sm">
                  <a href={allegato.file_allegato?.url} target="_blank" rel="noopener noreferrer">
                    <Download className="h-4 w-4 mr-1" />
                    {allegato.titolo_allegato || `Allegato ${index + 1}`}
                  </a>
                </Button>
              ))}

              {linkCorrelati.map((link, index) => (
                <Button key={index} asChild variant="ghost" size="sm">
                  <a href={link.url_link} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-1" />
                    {link.titolo_link}
                  </a>
                </Button>
              ))}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

