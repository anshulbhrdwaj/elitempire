import type { APIRoute } from 'astro';
import { works } from '@/lib/works';
import { BLOG_POSTS } from '@/lib/blog';
import { SERVICES_DATA } from '@/lib/services';
import { LOCATIONS_DATA } from '@/lib/locations';
import { INDUSTRIES_DATA } from '@/lib/industries';

export const GET: APIRoute = async () => {
  const baseUrl = 'https://elitempire.in';
  const now = new Date().toISOString();

  const coreRoutes = [
    { path: '', priority: '1.0', changefreq: 'weekly' },
    { path: '/services', priority: '0.95', changefreq: 'weekly' },
    { path: '/work', priority: '0.9', changefreq: 'weekly' },
    { path: '/pricing', priority: '0.9', changefreq: 'monthly' },
    { path: '/process', priority: '0.85', changefreq: 'monthly' },
    { path: '/stack', priority: '0.8', changefreq: 'monthly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/careers', priority: '0.75', changefreq: 'monthly' },
    { path: '/blog', priority: '0.85', changefreq: 'weekly' },
    { path: '/contact', priority: '0.9', changefreq: 'monthly' },
  ];

  const coreUrls = coreRoutes.map((route) => `
    <url>
      <loc>${baseUrl}${route.path}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>${route.changefreq}</changefreq>
      <priority>${route.priority}</priority>
    </url>`).join('');

  const serviceUrls = SERVICES_DATA.map((service) => `
    <url>
      <loc>${baseUrl}/services/${service.slug}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.9</priority>
    </url>`).join('');

  const industryUrls = INDUSTRIES_DATA.map((ind) => `
    <url>
      <loc>${baseUrl}/industries/${ind.slug}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.88</priority>
    </url>`).join('');

  const locationUrls = LOCATIONS_DATA.map((location) => `
    <url>
      <loc>${baseUrl}/locations/${location.slug}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>weekly</changefreq>
      <priority>0.85</priority>
    </url>`).join('');

  const workUrls = works.map((project) => `
    <url>
      <loc>${baseUrl}/work/${project.slug}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.85</priority>
    </url>`).join('');

  const blogUrls = BLOG_POSTS.map((post) => `
    <url>
      <loc>${baseUrl}/blog/${post.slug}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.75</priority>
    </url>`).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${coreUrls}${serviceUrls}${industryUrls}${locationUrls}${workUrls}${blogUrls}
</urlset>`.trim();

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
