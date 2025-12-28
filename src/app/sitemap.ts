import { MetadataRoute } from 'next';
import { getAllIncentiviSlugs } from '@/lib/api/incentivi';
import { getAllProgettiSlugs } from '@/lib/api/progetti';
import { getAllNewsSlugs } from '@/lib/api/news';
import { getAllEventiSlugs } from '@/lib/api/eventi';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sviluppobasilicata.it';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  // Static pages
  const staticPages: MetadataRoute.Sitemap = [
    {
      url: BASE_URL,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 1,
    },
    {
      url: `${BASE_URL}/chi-siamo`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/incentivi`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/progetti`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${BASE_URL}/news`,
      lastModified: new Date(),
      changeFrequency: 'daily',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/eventi`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${BASE_URL}/societa-trasparente`,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${BASE_URL}/contatti`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${BASE_URL}/accessibilita`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/privacy`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/cookie`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
    {
      url: `${BASE_URL}/note-legali`,
      lastModified: new Date(),
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Dynamic pages
  const [incentiviSlugs, progettiSlugs, newsSlugs, eventiSlugs] = await Promise.all([
    getAllIncentiviSlugs(),
    getAllProgettiSlugs(),
    getAllNewsSlugs(),
    getAllEventiSlugs(),
  ]);

  const incentiviPages: MetadataRoute.Sitemap = incentiviSlugs.map((slug) => ({
    url: `${BASE_URL}/incentivi/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const progettiPages: MetadataRoute.Sitemap = progettiSlugs.map((slug) => ({
    url: `${BASE_URL}/progetti/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly',
    priority: 0.7,
  }));

  const newsPages: MetadataRoute.Sitemap = newsSlugs.map((slug) => ({
    url: `${BASE_URL}/news/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const eventiPages: MetadataRoute.Sitemap = eventiSlugs.map((slug) => ({
    url: `${BASE_URL}/eventi/${slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  return [
    ...staticPages,
    ...incentiviPages,
    ...progettiPages,
    ...newsPages,
    ...eventiPages,
  ];
}

