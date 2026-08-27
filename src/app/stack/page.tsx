import type { Metadata } from 'next';
import StackPage from '@/components/stack/StackPage';

export const metadata: Metadata = {
  title: 'Our Tech Stack — Modern Web & Distributed Cloud Architecture',
  description:
    'React, Next.js, TypeScript, PostgreSQL, Supabase, Vercel, GSAP, Three.js — the tools we use and why we chose them.',
  openGraph: {
    title: 'Our Tech Stack — Elitempire',
    description: 'The tools and frameworks behind every Elitempire project.',
    url: 'https://elitempire.in/stack',
  },
  alternates: {
    canonical: 'https://elitempire.in/stack',
  },
};

const breadcrumbsSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    {
      '@type': 'ListItem',
      position: 1,
      name: 'Home',
      item: 'https://elitempire.in/',
    },
    {
      '@type': 'ListItem',
      position: 2,
      name: 'Stack',
      item: 'https://elitempire.in/stack',
    },
  ],
};

export default function StackRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <StackPage />
    </>
  );
}
