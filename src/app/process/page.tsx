import type { Metadata } from 'next';
import Process from '@/components/home/Process';
import CTASection from '@/components/home/CTASection';

export const metadata: Metadata = {
  title: 'Our Process — 4 Phases from Discovery to Production',
  description:
    'From discovery to launch in 4 phases. Learn how Elitempire scopes, designs, builds, and ships web applications and SaaS platforms.',
  openGraph: {
    title: 'Our Process — Elitempire Studio',
    description: 'Four phases. No surprises. Discover how we turn ideas into shipped products.',
    url: 'https://elitempire.in/process',
  },
  alternates: {
    canonical: 'https://elitempire.in/process',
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
      name: 'Process',
      item: 'https://elitempire.in/process',
    },
  ],
};

export default function ProcessRoute() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbsSchema) }}
      />
      <section className="relative pt-36 pb-20 border-b border-[var(--border)]">
        <div className="absolute inset-0 grid-pattern pointer-events-none opacity-60" />
        <div className="container relative z-10">
          <h1 className="text-display-xl mb-6">
            How we <span className="text-accent">work.</span>
          </h1>
          <p className="text-body-lg max-w-[48ch]">
            Four phases. No surprises. You&apos;re in the loop at every step from discovery to production.
          </p>
        </div>
      </section>

      <Process />
      <CTASection />
    </>
  );
}
