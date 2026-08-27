import type { Metadata } from 'next';
import NotFound from '@/components/ui/NotFound';

export const metadata: Metadata = {
  title: '404 — Page Not Found | Elitempire',
  description: "The page you're looking for doesn't exist.",
};

export default function NotFoundPage() {
  return <NotFound />;
}
