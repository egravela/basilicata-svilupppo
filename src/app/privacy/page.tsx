import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Informativa sulla privacy del sito Sviluppo Basilicata.',
};

export default function PrivacyPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
        </div>
      </div>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-[#003E58] mb-8">
              Privacy Policy
            </h1>

            <div className="prose prose-lg max-w-none prose-headings:text-[#003E58] prose-a:text-[#4274BE]">
              <h2>Titolare del trattamento</h2>
              <p>
                Il Titolare del trattamento dei dati è Sviluppo Basilicata, con sede in 
                Via Example, 123 - 85100 Potenza (PZ).
              </p>

              <h2>Tipologia di dati raccolti</h2>
              <p>
                Tra i dati personali raccolti da questo sito web, in modo autonomo o tramite 
                terze parti, ci sono: dati di utilizzo, cookie e dati comunicati dall&apos;utente.
              </p>

              <h2>Finalità del trattamento</h2>
              <p>
                I dati personali dell&apos;utente sono raccolti per le seguenti finalità:
              </p>
              <ul>
                <li>Gestione delle richieste di contatto</li>
                <li>Erogazione dei servizi richiesti</li>
                <li>Adempimento di obblighi di legge</li>
                <li>Analisi statistiche anonime sull&apos;utilizzo del sito</li>
              </ul>

              <h2>Base giuridica del trattamento</h2>
              <p>
                Il trattamento dei dati personali si basa sul consenso dell&apos;utente, 
                sull&apos;esecuzione di un contratto, su obblighi legali o su legittimi interessi 
                del Titolare.
              </p>

              <h2>Conservazione dei dati</h2>
              <p>
                I dati sono trattati e conservati per il tempo richiesto dalle finalità 
                per le quali sono stati raccolti e comunque nel rispetto della normativa vigente.
              </p>

              <h2>Diritti dell&apos;interessato</h2>
              <p>
                L&apos;utente può esercitare i seguenti diritti:
              </p>
              <ul>
                <li>Accesso ai propri dati personali</li>
                <li>Rettifica o cancellazione dei dati</li>
                <li>Limitazione del trattamento</li>
                <li>Opposizione al trattamento</li>
                <li>Portabilità dei dati</li>
                <li>Revoca del consenso</li>
              </ul>

              <h2>Contatti</h2>
              <p>
                Per esercitare i propri diritti o per qualsiasi informazione relativa al 
                trattamento dei dati personali, è possibile contattare il Titolare:
              </p>
              <ul>
                <li>Email: <a href="mailto:privacy@sviluppobasilicata.it">privacy@sviluppobasilicata.it</a></li>
                <li>PEC: <a href="mailto:pec@pec.sviluppobasilicata.it">pec@pec.sviluppobasilicata.it</a></li>
              </ul>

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

