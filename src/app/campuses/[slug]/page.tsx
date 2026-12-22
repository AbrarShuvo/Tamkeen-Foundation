import { notFound } from 'next/navigation';
import CampusDetail from '@/components/CampusDetail';
import { campusProfiles, publicCampuses } from '@/lib/site-data';
import { pageMetadata } from '@/lib/page-metadata';
import JsonLd from '@/components/JsonLd';
import { campusSchema } from '@/lib/structured-data';

/** Search title and description per branch, from the facts shown on the branch page. */
const campusSeo: Record<string, { title: string; description: string }> = {
  khilgaon: {
    title: 'তালতলা মার্কেট শাখা, খিলগাঁও: হিফজ ও জেনারেল মাদ্রাসা',
    description: 'তামকীন মডেল মাদরাসা, তালতলা মার্কেট শাখা, খিলগাঁও (আগে রাজধানী সাওতুল কুরআন মাদ্রাসা)। নূরানী, নাযেরা, হিফজ ও প্লে থেকে ৬ষ্ঠ শ্রেণি; ছেলে ও মেয়েদের পৃথক ব্যবস্থা; আবাসিক, অনাবাসিক ও ডে-কেয়ার।',
  },
  riazbag: {
    title: 'রিয়াজবাগ শাখা, খিলগাঁও: আলিয়া মাদ্রাসা, হিফজ ও নূরানী',
    description: 'তামকীন মডেল মাদরাসা, রিয়াজবাগ শাখা, খিলগাঁও (আগে আল লাতীফুল খাবীর ক্যাডেট মাদ্রাসা)। আলিয়া প্লে থেকে দশম শ্রেণি, হিফজ, নূরানী ও নাযেরা; ছেলে ও মেয়েদের পৃথক শাখা ও হোস্টেল।',
  },
};

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => publicCampuses.map((campus) => ({ slug: campus.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const campus = publicCampuses.find((item) => item.slug === slug);
  return campus
    ? pageMetadata(campusSeo[slug]?.title ?? campus.name, campusSeo[slug]?.description ?? campus.description ?? 'তামকীন মডেল মাদরাসার শাখা পরিচিতি।', `/campuses/${slug}`)
    : pageMetadata('ক্যাম্পাস পরিচিতি', 'যাচাইকৃত ক্যাম্পাস তথ্য প্রকাশিত হলে এই পৃষ্ঠা হালনাগাদ হবে।', `/campuses/${slug}`);
}

export default async function CampusDetailPage({ params }: Props) {
  const { slug } = await params;
  const campus = campusProfiles.find((item) => item.slug === slug && item.status === 'verified');
  if (!campus) notFound();
  return (
    <>
      <JsonLd data={campusSchema(campus)} />
      <CampusDetail campus={campus} />
    </>
  );
}
