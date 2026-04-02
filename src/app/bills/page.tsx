import { bills } from '@/lib/newsData';
import { fetchLiveBills } from '@/lib/billsFetcher';
import BillsClient from './BillsClient';

export const revalidate = 3600; // Revalidate every 1 hour

export default async function BillsPage() {
  let liveBills: Awaited<ReturnType<typeof fetchLiveBills>> = [];

  try {
    liveBills = await fetchLiveBills();
  } catch (error) {
    console.error('Failed to fetch live bills:', error);
  }

  return <BillsClient bills={bills} liveBills={liveBills} />;
}
