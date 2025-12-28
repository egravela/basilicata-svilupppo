import Link from 'next/link';
import Image from 'next/image';
import { Mail, Phone, MapPin, ExternalLink } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#003E58] text-white" role="contentinfo">
      {/* Main Footer Content */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Column 1: Contatti */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#6EC1E4]">
              Contatti e indirizzi
            </h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-[#6EC1E4]" />
                <span>
                  Via Example, 123<br />
                  85100 Potenza PZ
                </span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0 text-[#6EC1E4]" />
                <a
                  href="tel:+390971000000"
                  className="hover:text-[#6EC1E4] transition-colors"
                >
                  Tel. 0971 000000
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-[#6EC1E4]" />
                <a
                  href="mailto:info@sviluppobasilicata.it"
                  className="hover:text-[#6EC1E4] transition-colors break-all"
                >
                  info@sviluppobasilicata.it
                </a>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="font-medium mb-2">PEC</h4>
              <a
                href="mailto:pec@pec.sviluppobasilicata.it"
                className="text-sm text-gray-300 hover:text-[#6EC1E4] transition-colors break-all"
              >
                pec@pec.sviluppobasilicata.it
              </a>
            </div>
          </div>

          {/* Column 2: Links Istituzionali */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#6EC1E4]">
              Sezioni
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/incentivi"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Incentivi
                </Link>
              </li>
              <li>
                <Link
                  href="/progetti"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Progetti
                </Link>
              </li>
              <li>
                <Link
                  href="/news"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  News
                </Link>
              </li>
              <li>
                <Link
                  href="/eventi"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Eventi
                </Link>
              </li>
              <li>
                <Link
                  href="/societa-trasparente"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Società Trasparente
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="font-medium mb-2">Link Esterni</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="https://www.regione.basilicata.it"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gray-300 hover:text-[#6EC1E4] transition-colors"
                  >
                    Regione Basilicata
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </li>
              </ul>
            </div>
          </div>

          {/* Column 3: Link Utili */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-[#6EC1E4]">
              Link utili
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/accessibilita"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Accessibilità
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/note-legali"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Note legali
                </Link>
              </li>
              <li>
                <Link
                  href="/contatti"
                  className="text-gray-300 hover:text-[#6EC1E4] transition-colors"
                >
                  Contatti
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Logo & Info */}
          <div className="flex flex-col items-center lg:items-end">
            <Image
              src="/logo-white.png"
              alt="Sviluppo Basilicata"
              width={160}
              height={80}
              className="h-20 mb-4"
              style={{ width: 'auto', height: 'auto' }}
            />
            <p className="text-sm text-gray-400 text-center lg:text-right">
              Ente strumentale della<br />
              Regione Basilicata
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#4274BE]/30">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-400">
            <p>
              © {currentYear} Sviluppo Basilicata. Tutti i diritti riservati.
            </p>
            <p>
              C.F. / P.IVA: 00000000000
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

