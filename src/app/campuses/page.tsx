import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('শাখাসমূহ: খিলগাঁও (তালতলা) ও রিয়াজবাগ', 'ঢাকায় তামকীন মডেল মাদরাসার দুটি শাখা: খিলগাঁও (তালতলা) ও রিয়াজবাগ। ঠিকানা, বিভাগ ও যোগাযোগ। Tamkeen Model Madrasa branches in Khilgaon and Riazbag, Dhaka.', '/campuses');

export default function CampusesPage() {
  return <InstitutionalPage page="campuses" />;
}
