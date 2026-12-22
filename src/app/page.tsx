import type { Metadata } from 'next';
import HomePage from '@/components/home/HomePage';
import { siteUrl } from '@/lib/base-path';

export const metadata: Metadata = {
  alternates: siteUrl ? { canonical: '/' } : undefined,
};

export default function Home() {
  return <HomePage />;
}
