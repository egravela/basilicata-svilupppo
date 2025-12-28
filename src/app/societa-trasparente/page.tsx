import { Metadata } from 'next';
import Link from 'next/link';
import { ChevronRight, FileText, FolderOpen } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Card, CardContent } from '@/components/ui/card';
import { getStrutturaANAC } from '@/lib/api/trasparenza';

export const metadata: Metadata = {
  title: 'Società Trasparente',
  description: 'Sezione dedicata alla trasparenza amministrativa secondo le disposizioni normative ANAC.',
};

export const revalidate = 60;

export default async function SocietaTrasparentePage() {
  const struttura = await getStrutturaANAC();

  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Società Trasparente' }]} />
        </div>
      </div>

      {/* Page Header */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">Società Trasparente</h1>
          <p className="text-lg text-white/90 max-w-2xl">
            Sezione dedicata alla trasparenza amministrativa, in conformità alle disposizioni
            normative previste dal D.Lgs. 33/2013 e dalle delibere ANAC.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {struttura.map((sezione) => (
              <Card
                key={sezione.id}
                className="group hover:shadow-lg transition-shadow border-border hover:border-[#4274BE]"
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-[#6EC1E4]/10 text-[#4274BE] group-hover:bg-[#4274BE] group-hover:text-white transition-colors">
                      <FolderOpen className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <Link
                        href={`/societa-trasparente/${sezione.slug}`}
                        className="block"
                      >
                        <h2 className="text-lg font-semibold text-[#003E58] group-hover:text-[#4274BE] transition-colors mb-2">
                          {sezione.name}
                        </h2>
                      </Link>
                      
                      {sezione.description && (
                        <p className="text-sm text-[#7A7A7A] line-clamp-2 mb-3">
                          {sezione.description}
                        </p>
                      )}

                      {/* Children preview */}
                      {sezione.children.length > 0 && (
                        <ul className="space-y-1 mb-3">
                          {sezione.children.slice(0, 3).map((child) => (
                            <li key={child.id}>
                              <Link
                                href={`/societa-trasparente/${sezione.slug}/${child.slug}`}
                                className="flex items-center gap-1 text-sm text-[#54595F] hover:text-[#4274BE] transition-colors"
                              >
                                <ChevronRight className="h-3 w-3" />
                                <span className="truncate">{child.name}</span>
                                {child.count > 0 && (
                                  <span className="text-xs text-[#7A7A7A]">({child.count})</span>
                                )}
                              </Link>
                            </li>
                          ))}
                          {sezione.children.length > 3 && (
                            <li className="text-sm text-[#7A7A7A] pl-4">
                              +{sezione.children.length - 3} altre sezioni
                            </li>
                          )}
                        </ul>
                      )}

                      <Link
                        href={`/societa-trasparente/${sezione.slug}`}
                        className="inline-flex items-center text-sm font-medium text-[#4274BE] hover:text-[#003E58]"
                      >
                        Esplora sezione
                        <ChevronRight className="h-4 w-4 ml-1" />
                      </Link>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {struttura.length === 0 && (
            <div className="text-center py-16">
              <FileText className="h-12 w-12 mx-auto text-[#7A7A7A] mb-4" />
              <h2 className="text-xl font-semibold text-[#54595F] mb-2">
                Sezione in aggiornamento
              </h2>
              <p className="text-[#7A7A7A]">
                I contenuti di questa sezione sono in fase di pubblicazione.
              </p>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

