import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('বিভাগসমূহ: নূরানী, নাজেরা, হিফজ ও জেনারেল', 'নূরানী ও নাজেরা, হিফজুল কুরআন, কিতাব এবং সাধারণ শিক্ষা বিভাগ; সঙ্গে মাল্টিমিডিয়া ক্লাস, ইংলিশ ক্লাব ও সেমিনারের আধুনিক সংযোজন।', '/programs');

export default function ProgramsPage() {
  return <InstitutionalPage page="programs" />;
}
