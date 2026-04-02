import { impactItems } from '@/lib/newsData';
import { notFound } from 'next/navigation';
import ImpactChain from '@/components/ImpactChain';
import Link from 'next/link';

interface PageProps {
  params: { id: string };
}

export function generateStaticParams() {
  return impactItems.map((item) => ({ id: item.id }));
}

export function generateMetadata({ params }: PageProps) {
  const item = impactItems.find((i) => i.id === params.id);
  if (!item) return { title: 'Not Found' };

  return {
    title: `${item.title} — Nadu Nammude`,
    description: item.oneLiner,
  };
}

export default function ImpactPage({ params }: PageProps) {
  const item = impactItems.find((i) => i.id === params.id);

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Back nav */}
      <Link
        href="/"
        className="inline-flex items-center gap-2 text-sm text-white/30 hover:text-white/60 transition-colors mb-8 group"
      >
        <svg className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
        </svg>
        Back to feed
      </Link>

      {/* Chain visualization */}
      <ImpactChain item={item} />
    </div>
  );
}
