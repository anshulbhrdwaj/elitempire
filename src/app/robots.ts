import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/private/'],
      },
      {
        userAgent: ['Googlebot', 'Bingbot', 'Applebot', 'GPTBot', 'ChatGPT-User', 'PerplexityBot', 'ClaudeBot', 'Claude-Web', 'anthropic-ai'],
        allow: '/',
      },
    ],
    sitemap: 'https://elitempire.in/sitemap.xml',
  };
}
