import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('যোগাযোগ', 'তামকীন মডেল মাদরাসার সঙ্গে যোগাযোগ: শাখা, ফোন ও বার্তা।', '/contact');

export default function ContactPage() {
  return <InstitutionalPage page="contact" />;
}
