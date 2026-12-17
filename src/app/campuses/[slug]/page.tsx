import { notFound } from 'next/navigation';
import CampusDetail from '@/components/CampusDetail';
import { campusProfiles, publicCampuses } from '@/lib/site-data';
import { pageMetadata } from '@/lib/page-metadata';

type Props = { params: Promise<{ slug: string }> };

export const generateStaticParams = () => publicCampuses.map((campus) => ({ slug: campus.slug }));

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const campus = publicCampuses.find((item) => item.slug === slug);
  return campus
    ? pageMetadata(campus.name, campus.description ?? 'তামকীন মডেল মাদরাসার শাখা পরিচিতি।', `/campuses/${slug}`)
    : pageMetadata('ক্যাম্পাস পরিচিতি', 'যাচাইকৃত ক্যাম্পাস তথ্য প্রকাশিত হলে এই পৃষ্ঠা হালনাগাদ হবে।', `/campuses/${slug}`);
}

export default async function CampusDetailPage({ params }: Props) {
  const { slug } = await params;
  const campus = campusProfiles.find((item) => item.slug === slug && item.status === 'verified');
  if (!campus) notFound();
  return <CampusDetail campus={campus} />;
}
