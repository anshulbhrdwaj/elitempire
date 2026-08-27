import type { Metadata } from 'next';
import ServicesHero from '@/components/services/ServicesHero';
import ServicesList from '@/components/services/ServicesList';
import ServicesCTA from '@/components/services/ServicesCTA';

export const metadata: Metadata = {
  title: 'Services — Full-Stack Web Application & SaaS Engineering',
  description:
    'From MVP development to full SaaS platforms — explore every service Elitempire offers. React, Next.js, PostgreSQL, and modern web architectures.',
  openGraph: {
    title: 'Services — Elitempire Studio',
    description:
      'Web development, SaaS platforms, MVPs, internal tools, and cloud engineering. Built by senior engineers, delivered on time.',
    url: 'https://elitempire.in/services',
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServicesList />
      <ServicesCTA />
    </>
  );
}
