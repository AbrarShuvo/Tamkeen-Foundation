import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('ক্যাম্পাসসমূহ', 'মাদরাসাতুত তামকীনের যাচাইকৃত ক্যাম্পাস ডিরেক্টরি।', '/campuses');

export default function CampusesPage() {
  return <InstitutionalPage page="campuses" />;
}
