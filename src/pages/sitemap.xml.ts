import type { APIRoute } from 'astro';
import { works } from '@/lib/works';

export const GET: APIRoute = async () => {
  const baseUrl = 'https://elitempire.in';
  const now = new Date().toISOString();

  const coreRoutes = [
    { path: '', priority: '1.0', changefreq: 'weekly' },
    { path: '/work', priority: '0.9', changefreq: 'weekly' },
    { path: '/about', priority: '0.8', changefreq: 'monthly' },
    { path: '/contact', priority: '0.85', changefreq: 'monthly' },
    { path: '/blog', priority: '0.85', changefreq: 'weekly' },
  ];

  const blogSlugs = [
    'why-your-startup-needs-a-custom-saas-not-a-template',
    'how-we-took-renterra-from-2-to-8-percent-conversion',
    'mvp-in-6-weeks-the-elitempire-sprint-system',
    'fixed-price-vs-hourly-the-truth-about-software-development-pricing',
    'when-to-hire-a-development-studio-vs-freelancers',
    'react-native-vs-flutter-what-should-you-build-your-app-in',
    'what-makes-a-website-rank-on-google',
    'how-to-choose-the-right-tech-stack',
    'is-your-web-developer-right-for-you',
    'why-every-business-needs-a-website',
    'why-automation-is-necessary-for-every-business',
  ];

  const coreUrls = coreRoutes.map((route) => `
    <url>
      <loc>${baseUrl}${route.path}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>${route.changefreq}</changefreq>
      <priority>${route.priority}</priority>
    </url>`).join('');

  const workUrls = works.map((project) => `
    <url>
      <loc>${baseUrl}/work/${project.slug}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.8</priority>
    </url>`).join('');

  const blogUrls = blogSlugs.map((slug) => `
    <url>
      <loc>${baseUrl}/blog/${slug}</loc>
      <lastmod>${now}</lastmod>
      <changefreq>monthly</changefreq>
      <priority>0.75</priority>
    </url>`).join('');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance"
        xsi:schemaLocation="http://www.sitemaps.org/schemas/sitemap/0.9 http://www.sitemaps.org/schemas/sitemap/0.9/sitemap.xsd">
${coreUrls}${workUrls}${blogUrls}
</urlset>`.trim();

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
};
