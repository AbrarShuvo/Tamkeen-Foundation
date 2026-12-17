import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('আমাদের সম্পর্কে', 'মাদরাসাতুত তামকীনের শিক্ষাগত পরিচয়, লক্ষ্য, মূল্যবোধ ও যাচাইাধীন প্রাতিষ্ঠানিক তথ্য।', '/about');

export default function AboutPage() {
  return <InstitutionalPage page="about" />;
}
