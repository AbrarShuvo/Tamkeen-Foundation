import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('তামকীন ফাউন্ডেশন', 'তামকীন মডেল মাদরাসার অভিভাবক সংস্থা তামকীন ফাউন্ডেশন সম্পর্কে।', '/foundation');

export default function FoundationPage() {
  return <InstitutionalPage page="foundation" />;
}
