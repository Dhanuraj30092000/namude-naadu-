import { fetchAllGlobalEvents } from '@/lib/fetchers/aggregator';
import { fetchExchangeRates } from '@/lib/fetchers/exchangeRate';
import { fetchOilPrices } from '@/lib/fetchers/oilPrice';
import { checkKeralaRelevance } from '@/lib/relevanceEngine';
import { generateImpactReport } from '@/lib/impactChainGenerator';
import { KeralaImpactReport } from '@/lib/types';
import HomeClient from './HomeClient';

export const revalidate = 900; // 15 min ISR

// Hard timeout wrapper — ensures no single operation hangs the page
function withTimeout<T>(promise: Promise<T>, ms: number, fallback: T): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((resolve) => setTimeout(() => resolve(fallback), ms)),
  ]);
}

export default async function HomePage() {
  let reports: KeralaImpactReport[] = [];
  let exchangeRates = null;
  let oilPrices: Awaited<ReturnType<typeof fetchOilPrices>> = [];
  let meta = {
    totalEventsScanned: 0,
    keralaRelevant: 0,
    fetchedAt: new Date().toISOString(),
    sourceCounts: {} as Record<string, number>,
  };

  try {
    // Wrap EVERY external call with a 8-second hard timeout
    const [aggregated, rates, prices] = await Promise.all([
      withTimeout(fetchAllGlobalEvents(), 8000, { events: [], fetchedAt: new Date().toISOString(), sourceCounts: {}, errors: ['Timeout'] }),
      withTimeout(fetchExchangeRates(), 8000, null),
      withTimeout(fetchOilPrices(), 8000, []),
    ]);

    exchangeRates = rates;
    oilPrices = prices;

    // Process events through relevance engine (this is all local, no network)
    const relevantEvents: { event: typeof aggregated.events[0]; relevance: ReturnType<typeof checkKeralaRelevance> }[] = [];
    for (const event of aggregated.events) {
      const relevance = checkKeralaRelevance(event);
      if (relevance.isRelevant) {
        relevantEvents.push({ event, relevance });
      }
    }

    // Generate impact reports — use fast static generation only (skip LLM)
    // This ensures the page loads instantly instead of waiting for AI API
    const reportPromises = relevantEvents.slice(0, 30).map(({ event, relevance }) =>
      withTimeout(
        generateImpactReport({ event, relevance, exchangeRates: rates, skipLLM: true }),
        3000, // 3s max per report
        null
      )
    );

    const results = await Promise.all(reportPromises);
    reports = results.filter((r): r is KeralaImpactReport => r !== null);

    // Sort by severity desc then timestamp desc
    reports.sort((a, b) => {
      if (b.severity !== a.severity) return b.severity - a.severity;
      return new Date(b.event.timestamp).getTime() - new Date(a.event.timestamp).getTime();
    });

    reports = reports.slice(0, 30);

    // Background Trigger: Automatically kick off the heavy LLM analysis for all events from the last 2 days
    // so they are continuously pre-processing in the background
    try {
      const twoDaysAgo = new Date(Date.now() - 48 * 60 * 60 * 1000);
      const recentEventsToPreprocess = reports.filter(r => new Date(r.event.timestamp) >= twoDaysAgo);
      
      // Run sequentially in background to avoid Nvidia NIM rate limits
      (async () => {
        for (const report of recentEventsToPreprocess) {
          const matchingBaseEvent = relevantEvents.find(re => re.event.id === report.event.id);
          if (matchingBaseEvent) {
             try {
                await generateImpactReport({ 
                    event: matchingBaseEvent.event, 
                    relevance: matchingBaseEvent.relevance, 
                    exchangeRates: rates, 
                    skipLLM: false // explicitly do the heavy LLM here
                });
             } catch (e) {
                 console.error("[Background] LLM preprocessing failed for", report.event.id, e);
             }
          }
        }
      })();
    } catch (e) {
       console.error("Failed to kick off background pre-processing:", e);
    }

    meta = {
      totalEventsScanned: aggregated.events.length,
      keralaRelevant: reports.length,
      fetchedAt: aggregated.fetchedAt,
      sourceCounts: aggregated.sourceCounts,
    };
  } catch (error) {
    console.error('Failed to fetch global events:', error);
  }

  return (
    <HomeClient
      initialReports={reports}
      exchangeRates={exchangeRates}
      oilPrices={oilPrices}
      meta={meta}
    />
  );
}
