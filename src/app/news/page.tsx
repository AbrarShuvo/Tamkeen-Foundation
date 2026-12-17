import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('সংবাদ', 'মাদরাসাতুত তামকীনের আনুষ্ঠানিকভাবে অনুমোদিত সংবাদ ও কার্যক্রম।', '/news');

export default function NewsPage() {
  return <InstitutionalPage page="news" />;
}
