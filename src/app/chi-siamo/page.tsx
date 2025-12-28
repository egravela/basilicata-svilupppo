import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Target, Users, Lightbulb, Shield } from 'lucide-react';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

export const metadata: Metadata = {
  title: 'Chi Siamo',
  description: 'Scopri la missione, la visione e i valori di Sviluppo Basilicata, ente strumentale della Regione Basilicata.',
};

const values = [
  {
    icon: Target,
    title: 'Missione',
    description: 'Promuovere lo sviluppo economico e sociale della Basilicata attraverso la gestione efficace di incentivi e progetti.',
  },
  {
    icon: Lightbulb,
    title: 'Innovazione',
    description: 'Utilizziamo strumenti e metodologie innovative per massimizzare l\'impatto delle nostre iniziative sul territorio.',
  },
  {
    icon: Users,
    title: 'Collaborazione',
    description: 'Lavoriamo in sinergia con imprese, enti locali e cittadini per costruire un futuro migliore per la nostra regione.',
  },
  {
    icon: Shield,
    title: 'Trasparenza',
    description: 'Operiamo con la massima trasparenza, garantendo accesso alle informazioni e rendicontazione delle attività.',
  },
];

export default function ChiSiamoPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Chi Siamo' }]} />
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-r from-[#003E58] to-[#4274BE] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h1 className="text-3xl md:text-5xl font-bold mb-6">Chi Siamo</h1>
            <p className="text-xl text-white/90 leading-relaxed">
              Sviluppo Basilicata è l&apos;ente strumentale della Regione Basilicata dedicato
              alla promozione dello sviluppo economico e sociale del territorio lucano.
            </p>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-[#003E58] mb-6">
                La nostra missione
              </h2>
              <div className="prose prose-lg text-[#54595F]">
                <p>
                  Sviluppo Basilicata nasce con l&apos;obiettivo di supportare la crescita
                  del territorio lucano attraverso la gestione efficace di programmi di
                  incentivazione, progetti di sviluppo e servizi per le imprese.
                </p>
                <p>
                  Operiamo come ponte tra le istituzioni regionali e il tessuto economico
                  e sociale della Basilicata, facilitando l&apos;accesso a opportunità di
                  finanziamento e supportando l&apos;implementazione di progetti strategici.
                </p>
                <p>
                  Il nostro impegno è rivolto a imprese, enti locali, associazioni e
                  cittadini, con l&apos;obiettivo comune di costruire una Basilicata più
                  competitiva, innovativa e sostenibile.
                </p>
              </div>
            </div>
            <div className="relative aspect-video rounded-xl overflow-hidden bg-gray-100">
              <Image
                src="/logo.png"
                alt="Sviluppo Basilicata"
                fill
                className="object-contain p-12"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl font-bold text-[#003E58] text-center mb-12">
            I nostri valori
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value) => (
              <Card key={value.title} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="pt-8 pb-6">
                  <div className="inline-flex p-4 rounded-full bg-[#6EC1E4]/10 text-[#4274BE] mb-4">
                    <value.icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-[#003E58] mb-3">
                    {value.title}
                  </h3>
                  <p className="text-[#7A7A7A]">
                    {value.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-[#003E58] to-[#4274BE] rounded-2xl p-8 md:p-12 text-white text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">
              Vuoi saperne di più?
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8">
              Scopri gli incentivi disponibili, i nostri progetti in corso o contattaci
              per qualsiasi informazione.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                asChild
                size="lg"
                className="bg-[#6EC1E4] hover:bg-white text-[#003E58] font-semibold"
              >
                <Link href="/incentivi">
                  Scopri gli Incentivi
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-white/50 text-white hover:bg-white/10"
              >
                <Link href="/contatti">
                  Contattaci
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

