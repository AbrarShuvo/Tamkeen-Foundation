import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('শাখাসমূহ', 'ঢাকায় তামকীন মডেল মাদরাসার দুটি শাখা: খিলগাঁও (তালতলা) ও রিয়াজবাগ।', '/campuses');

export default function CampusesPage() {
  return <InstitutionalPage page="campuses" />;
}
