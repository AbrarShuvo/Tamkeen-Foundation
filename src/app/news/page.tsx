import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('নোটিশ ও ঘোষণা', 'তামকীন মডেল মাদরাসার নোটিশ, ছুটি, ফলাফল ও ভর্তির ঘোষণা।', '/news');

export default function NewsPage() {
  return <InstitutionalPage page="news" />;
}
