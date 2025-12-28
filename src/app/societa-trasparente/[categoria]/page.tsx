import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ChevronRight, FolderOpen, ArrowLeft } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { getStrutturaANAC, findSezioneBySlug } from '@/lib/api/trasparenza';

interface PageProps {
  params: Promise<{ categoria: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { categoria } = await params;
  const struttura = await getStrutturaANAC();
  const sezione = findSezioneBySlug(struttura, categoria);

  if (!sezione) {
    return { title: 'Sezione non trovata' };
  }

  return {
    title: `${sezione.name} - Società Trasparente`,
    description: sezione.description || `Sezione ${sezione.name} della Società Trasparente`,
  };
}

export default async function CategoriaPage({ params }: PageProps) {
  const { categoria } = await params;
  const struttura = await getStrutturaANAC();
  const sezione = findSezioneBySlug(struttura, categoria);

  if (!sezione) {
    notFound();
  }

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb
            items={[
              { label: 'Società Trasparente', href: '/societa-trasparente' },
              { label: sezione.name },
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
            <Link href="/societa-trasparente">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Torna alla Società Trasparente
            </Link>
          </Button>

          <h1 className="text-3xl md:text-4xl font-bold mb-4">{sezione.name}</h1>
          {sezione.description && (
            <p className="text-lg text-white/90 max-w-2xl">{sezione.description}</p>
          )}
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          {sezione.children.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {sezione.children.map((child) => (
                <Link
                  key={child.id}
                  href={`/societa-trasparente/${sezione.slug}/${child.slug}`}
                >
                  <Card className="group h-full hover:shadow-lg transition-shadow border-border hover:border-[#4274BE]">
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <div className="p-2 rounded-lg bg-[#6EC1E4]/10 text-[#4274BE] group-hover:bg-[#4274BE] group-hover:text-white transition-colors">
                          <FolderOpen className="h-5 w-5" />
                        </div>
                        <div className="flex-1">
                          <h2 className="font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors mb-1">
                            {child.name}
                          </h2>
                          {child.count > 0 && (
                            <p className="text-sm text-[#7A7A7A]">
                              {child.count} documento{child.count !== 1 ? 'i' : ''}
                            </p>
                          )}
                        </div>
                        <ChevronRight className="h-5 w-5 text-[#7A7A7A] group-hover:text-[#4274BE] transition-colors" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-[#7A7A7A]">
                Questa sezione non contiene sotto-sezioni.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

