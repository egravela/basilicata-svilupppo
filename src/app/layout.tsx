import type { Metadata, Viewport } from 'next';
import { Titillium_Web } from 'next/font/google';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

const titilliumWeb = Titillium_Web({
  subsets: ['latin'],
  weight: ['300', '400', '600', '700'],
  variable: '--font-titillium',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#003E58',
};

export const metadata: Metadata = {
  title: {
    default: 'Sviluppo Basilicata - Ente Strumentale Regione Basilicata',
    template: '%s | Sviluppo Basilicata',
  },
  description:
    'Sviluppo Basilicata è l\'ente strumentale della Regione Basilicata che supporta la crescita del territorio attraverso incentivi, progetti e servizi per imprese, enti e cittadini.',
  keywords: [
    'Sviluppo Basilicata',
    'Regione Basilicata',
    'incentivi',
    'bandi',
    'progetti',
    'finanziamenti',
    'imprese',
    'Potenza',
    'Matera',
  ],
  authors: [{ name: 'Sviluppo Basilicata' }],
  creator: 'Sviluppo Basilicata',
  publisher: 'Sviluppo Basilicata',
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: 'website',
    locale: 'it_IT',
    url: 'https://sviluppobasilicata.it',
    siteName: 'Sviluppo Basilicata',
    title: 'Sviluppo Basilicata - Ente Strumentale Regione Basilicata',
    description:
      'Sviluppo Basilicata è l\'ente strumentale della Regione Basilicata che supporta la crescita del territorio.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Sviluppo Basilicata',
    description: 'Ente strumentale della Regione Basilicata',
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body className={`${titilliumWeb.variable} antialiased min-h-screen flex flex-col`}>
        <Header />
        <main id="main-content" className="flex-1" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
