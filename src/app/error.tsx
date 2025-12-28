'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AlertTriangle, RefreshCw, Home } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application error:', error);
  }, [error]);

  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="inline-flex p-4 rounded-full bg-red-100 text-red-600 mb-6">
          <AlertTriangle className="h-12 w-12" />
        </div>

        <h1 className="text-3xl font-bold text-[#003E58] mb-4">
          Si è verificato un errore
        </h1>
        
        <p className="text-[#7A7A7A] mb-8">
          Ci scusiamo per l&apos;inconveniente. Si è verificato un errore durante
          il caricamento della pagina. Prova a ricaricare o torna alla homepage.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            onClick={reset}
            className="bg-[#4274BE] hover:bg-[#003E58]"
          >
            <RefreshCw className="h-4 w-4 mr-2" />
            Riprova
          </Button>
          <Button asChild variant="outline">
            <Link href="/">
              <Home className="h-4 w-4 mr-2" />
              Torna alla Home
            </Link>
          </Button>
        </div>

        {process.env.NODE_ENV === 'development' && error.message && (
          <div className="mt-8 p-4 bg-gray-100 rounded-lg text-left">
            <p className="text-sm font-mono text-red-600 break-all">
              {error.message}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

