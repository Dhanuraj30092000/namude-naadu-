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

    for (const event of aggregated.events) {
      const relevance = checkKeralaRelevance(event);

      if (relevance.isRelevant) {
        const report = await generateImpactReport({
          event,
          relevance,
          exchangeRates,
        });
        reports.push(report);
      }
    }

    // Sort by severity desc, then timestamp desc
    reports.sort((a, b) => {
      if (b.severity !== a.severity) return b.severity - a.severity;
      return new Date(b.event.timestamp).getTime() - new Date(a.event.timestamp).getTime();
    });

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
