import type { Metadata } from 'next';
import WorkPage from '@/components/work/WorkPage';

export const metadata: Metadata = {
  title: 'Web Development Portfolio & SaaS Case Studies | Elitempire',
  description:
    'Explore verified client case studies of custom SaaS platforms, high-concurrency web applications, and enterprise digital products built by Elitempire.',
  keywords: [
    'Web Development Portfolio',
    'SaaS Case Studies',
    'Custom Web Application Examples',
    'Software Development Portfolio',
    'Full Stack Project Case Studies',
    'React Next.js Web App Examples',
    'Elitempire Works',
  ],
  openGraph: {
    title: 'Web Development Portfolio & SaaS Case Studies | Elitempire',
    description:
      'Explore high-impact case studies in web development, multi-tenant SaaS engineering, and custom software systems delivered by Elitempire.',
    url: 'https://elitempire.in/work',
  },
  alternates: {
    canonical: 'https://elitempire.in/work',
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
      name: 'Work',
      item: 'https://elitempire.in/work',
    },
  ],
};

export default function WorkIndexPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <WorkPage />
    </>
  );
}
