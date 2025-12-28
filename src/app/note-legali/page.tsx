import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata: Metadata = {
  title: 'Note Legali',
  description: 'Note legali e condizioni d\'uso del sito Sviluppo Basilicata.',
};

export default function NoteLegaliPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Note Legali' }]} />
        </div>
      </div>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-[#003E58] mb-8">
              Note Legali
            </h1>

            <div className="prose prose-lg max-w-none prose-headings:text-[#003E58] prose-a:text-[#4274BE]">
              <h2>Proprietà del sito</h2>
              <p>
                Il presente sito web è di proprietà di Sviluppo Basilicata, ente strumentale 
                della Regione Basilicata.
              </p>
              <p>
                <strong>Sede legale:</strong> Via Example, 123 - 85100 Potenza (PZ)<br />
                <strong>C.F. / P.IVA:</strong> 00000000000<br />
                <strong>PEC:</strong> pec@pec.sviluppobasilicata.it
              </p>

              <h2>Condizioni d&apos;uso</h2>
              <p>
                L&apos;accesso e la navigazione di questo sito web comportano l&apos;accettazione 
                delle presenti condizioni d&apos;uso. Sviluppo Basilicata si riserva il diritto 
                di modificare in qualsiasi momento le presenti condizioni.
              </p>

              <h2>Proprietà intellettuale</h2>
              <p>
                Tutti i contenuti del sito (testi, immagini, grafica, loghi, icone, ecc.) 
                sono di proprietà di Sviluppo Basilicata o dei rispettivi aventi diritto 
                e sono protetti dalle leggi italiane e internazionali sul diritto d&apos;autore 
                e sulla proprietà intellettuale.
              </p>
              <p>
                È vietata la riproduzione, anche parziale, dei contenuti senza 
                autorizzazione scritta.
              </p>

              <h2>Esclusione di responsabilità</h2>
              <p>
                Sviluppo Basilicata si impegna a mantenere accurate e aggiornate le 
                informazioni presenti sul sito, tuttavia non garantisce la completezza 
                e l&apos;accuratezza delle stesse.
              </p>
              <p>
                Sviluppo Basilicata non è responsabile per eventuali danni derivanti 
                dall&apos;utilizzo delle informazioni contenute nel sito.
              </p>

              <h2>Link esterni</h2>
              <p>
                Il sito può contenere link a siti web esterni. Sviluppo Basilicata non 
                è responsabile dei contenuti e delle politiche privacy dei siti collegati.
              </p>

              <h2>Legge applicabile e foro competente</h2>
              <p>
                Le presenti condizioni sono regolate dalla legge italiana. Per qualsiasi 
                controversia sarà competente il Foro di Potenza.
              </p>

              <p className="text-sm text-[#7A7A7A] mt-8">
                Ultimo aggiornamento: Gennaio 2024
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

