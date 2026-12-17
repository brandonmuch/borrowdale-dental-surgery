import type { MetadataRoute } from 'next';

const SITE_URL = 'https://borrowdale-dental-surgery.brandonmuchenje01.workers.dev';

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    '',
    '/about',
    '/services',
    '/medical-aid',
    '/contact',
    '/privacy-policy',
    '/blog',
  ];

  return routes.map((route) => ({
    url: SITE_URL + route,
    changeFrequency: route === '/blog' ? 'monthly' : 'weekly',
    priority: route === '' ? 1 : route === '/services' || route === '/contact' ? 0.9 : 0.7,
  }));
}
