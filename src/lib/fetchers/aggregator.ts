// ============================================
// Nadu Nammude v2 — Event Aggregator
// Combines all API sources into unified feed
// ============================================

import { GlobalEvent } from '../types';
import { fetchGDACSEvents } from './gdacs';
import { fetchUSGSEarthquakes } from './usgs';
import { fetchReliefWebEvents } from './reliefweb';
import { fetchGDELTEvents } from './gdelt';

export interface AggregatedData {
  events: GlobalEvent[];
  fetchedAt: string;
  sourceCounts: Record<string, number>;
  errors: string[];
}

export async function fetchAllGlobalEvents(): Promise<AggregatedData> {
  const errors: string[] = [];
  const allEvents: GlobalEvent[] = [];

  // Each fetcher gets a 6-second hard guarantee
  const safeFetch = <T>(fn: () => Promise<T>, name: string, fallback: T): Promise<T> =>
    Promise.race([
      fn().catch(e => { errors.push(`${name}: ${e.message}`); return fallback; }),
      new Promise<T>(resolve => setTimeout(() => { errors.push(`${name}: timeout`); resolve(fallback); }, 6000)),
    ]);

  // Fetch from all free sources in parallel
  const results = await Promise.allSettled([
    safeFetch(fetchGDACSEvents, 'GDACS', []),
    safeFetch(fetchUSGSEarthquakes, 'USGS', []),
    safeFetch(fetchReliefWebEvents, 'ReliefWeb', []),
    safeFetch(fetchGDELTEvents, 'GDELT', []),
  ]);

  // Collect all successful results
  for (const result of results) {
    if (result.status === 'fulfilled' && Array.isArray(result.value)) {
      allEvents.push(...result.value);
    } else if (result.status === 'rejected') {
      errors.push(`Source failed: ${result.reason}`);
    }
  }

  // Deduplicate events
  const deduped = deduplicateEvents(allEvents);

  // Sort by severity (highest first), then by timestamp (newest first)
  deduped.sort((a, b) => {
    if (b.severity !== a.severity) return b.severity - a.severity;
    return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime();
  });

  // Count events per source
  const sourceCounts: Record<string, number> = {};
  for (const event of deduped) {
    sourceCounts[event.source] = (sourceCounts[event.source] || 0) + 1;
  }

  return {
    events: deduped,
    fetchedAt: new Date().toISOString(),
    sourceCounts,
    errors,
  };
}

function deduplicateEvents(events: GlobalEvent[]): GlobalEvent[] {
  const seen = new Map<string, GlobalEvent>();

  for (const event of events) {
    // Create a dedup key from normalized title + country
    const key = normalizeForDedup(event.title) + ':' + event.countryCode;

    if (seen.has(key)) {
      // Keep the one with higher severity or more recent timestamp
      const existing = seen.get(key)!;
      if (event.severity > existing.severity ||
          (event.severity === existing.severity &&
           new Date(event.timestamp) > new Date(existing.timestamp))) {
        seen.set(key, event);
      }
    } else {
      seen.set(key, event);
    }
  }

  return Array.from(seen.values());
}

function normalizeForDedup(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}
