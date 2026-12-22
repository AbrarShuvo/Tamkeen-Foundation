import InstitutionalPage from '@/components/InstitutionalPage';
import { pageMetadata } from '@/lib/page-metadata';

export const metadata = pageMetadata('যোগাযোগ: ফোন, হোয়াটসঅ্যাপ ও ঠিকানা', 'তামকীন মডেল মাদরাসার সঙ্গে যোগাযোগ: ফোন 01714-205771, ইমেইল tamkeen.bd@gmail.com, খিলগাঁও (তালতলা) ও রিয়াজবাগ শাখার ঠিকানা।', '/contact');

export default function ContactPage() {
  return <InstitutionalPage page="contact" />;
}
