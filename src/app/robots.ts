import { MetadataRoute } from 'next';

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://sviluppobasilicata.it';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/', '/ricerca?'],
    },
    sitemap: `${BASE_URL}/sitemap.xml`,
  };
}

