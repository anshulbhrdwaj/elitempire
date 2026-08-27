import type { Metadata } from 'next';
import CareersPage from '@/components/careers/CareersPage';

export const metadata: Metadata = {
  title: 'Careers — Join Elitempire Web Development Studio',
  description:
    'We hire exceptional engineers and designers who obsess over craft, speed, and clean code. Explore open roles and culture at Elitempire.',
  keywords: [
    'Careers at Elitempire',
    'Software Engineer Jobs India',
    'Frontend Developer Roles',
    'Full Stack Engineering Studio',
    'Remote Developer Careers',
  ],
  openGraph: {
    title: 'Careers — Elitempire',
    description: 'Build the web with us. High ownership, zero bureaucracy, world-class standard.',
    url: 'https://elitempire.in/careers',
  },
  alternates: {
    canonical: 'https://elitempire.in/careers',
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
      name: 'Careers',
      item: 'https://elitempire.in/careers',
    },
  ],
};

export default function CareersRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <CareersPage />
    </>
  );
}
