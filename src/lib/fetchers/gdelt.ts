// ============================================
// Nadu Nammude v2 — GDELT Event Fetcher
// Source: https://api.gdeltproject.org/
// Free, no API key required
// ============================================

import { GlobalEvent, EventType } from '../types';

// GDELT GKG (Global Knowledge Graph) API
const GDELT_DOC_URL = 'https://api.gdeltproject.org/api/v2/doc/doc';

// CAMEO event codes mapping to our event types
function mapGdeltThemeToEventType(themes: string): EventType {
  const t = themes?.toUpperCase() || '';
  if (t.includes('CONFLICT') || t.includes('MILITARY') || t.includes('WAR') || t.includes('ARMED'))
    return 'conflict';
  if (t.includes('ECON_') || t.includes('RECESSION') || t.includes('UNEMPLOYMENT'))
    return 'economic_crisis';
  if (t.includes('OIL') || t.includes('ENERGY_PRICE') || t.includes('OPEC'))
    return 'oil_price';
  if (t.includes('SHIPPING') || t.includes('MARITIME') || t.includes('PORT'))
    return 'shipping_disruption';
  if (t.includes('DISEASE') || t.includes('HEALTH_PANDEMIC') || t.includes('EPIDEM'))
    return 'disease_outbreak';
  if (t.includes('EARTHQUAKE') || t.includes('FLOOD') || t.includes('TSUNAMI') || t.includes('VOLCANO'))
    return 'natural_disaster';
  if (t.includes('CYCLONE') || t.includes('STORM') || t.includes('DROUGHT') || t.includes('CLIMATE'))
    return 'climate_event';
  if (t.includes('IMMIGRATION') || t.includes('VISA') || t.includes('REFUGEE'))
    return 'visa_law_change';
  if (t.includes('SANCTION'))
    return 'sanctions';
  if (t.includes('POLITICAL') || t.includes('PROTEST') || t.includes('COUP') || t.includes('ELECTION'))
    return 'political_instability';
  if (t.includes('FOOD') || t.includes('FAMINE') || t.includes('AGRICULTURE'))
    return 'food_price_shock';
  if (t.includes('AVIATION') || t.includes('AIRPORT'))
    return 'aviation_disruption';
  if (t.includes('INTERNET') || t.includes('CABLE'))
    return 'internet_outage';
  if (t.includes('BANK') || t.includes('FINANCIAL'))
    return 'banking_disruption';
  return 'political_instability';
}

function mapGdeltToneToSeverity(tone: number): 1 | 2 | 3 | 4 | 5 {
  // GDELT tone: negative = bad. More negative = worse.
  if (tone <= -8) return 5;
  if (tone <= -5) return 4;
  if (tone <= -2) return 3;
  if (tone <= 0) return 2;
  return 1;
}

export async function fetchGDELTEvents(query?: string): Promise<GlobalEvent[]> {
  try {
    // Query for events relevant to Kerala diaspora countries
    const searchQuery = query || '(conflict OR crisis OR earthquake OR disaster OR oil OR sanctions) (UAE OR "Saudi Arabia" OR Qatar OR Kuwait OR Oman OR Bahrain OR India OR Kerala)';

    const params = new URLSearchParams({
      query: searchQuery,
      mode: 'ArtList',
      maxrecords: '20',
      timespan: '72h',
      format: 'json',
      sort: 'DateDesc',
    });

    const response = await fetch(`${GDELT_DOC_URL}?${params}`, {
      next: { revalidate: 900 }, // 15 min cache
      headers: { 'User-Agent': 'NaduNammude/2.0' },
      signal: AbortSignal.timeout(15000),
    });

    if (!response.ok) {
      console.warn(`[GDELT] HTTP ${response.status}`);
      return [];
    }

    const data = await response.json();
    const events: GlobalEvent[] = [];

    if (!data.articles) return [];

    const seen = new Set<string>();

    for (const article of data.articles) {
      const title = article.title || '';
      const url = article.url || '';
      const domain = article.domain || '';
      const seendate = article.seendate || '';
      const language = article.language || 'English';

      // Deduplicate by title prefix
      const titleKey = title.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 50);
      if (seen.has(titleKey)) continue;
      seen.add(titleKey);

      // Try to detect country from title/URL
      const countryInfo = detectCountryFromText(title);
      const tone = article.tone ? parseFloat(article.tone) : -3;

      let hash = 0;
      const seed = url || title;
      for (let i = 0; i < seed.length; i++) {
        hash = ((hash << 5) - hash) + seed.charCodeAt(i);
        hash |= 0;
      }
      const stableId = `gdelt-${Math.abs(hash)}-${events.length}`;

      events.push({
        id: stableId,
        title: title.length > 150 ? title.slice(0, 147) + '...' : title,
        country: countryInfo.name,
        countryCode: countryInfo.code,
        eventType: mapGdeltThemeToEventType(title),
        severity: mapGdeltToneToSeverity(tone),
        timestamp: parseGdeltDate(seendate),
        sourceUrl: url,
        source: 'gdelt',
        description: `Source: ${domain}. Language: ${language}.`,
      });
    }

    return events;
  } catch (err) {
    console.error('[GDELT] Fetch error:', err);
    return [];
  }
}

function parseGdeltDate(dateStr: string): string {
  try {
    // GDELT format: "20260405T123456Z" or similar
    if (dateStr.length >= 8) {
      const year = dateStr.slice(0, 4);
      const month = dateStr.slice(4, 6);
      const day = dateStr.slice(6, 8);
      const hour = dateStr.length >= 10 ? dateStr.slice(9, 11) : '00';
      const min = dateStr.length >= 12 ? dateStr.slice(11, 13) : '00';
      const sec = dateStr.length >= 14 ? dateStr.slice(13, 15) : '00';
      const d = new Date(`${year}-${month}-${day}T${hour}:${min}:${sec}Z`);
      if (!isNaN(d.getTime())) return d.toISOString();
    }
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) return d.toISOString();
  } catch {}
  return new Date().toISOString();
}

function detectCountryFromText(text: string): { name: string; code: string } {
  const t = text.toLowerCase();
  const mapping: [string, string, string][] = [
    ['uae', 'United Arab Emirates', 'AE'],
    ['united arab emirates', 'United Arab Emirates', 'AE'],
    ['dubai', 'United Arab Emirates', 'AE'],
    ['abu dhabi', 'United Arab Emirates', 'AE'],
    ['saudi arabia', 'Saudi Arabia', 'SA'],
    ['saudi', 'Saudi Arabia', 'SA'],
    ['riyadh', 'Saudi Arabia', 'SA'],
    ['qatar', 'Qatar', 'QA'],
    ['doha', 'Qatar', 'QA'],
    ['kuwait', 'Kuwait', 'KW'],
    ['bahrain', 'Bahrain', 'BH'],
    ['oman', 'Oman', 'OM'],
    ['muscat', 'Oman', 'OM'],
    ['iran', 'Iran', 'IR'],
    ['tehran', 'Iran', 'IR'],
    ['iraq', 'Iraq', 'IQ'],
    ['india', 'India', 'IN'],
    ['kerala', 'India', 'IN'],
    ['russia', 'Russia', 'RU'],
    ['ukraine', 'Ukraine', 'UA'],
    ['china', 'China', 'CN'],
    ['yemen', 'Yemen', 'YE'],
    ['houthi', 'Yemen', 'YE'],
    ['red sea', 'Yemen', 'YE'],
    ['suez', 'Egypt', 'EG'],
    ['egypt', 'Egypt', 'EG'],
    ['israel', 'Israel', 'IL'],
    ['gaza', 'Palestine', 'PS'],
    ['palestine', 'Palestine', 'PS'],
    ['lebanon', 'Lebanon', 'LB'],
    ['syria', 'Syria', 'SY'],
    ['turkey', 'Turkey', 'TR'],
    ['pakistan', 'Pakistan', 'PK'],
    ['sri lanka', 'Sri Lanka', 'LK'],
    ['maldives', 'Maldives', 'MV'],
    ['singapore', 'Singapore', 'SG'],
    ['malaysia', 'Malaysia', 'MY'],
    ['japan', 'Japan', 'JP'],
    ['indonesia', 'Indonesia', 'ID'],
    ['philippines', 'Philippines', 'PH'],
    ['united states', 'United States', 'US'],
    ['u.s.', 'United States', 'US'],
    ['uk', 'United Kingdom', 'GB'],
    ['britain', 'United Kingdom', 'GB'],
    ['germany', 'Germany', 'DE'],
    ['france', 'France', 'FR'],
    ['canada', 'Canada', 'CA'],
    ['australia', 'Australia', 'AU'],
  ];

  for (const [keyword, name, code] of mapping) {
    if (t.includes(keyword)) return { name, code };
  }
  return { name: 'Global', code: 'XX' };
}
