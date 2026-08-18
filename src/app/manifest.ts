import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Elitempire | Apps, Web Apps, Software & SaaS Studio',
    short_name: 'Elitempire',
    description: 'We build apps, web applications, custom software, and SaaS platforms.',
    start_url: '/',
    display: 'standalone',
    background_color: '#0A0A0B',
    theme_color: '#997950',
    icons: [
      {
        src: '/favicon-transparent.png',
        sizes: 'any',
        type: 'image/png',
      },
      {
        src: '/logo-transparent.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/logo-transparent.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
