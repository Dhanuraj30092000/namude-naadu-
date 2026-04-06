// ============================================
// Nadu Nammude v2 — Travel Advisory Fetcher
// Source: https://www.travel-advisory.info/
// Free, no API key required
// ============================================

import { TravelAdvisory } from '../types';

const ADVISORY_URL = 'https://www.travel-advisory.info/api';

export async function fetchTravelAdvisories(): Promise<TravelAdvisory[]> {
  try {
    const response = await fetch(ADVISORY_URL, {
      next: { revalidate: 86400 }, // 24 hour cache
      headers: { 'User-Agent': 'NaduNammude/2.0' },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.warn(`[TravelAdvisory] HTTP ${response.status}`);
      return [];
    }

    const data = await response.json();

    if (!data.data) return [];

    const advisories: TravelAdvisory[] = [];

    for (const [countryCode, info] of Object.entries(data.data)) {
      const advisory = info as { name: string; advisory: { score: number; sources_active: number; message: string; updated: string } };
      if (advisory?.advisory) {
        advisories.push({
          countryCode,
          countryName: advisory.name || countryCode,
          score: advisory.advisory.score || 0,
          sources: advisory.advisory.sources_active || 0,
          lastUpdated: advisory.advisory.updated || new Date().toISOString(),
        });
      }
    }

    return advisories;
  } catch (err) {
    console.error('[TravelAdvisory] Fetch error:', err);
    return [];
  }
}

export function getAdvisoryForCountry(advisories: TravelAdvisory[], countryCode: string): TravelAdvisory | undefined {
  return advisories.find(a => a.countryCode === countryCode.toUpperCase());
}

export function advisoryScoreToSeverity(score: number): 1 | 2 | 3 | 4 | 5 {
  if (score >= 4.5) return 5;
  if (score >= 3.5) return 4;
  if (score >= 2.5) return 3;
  if (score >= 1.5) return 2;
  return 1;
}

export function advisoryScoreToLabel(score: number): { en: string; ml: string; color: string } {
  if (score >= 4.5) return { en: 'Do Not Travel', ml: 'യാത്ര ചെയ്യരുത്', color: '#ef4444' };
  if (score >= 3.5) return { en: 'Reconsider Travel', ml: 'യാത്ര പുനഃപരിശോധിക്കുക', color: '#f97316' };
  if (score >= 2.5) return { en: 'Exercise Caution', ml: 'ജാഗ്രത പാലിക്കുക', color: '#f59e0b' };
  if (score >= 1.5) return { en: 'Normal Precautions', ml: 'സാധാരണ മുൻകരുതൽ', color: '#3b82f6' };
  return { en: 'Safe', ml: 'സുരക്ഷിതം', color: '#10b981' };
}
