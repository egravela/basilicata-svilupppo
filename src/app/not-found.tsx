import Link from 'next/link';
import { Home, Search, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* 404 Number */}
        <div className="relative mb-8">
          <span className="text-[180px] font-bold text-gray-100 leading-none select-none">
            404
          </span>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="p-4 rounded-full bg-[#6EC1E4]/10">
              <Search className="h-16 w-16 text-[#4274BE]" />
            </div>
          </div>
        </div>

        <h1 className="text-3xl font-bold text-[#003E58] mb-4">
          Pagina non trovata
        </h1>
        
        <p className="text-[#7A7A7A] mb-8">
          La pagina che stai cercando non esiste o è stata spostata.
          Controlla l&apos;indirizzo o torna alla homepage.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button asChild className="bg-[#4274BE] hover:bg-[#003E58]">
            <Link href="/">
              <Home className="h-4 w-4 mr-2" />
              Torna alla Home
            </Link>
          </Button>
          <Button asChild variant="outline">
            <Link href="/ricerca">
              <Search className="h-4 w-4 mr-2" />
              Cerca nel sito
            </Link>
          </Button>
        </div>

        <Button
          asChild
          variant="ghost"
          className="mt-6 text-[#7A7A7A]"
        >
          <Link href="javascript:history.back()">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Torna indietro
          </Link>
        </Button>
      </div>
    </div>
  );
}

