// ============================================
// Nadu Nammude v2 — Events API Route
// Server-side event aggregation endpoint
// ============================================

import { NextResponse } from 'next/server';
import { fetchAllGlobalEvents } from '@/lib/fetchers/aggregator';
import { fetchExchangeRates } from '@/lib/fetchers/exchangeRate';
import { fetchOilPrices } from '@/lib/fetchers/oilPrice';
import { checkKeralaRelevance } from '@/lib/relevanceEngine';
import { generateImpactReport } from '@/lib/impactChainGenerator';
import { KeralaImpactReport } from '@/lib/types';

export const revalidate = 900; // 15 min ISR

export async function GET() {
  try {
    // Fetch everything in parallel
    const [aggregated, exchangeRates, oilPrices] = await Promise.all([
      fetchAllGlobalEvents(),
      fetchExchangeRates(),
      fetchOilPrices(),
    ]);

    // Process each event through relevance engine
    const reports: KeralaImpactReport[] = [];
    const relevantEvents: { event: typeof aggregated.events[0]; relevance: ReturnType<typeof checkKeralaRelevance> }[] = [];

    for (const event of aggregated.events) {
      const relevance = checkKeralaRelevance(event);

      if (relevance.isRelevant) {
        relevantEvents.push({ event, relevance });
        const report = await generateImpactReport({
          event,
          relevance,
          exchangeRates,
          skipLLM: true, // skip heavy LLM to return response instantly
        });
        reports.push(report);
      }
    }

    // Sort by severity desc, then timestamp desc
    reports.sort((a, b) => {
      if (b.severity !== a.severity) return b.severity - a.severity;
      return new Date(b.event.timestamp).getTime() - new Date(a.event.timestamp).getTime();
    });

    // Background Trigger: Automatically kick off the heavy LLM analysis for events from the last 2 days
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
                    exchangeRates, 
                    skipLLM: false 
                });
             } catch (e) {
                 console.error("[API Background] LLM preprocessing failed for", report.event.id, e);
             }
          }
        }
      })();
    } catch (e) {
       console.error("Failed to kick off background pre-processing:", e);
    }

    return NextResponse.json({
      reports: reports.slice(0, 30),
      exchangeRates,
      oilPrices,
      meta: {
        totalEventsScanned: aggregated.events.length,
        keralaRelevant: reports.length,
        fetchedAt: aggregated.fetchedAt,
        sourceCounts: aggregated.sourceCounts,
        errors: aggregated.errors,
      },
    });
  } catch (error) {
    console.error('[API/events] Error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch events', reports: [], meta: {} },
      { status: 500 }
    );
  }
}
