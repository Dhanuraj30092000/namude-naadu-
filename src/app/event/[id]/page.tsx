import { Suspense } from 'react';
import { fetchAllGlobalEvents } from '@/lib/fetchers/aggregator';
import { fetchExchangeRates } from '@/lib/fetchers/exchangeRate';
import { checkKeralaRelevance, RelevanceResult } from '@/lib/relevanceEngine';
import { generateImpactReport } from '@/lib/impactChainGenerator';
import { GlobalEvent, ExchangeRates, KeralaImpactReport } from '@/lib/types';
import EventDetailClient from './EventDetailClient';
import AILoadingState from '@/components/AILoadingState';
import { notFound } from 'next/navigation';

export const revalidate = 900;

// Hard timeout wrapper
function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

interface PageProps {
  params: { id: string };
}

async function ReportLoader({ event, relevance, exchangeRates }: { event: GlobalEvent, relevance: RelevanceResult, exchangeRates: ExchangeRates | null }) {
  const report = await withTimeout(
    generateImpactReport({ event, relevance, exchangeRates }),
    100000, // 100s for a single report to allow LLM deep analysis to finish completely
    null as unknown as KeralaImpactReport
  );

  if (!report) {
    notFound();
  }

  return <EventDetailClient report={report} exchangeRates={exchangeRates} />;
}

export default async function EventPage({ params }: PageProps) {
  const reportId = params.id;

  // Fetch events with a hard timeout
  const [aggregated, rates] = await Promise.all([
    withTimeout(fetchAllGlobalEvents(), 8000, { events: [], fetchedAt: new Date().toISOString(), sourceCounts: {}, errors: ['Timeout'] }),
    withTimeout(fetchExchangeRates(), 8000, null),
  ]);

  const targetEventId = reportId.replace('report-', '');
  let matchedEvent = aggregated.events.find(e => e.id === targetEventId);

  if (!matchedEvent) {
    for (const event of aggregated.events) {
      if (`report-${event.id}` === reportId) {
        matchedEvent = event;
        break;
      }
    }
  }

  if (!matchedEvent) {
    notFound();
  }

  const relevance = checkKeralaRelevance(matchedEvent);
  if (!relevance.isRelevant) {
    notFound();
  }

  return (
    <div className="w-full relative min-h-screen">
      <Suspense fallback={<AILoadingState />}>
        <ReportLoader event={matchedEvent} relevance={relevance} exchangeRates={rates} />
      </Suspense>
    </div>
  );
}
