import { impactItems } from '@/lib/newsData';
import { fetchAllNews } from '@/lib/rssFetcher';
import HomeClient from './HomeClient';

export const revalidate = 1800; // Revalidate every 30 minutes

export default async function HomePage() {
  let keralaNews: Awaited<ReturnType<typeof fetchAllNews>>['kerala'] = [];
  let nationalNews: Awaited<ReturnType<typeof fetchAllNews>>['national'] = [];

  try {
    const news = await fetchAllNews();
    keralaNews = news.kerala;
    nationalNews = news.national;
  } catch (error) {
    console.error('Failed to fetch live news:', error);
  }

  return (
    <HomeClient
      impactItems={impactItems}
      keralaNews={keralaNews}
      nationalNews={nationalNews}
    />
  );
}
