import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('খিলগাঁও মাদ্রাসা ভর্তি ২০২৭: হিফজ, নূরানী ও আলিয়া', 'তামকীন মডেল মাদরাসায় ২০২৭ সেশনের ভর্তি শুরু: তালতলা মার্কেট শাখায় ২৩ ডিসেম্বর, রিয়াজবাগ শাখায় ২৪ ডিসেম্বর ২০২৬। খিলগাঁও, ঢাকা। ফোন 01714-205771।', '/admission');

export default function AdmissionPage() {
  return <InstitutionalPage page="admission" />;
}
