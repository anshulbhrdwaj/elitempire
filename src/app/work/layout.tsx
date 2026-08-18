import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Explore the high-performance SaaS, web applications, mobile apps, and custom software built by Elitempire. Case studies from real clients.',
  openGraph: {
    title: 'Our Work | Elitempire',
    description: 'Explore the high-performance SaaS, web applications, mobile apps, and custom software built by Elitempire.',
    url: 'https://elitempire.in/work',
  }
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
