import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('ভর্তি তথ্য: হিফজ, নূরানী ও জেনারেল বিভাগ', 'তামকীন মডেল মাদরাসায় ভর্তির ধাপ, প্রয়োজনীয় কাগজপত্র ও ভর্তি অনুসন্ধান। খিলগাঁও (তালতলা) ও রিয়াজবাগ শাখা, ফোন 01714-205771।', '/admission');

export default function AdmissionPage() {
  return <InstitutionalPage page="admission" />;
}
