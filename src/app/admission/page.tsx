import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('ভর্তি', 'তামকীন মডেল মাদরাসায় ভর্তির ধাপ, প্রয়োজনীয় কাগজপত্র ও ভর্তি অনুসন্ধান।', '/admission');

export default function AdmissionPage() {
  return <InstitutionalPage page="admission" />;
}
