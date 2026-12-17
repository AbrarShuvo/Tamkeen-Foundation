import { notFound } from 'next/navigation';
import NewsArticlePage from '@/components/NewsArticlePage';
import { newsArticles, publishedNews } from '@/lib/site-data';
import { pageMetadata } from '@/lib/page-metadata';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const article = publishedNews.find((item) => item.slug === slug);
  return article
    ? pageMetadata(article.title, article.body[0] ?? article.title, `/news/${slug}`)
    : pageMetadata('নোটিশ', 'অনুমোদিত সংবাদ প্রকাশিত হলে এই পৃষ্ঠা হালনাগাদ হবে।', `/news/${slug}`);
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = newsArticles.find((item) => item.slug === slug && item.status === 'published');
  if (!article) notFound();
  return <NewsArticlePage article={article} />;
}
