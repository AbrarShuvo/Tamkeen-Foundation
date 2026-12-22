import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('খিলগাঁও মাদ্রাসা: তালতলা মার্কেট ও রিয়াজবাগ শাখা', 'ঢাকার খিলগাঁওয়ে তামকীন মডেল মাদরাসার দুটি শাখা: তালতলা মার্কেট ও রিয়াজবাগ। ঠিকানা, বিভাগ ও যোগাযোগ। Tamkeen Model Madrasa branches in Khilgaon, Dhaka: Taltola Market and Riazbag.', '/campuses');

export default function CampusesPage() {
  return <InstitutionalPage page="campuses" />;
}
