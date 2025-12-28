import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout/Breadcrumb';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'Informativa sui cookie del sito Sviluppo Basilicata.',
};

export default function CookiePage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Cookie Policy' }]} />
        </div>
      </div>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-[#003E58] mb-8">
              Cookie Policy
            </h1>

            <div className="prose prose-lg max-w-none prose-headings:text-[#003E58] prose-a:text-[#4274BE]">
              <h2>Cosa sono i cookie</h2>
              <p>
                I cookie sono piccoli file di testo che i siti web visitati inviano al 
                dispositivo dell&apos;utente, dove vengono memorizzati per essere poi 
                ritrasmessi agli stessi siti alla visita successiva.
              </p>

              <h2>Tipologie di cookie utilizzati</h2>
              
              <h3>Cookie tecnici</h3>
              <p>
                Sono cookie necessari per il corretto funzionamento del sito e non 
                richiedono il consenso dell&apos;utente. Includono:
              </p>
              <ul>
                <li>Cookie di navigazione/sessione</li>
                <li>Cookie di funzionalità</li>
              </ul>

              <h3>Cookie analitici</h3>
              <p>
                Sono utilizzati per raccogliere informazioni statistiche in forma 
                anonima sull&apos;utilizzo del sito.
              </p>

              <h2>Gestione dei cookie</h2>
              <p>
                L&apos;utente può gestire le preferenze relative ai cookie direttamente 
                all&apos;interno del proprio browser e impedire che terze parti possano 
                installarne. Attraverso le preferenze del browser è inoltre possibile 
                eliminare i cookie installati in passato.
              </p>

              <h3>Come disabilitare i cookie</h3>
              <p>
                Di seguito i link alle istruzioni per la gestione dei cookie nei 
                principali browser:
              </p>
              <ul>
                <li>
                  <a href="https://support.google.com/chrome/answer/95647" target="_blank" rel="noopener noreferrer">
                    Google Chrome
                  </a>
                </li>
                <li>
                  <a href="https://support.mozilla.org/it/kb/Gestione%20dei%20cookie" target="_blank" rel="noopener noreferrer">
                    Mozilla Firefox
                  </a>
                </li>
                <li>
                  <a href="https://support.apple.com/it-it/guide/safari/sfri11471/mac" target="_blank" rel="noopener noreferrer">
                    Apple Safari
                  </a>
                </li>
                <li>
                  <a href="https://support.microsoft.com/it-it/microsoft-edge" target="_blank" rel="noopener noreferrer">
                    Microsoft Edge
                  </a>
                </li>
              </ul>

              <h2>Aggiornamenti</h2>
              <p>
                La presente Cookie Policy può essere soggetta a modifiche. Si consiglia 
                di consultare periodicamente questa pagina.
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

