import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('শিক্ষা কার্যক্রম', 'মাদরাসাতুত তামকীনের শিক্ষাদর্শন ও সম্ভাব্য শিক্ষা ক্ষেত্র; চালু কার্যক্রমের তথ্য যাচাইাধীন।', '/programs');

export default function ProgramsPage() {
  return <InstitutionalPage page="programs" />;
}
