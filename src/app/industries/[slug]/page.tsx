import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getIndustryBySlug, getAllIndustrySlugs } from '@/lib/industries';
import IndustryDetailPage from '@/components/industries/IndustryDetailPage';

interface IndustryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = getAllIndustrySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: IndustryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
    return {
      title: 'Industry Solution Not Found',
    };
  }

  return {
    title: industry.metaTitle,
    description: industry.metaDescription,
    keywords: [
      industry.targetKeyword,
      industry.title,
      ...industry.recommendedTechStack,
      'Custom Industry Software',
      'Elitempire',
    ],
    openGraph: {
      title: industry.metaTitle,
      description: industry.metaDescription,
      url: `https://elitempire.in/industries/${industry.slug}`,
      type: 'website',
      images: [
        {
          url: '/logo-red-transparent.png',
          width: 1024,
          height: 1024,
          alt: industry.title,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: industry.metaTitle,
      description: industry.metaDescription,
      images: ['/logo-red-transparent.png'],
    },
    alternates: {
      canonical: `https://elitempire.in/industries/${industry.slug}`,
    },
  };
}

export default async function IndustryRoute({ params }: IndustryPageProps) {
  const { slug } = await params;
  const industry = getIndustryBySlug(slug);

  if (!industry) {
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
        name: 'Industries',
        item: 'https://elitempire.in/#industries',
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: industry.title,
        item: `https://elitempire.in/industries/${industry.slug}`,
      },
    ],
  };

  const industrySchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: industry.title,
        serviceType: industry.targetKeyword,
        description: industry.overview,
        provider: {
          '@type': 'Organization',
          name: 'Elitempire',
          url: 'https://elitempire.in',
          logo: 'https://elitempire.in/logo-red-transparent.png',
        },
        url: `https://elitempire.in/industries/${industry.slug}`,
        areaServed: 'Global',
      },
      {
        '@type': 'FAQPage',
        mainEntity: industry.faqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(industrySchema) }}
      />
      <IndustryDetailPage industry={industry} />
    </>
  );
}
