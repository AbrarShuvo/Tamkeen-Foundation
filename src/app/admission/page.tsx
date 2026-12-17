import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('ভর্তি', 'ভর্তি সংক্রান্ত সাধারণ নির্দেশনা, যাচাইাধীন তথ্য এবং পরীক্ষামূলক আবেদন অনুসন্ধান ফর্ম।', '/admission');

export default function AdmissionPage() {
  return <InstitutionalPage page="admission" />;
}
