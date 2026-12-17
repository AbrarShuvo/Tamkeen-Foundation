import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('আমাদের সম্পর্কে', 'তামকীন মডেল মাদরাসার পরিচয়, মূল্যবোধ ও আমাদের পথচলা।', '/about');

export default function AboutPage() {
  return <InstitutionalPage page="about" />;
}
