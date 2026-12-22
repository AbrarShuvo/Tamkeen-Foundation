import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('আমাদের সম্পর্কে: খিলগাঁও, ঢাকার দ্বীনি শিক্ষাপ্রতিষ্ঠান', 'তামকীন মডেল মাদরাসা (আগে রাজধানী সাওতুল কুরআন মাদ্রাসা ও আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা) তামকীন ফাউন্ডেশনের দ্বীনি শিক্ষাপ্রতিষ্ঠান; শাখা তালতলা (খিলগাঁও) ও রিয়াজবাগে।', '/about');

export default function AboutPage() {
  return <InstitutionalPage page="about" />;
}
