import { Metadata } from 'next';
import { Breadcrumb } from '@/components/layout/Breadcrumb';
import { CheckCircle } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Accessibilità',
  description: 'Dichiarazione di accessibilità del sito Sviluppo Basilicata.',
};

export default function AccessibilitaPage() {
  return (
    <>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b">
        <div className="container mx-auto px-4">
          <Breadcrumb items={[{ label: 'Accessibilità' }]} />
        </div>
      </div>

      {/* Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-3xl md:text-4xl font-bold text-[#003E58] mb-8">
              Dichiarazione di Accessibilità
            </h1>

            <div className="prose prose-lg max-w-none prose-headings:text-[#003E58] prose-a:text-[#4274BE]">
              <p>
                Sviluppo Basilicata si impegna a garantire l&apos;accessibilità del proprio sito web 
                in conformità alle disposizioni della Legge 4/2004 e s.m.i. e alle Linee Guida 
                sull&apos;accessibilità degli strumenti informatici.
              </p>

              <h2>Stato di conformità</h2>
              <p>
                Questo sito web è parzialmente conforme ai requisiti previsti dalle 
                Web Content Accessibility Guidelines (WCAG) 2.1 livello AA.
              </p>

              <h2>Misure adottate</h2>
              <p>Per garantire l&apos;accessibilità del sito, sono state adottate le seguenti misure:</p>
              
              <ul className="space-y-2">
                {[
                  'Struttura semantica HTML corretta',
                  'Navigazione da tastiera completa',
                  'Contrasto colori adeguato (minimo 4.5:1)',
                  'Testi alternativi per le immagini',
                  'Form con label accessibili',
                  'Skip link per saltare al contenuto principale',
                  'Focus visibile per gli elementi interattivi',
                  'Supporto per screen reader',
                  'Rispetto delle preferenze di riduzione del movimento',
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckCircle className="h-5 w-5 text-[#059669] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <h2>Contenuti non accessibili</h2>
              <p>
                Alcuni contenuti potrebbero non essere pienamente accessibili a causa di:
              </p>
              <ul>
                <li>Documenti PDF non ottimizzati per l&apos;accessibilità</li>
                <li>Contenuti esterni (es. mappe, video) non sotto il nostro controllo</li>
              </ul>

              <h2>Feedback e contatti</h2>
              <p>
                Se riscontri problemi di accessibilità o hai suggerimenti per migliorare 
                l&apos;accessibilità del nostro sito, ti preghiamo di contattarci:
              </p>
              <ul>
                <li>Email: <a href="mailto:accessibilita@sviluppobasilicata.it">accessibilita@sviluppobasilicata.it</a></li>
                <li>Telefono: 0971 000000</li>
              </ul>

              <h2>Procedura di attuazione</h2>
              <p>
                In caso di risposta insoddisfacente o mancata risposta entro 30 giorni dalla 
                notifica, l&apos;utente può inviare una segnalazione al Difensore civico per il 
                digitale, istituito presso l&apos;Agenzia per l&apos;Italia Digitale (AgID).
              </p>

              <h2>Informazioni sulla dichiarazione</h2>
              <p>
                Questa dichiarazione è stata redatta il 1° gennaio 2024 e si basa 
                su un&apos;autovalutazione effettuata direttamente dal soggetto erogatore.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

