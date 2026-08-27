import type { Metadata } from 'next';
import BlogList from '@/components/blog/BlogList';

export const metadata: Metadata = {
  title: 'Blog & Insights — Elitempire Web Development Studio',
  description:
    'Engineering deep-dives, architectural teardowns, and product strategies from the Elitempire team.',
  keywords: [
    'Web Development Insights',
    'Next.js Engineering Articles',
    'SaaS Architecture Guides',
    'Elitempire Blog',
    'Modern Web Performance',
  ],
  openGraph: {
    title: 'Blog & Insights — Elitempire',
    description:
      'Read technical perspectives and SaaS build strategies from Anshul Bhardwaj & Ria Sekhri.',
    url: 'https://elitempire.in/blog',
  },
  alternates: {
    canonical: 'https://elitempire.in/blog',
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
      name: 'Blog',
      item: 'https://elitempire.in/blog',
    },
  ],
};

export default function BlogIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <BlogList />
    </>
  );
}
