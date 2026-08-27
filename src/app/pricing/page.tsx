import type { Metadata } from 'next';
import PricingPage from '@/components/pricing/PricingPage';

export const metadata: Metadata = {
  title: 'Pricing — Transparent Software & SaaS Engineering Retainers',
  description:
    'Transparent pricing for web development, SaaS platforms, and MVP builds. No agency markup. No hidden fees. Fixed-price projects and monthly retainers.',
  openGraph: {
    title: 'Pricing — Elitempire Studio',
    description: 'Transparent, honest pricing for custom web development and SaaS platforms.',
    url: 'https://elitempire.in/pricing',
  },
  alternates: {
    canonical: 'https://elitempire.in/pricing',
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
      name: 'Pricing',
      item: 'https://elitempire.in/pricing',
    },
  ],
};

export default function PricingRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <PricingPage />
    </>
  );
}
