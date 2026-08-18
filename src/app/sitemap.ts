import { MetadataRoute } from 'next';
import { works } from '@/lib/works';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://elitempire.in';

  // Base routes
  const routes = [
    '',
    '/work',
    '/about',
    '/contact',
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'weekly' as const,
    priority: route === '' ? 1 : 0.8,
  }));

  // Dynamic project routes
  const projectRoutes = works.map((project) => ({
    url: `${baseUrl}/work/${project.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...routes, ...projectRoutes];
}
