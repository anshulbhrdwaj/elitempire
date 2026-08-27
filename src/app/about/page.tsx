import type { Metadata } from 'next';
import AboutContent from '@/components/about/AboutContent';

export const metadata: Metadata = {
  title: 'About Elitempire | Full-Stack Web & Software Engineering Studio',
  description:
    'Meet Anshul Bhardwaj (Full-Stack Architect) and Ria Sekhri (UI/UX Product Engineer) — the engineering duo behind Elitempire building world-class web applications and SaaS platforms.',
  keywords: [
    'About Elitempire',
    'Software Development Studio Founders',
    'Anshul Bhardwaj Full Stack Developer',
    'Ria Sekhri UI UX Designer',
    'Web Engineering Studio Team',
    'SaaS Development Agency India',
    'Full Stack Engineering Philosophy',
  ],
  openGraph: {
    title: 'About Elitempire | Full-Stack Web & Software Engineering Studio',
    description:
      'Meet the founders of Elitempire. We combine high-velocity software engineering with world-class product design to build applications that scale.',
    url: 'https://elitempire.in/about',
  },
  alternates: {
    canonical: 'https://elitempire.in/about',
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
      name: 'About',
      item: 'https://elitempire.in/about',
    },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <AboutContent />
    </>
  );
}
