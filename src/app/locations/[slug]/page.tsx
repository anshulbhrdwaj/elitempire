import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getLocationBySlug, getAllLocationSlugs } from '@/lib/locations';
import LocationDetailPage from '@/components/locations/LocationDetailPage';

interface LocationPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllLocationSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: LocationPageProps): Promise<Metadata> {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    return {
      title: 'Location Not Found',
    };
  }

  return {
    title: location.metaTitle,
    description: location.metaDescription,
    keywords: [
      `Hire Web Developers ${location.country}`,
      `Custom Web Application Development ${location.country}`,
      `SaaS Development Agency ${location.country}`,
      `Software Studio ${location.country}`,
      'Elitempire Global Delivery',
    ],
    openGraph: {
      title: location.metaTitle,
      description: location.metaDescription,
      url: `https://elitempire.in/locations/${location.slug}`,
      type: 'website',
      images: [
        {
          url: '/logo-red-transparent.png',
          width: 1024,
          height: 1024,
          alt: `Elitempire — ${location.country}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: location.metaTitle,
      description: location.metaDescription,
      images: ['/logo-red-transparent.png'],
    },
    alternates: {
      canonical: `https://elitempire.in/locations/${location.slug}`,
    },
  };
}

export default async function LocationRoute({ params }: LocationPageProps) {
  const { slug } = await params;
  const location = getLocationBySlug(slug);

  if (!location) {
    notFound();
  }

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
        name: 'Locations',
        item: 'https://elitempire.in/#locations',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: location.country,
        item: `https://elitempire.in/locations/${location.slug}`,
      },
    ],
  };

  const locationSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ProfessionalService',
        name: `Elitempire — Web Development & Software Studio (${location.country})`,
        description: location.metaDescription,
        url: `https://elitempire.in/locations/${location.slug}`,
        logo: 'https://elitempire.in/logo-red-transparent.png',
        currenciesAccepted: location.currency.code,
        areaServed: {
          '@type': 'Country',
          name: location.country,
        },
        provider: {
          '@type': 'Organization',
          name: 'Elitempire',
          url: 'https://elitempire.in',
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: location.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(locationSchema) }}
      />
      <LocationDetailPage location={location} />
    </>
  );
}
