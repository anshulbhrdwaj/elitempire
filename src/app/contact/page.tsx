import type { Metadata } from 'next';
import ContactContent from '@/components/contact/ContactContent';

export const metadata: Metadata = {
  title: 'Hire Web App Developers | Start a Project with Elitempire',
  description:
    'Ready to build your next web application, SaaS platform, or custom software? Contact Elitempire for a direct discovery session and project estimate within 24 hours.',
  keywords: [
    'Hire Web App Developers',
    'Hire SaaS Engineers',
    'Start Web Development Project',
    'Web App Development Estimate',
    'Custom Software Development Quote',
    'Contact Elitempire Studio',
    'Hire React Next.js Agency',
  ],
  openGraph: {
    title: 'Hire Web App Developers | Start a Project with Elitempire',
    description:
      'Get in touch with Elitempire. Tell us about your web application or SaaS project and receive an engineering proposal within 24 hours.',
    url: 'https://elitempire.in/contact',
  },
  alternates: {
    canonical: 'https://elitempire.in/contact',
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
      name: 'Contact',
      item: 'https://elitempire.in/contact',
    },
  ],
};

export default function ContactRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <ContactContent />
    </>
  );
}
