import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { works, getWorkBySlug } from '@/lib/works';
import CaseStudyContent from '@/components/work/CaseStudyContent';

interface WorkPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return works.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: WorkPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getWorkBySlug(slug) || works.find((w) => w.slug === slug);

  if (!project) {
    return {
      title: 'Project Not Found',
    };
  }

  return {
    title: `${project.title} — Custom Web & SaaS Case Study`,
    description: `${project.tagline} Discover how Elitempire engineered and delivered ${project.title} for ${project.client}.`,
    keywords: [
      ...project.services,
      `${project.title} Case Study`,
      `${project.client} Web App`,
      'Web Development Case Study',
      'Custom Software Project',
      'Elitempire',
    ],
    openGraph: {
      title: `${project.title} Case Study | Elitempire Web Development`,
      description: project.tagline,
      url: `https://elitempire.in/work/${project.slug}`,
      type: 'website',
      images: [
        {
          url: project.coverImage,
          width: 1200,
          height: 630,
          alt: `${project.title} Case Study`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} Case Study | Elitempire`,
      description: project.tagline,
      images: [project.coverImage],
    },
    alternates: {
      canonical: `https://elitempire.in/work/${project.slug}`,
    },
  };
}

export default async function WorkDetailPage({ params }: WorkPageProps) {
  const { slug } = await params;
  const project = getWorkBySlug(slug) || works.find((w) => w.slug === slug);

  if (!project) {
    notFound();
  }

  const nextProject = getWorkBySlug(project.nextProject);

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
      {
        '@type': 'ListItem',
        position: 3,
        name: project.title,
        item: `https://elitempire.in/work/${project.slug}`,
      },
    ],
  };

  const projectSchema = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: project.title,
    headline: project.tagline,
    description: project.challenge,
    applicationCategory: 'WebApplication',
    operatingSystem: 'All modern browsers (Web, iOS, Android)',
    url: project.liveUrl || `https://elitempire.in/work/${project.slug}`,
    author: {
      '@type': 'Organization',
      name: 'Elitempire',
      url: 'https://elitempire.in',
    },
    provider: {
      '@type': 'Organization',
      name: 'Elitempire',
      url: 'https://elitempire.in',
    },
    keywords: [...project.services, project.client, 'Custom Software', 'Web Development'],
    creator: [
      {
        '@type': 'Person',
        name: 'Anshul Bhardwaj',
        jobTitle: 'Full-Stack Architect',
      },
      {
        '@type': 'Person',
        name: 'Ria Sekhri',
        jobTitle: 'UI/UX Product Engineer',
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <CaseStudyContent project={project} nextProject={nextProject} />
    </>
  );
}
