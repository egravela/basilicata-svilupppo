import { Metadata } from 'next';
import { HeroSection, IncentiviWidget, ProgettiWidget, NewsEventiWidget } from '@/components/features/home';
import { KPISection } from '@/components/ui/kpi-counter';
import { getHomepageData } from '@/lib/api/homepage';
import type { Incentivo, Progetto, News, Evento } from '@/lib/types';

export const metadata: Metadata = {
  title: 'Home | Sviluppo Basilicata',
  description:
    'Sviluppo Basilicata supporta la crescita del territorio attraverso incentivi, progetti e servizi per imprese, enti e cittadini della Basilicata.',
};

export const revalidate = 60;

export default async function HomePage() {
  const homepageData = await getHomepageData();

  // Default KPI if API doesn't return data
  const defaultKPI = [
    { kpi_label: 'Incentivi Attivi', kpi_valore: '15', kpi_icona: 'briefcase' },
    { kpi_label: 'Progetti in Corso', kpi_valore: '28', kpi_icona: 'file-text' },
    { kpi_label: 'News Pubblicate', kpi_valore: '120', kpi_icona: 'newspaper' },
    { kpi_label: 'Eventi Organizzati', kpi_valore: '45', kpi_icona: 'calendar' },
  ];

  const incentivi = (homepageData?.incentivi || []) as unknown as Incentivo[];
  const progetti = (homepageData?.progetti || []) as unknown as Progetto[];
  const news = (homepageData?.news || []) as unknown as News[];
  const eventi = (homepageData?.eventi || []) as unknown as Evento[];
  const kpiItems = homepageData?.kpi?.items || defaultKPI;
  const showKpi = homepageData?.kpi?.mostra !== false;

  return (
    <>
      {/* Hero Section */}
      <HeroSection />

      {/* Incentivi Section */}
      <IncentiviWidget incentivi={incentivi} />

      {/* Progetti Section */}
      <ProgettiWidget progetti={progetti} />

      {/* News & Eventi Section */}
      <NewsEventiWidget news={news} eventi={eventi} />

      {/* KPI Section */}
      {showKpi && kpiItems.length > 0 && (
        <KPISection
          title="I Numeri di Sviluppo Basilicata"
          items={kpiItems}
        />
      )}
    </>
  );
}
