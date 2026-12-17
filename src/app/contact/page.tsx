import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('যোগাযোগ', 'মাদরাসাতুত তামকীনের যোগাযোগ তথ্য এবং বার্তা ফর্মের পরীক্ষামূলক সংস্করণ।', '/contact');

export default function ContactPage() {
  return <InstitutionalPage page="contact" />;
}
