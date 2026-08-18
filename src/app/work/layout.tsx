import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Work',
  description: 'Explore the high-performance SaaS, web applications, and marketing systems built by Auralytics. Case studies from real clients.',
  openGraph: {
    title: 'Our Work | Auralytics',
    description: 'Explore the high-performance SaaS, web applications, and marketing systems built by Auralytics.',
    url: 'https://auralytics.in/work',
  }
};

export default function WorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
