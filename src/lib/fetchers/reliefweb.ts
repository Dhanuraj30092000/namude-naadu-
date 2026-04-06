// ============================================
// Nadu Nammude v2 — ReliefWeb API Fetcher
// Source: https://api.reliefweb.int/v1/
// Free, no API key required
// ============================================

import { GlobalEvent, EventType } from '../types';

const RELIEFWEB_URL = 'https://api.reliefweb.int/v1/disasters';

function mapReliefWebType(type: string): EventType {
  const t = type?.toLowerCase() || '';
  if (t.includes('earthquake')) return 'natural_disaster';
  if (t.includes('flood')) return 'natural_disaster';
  if (t.includes('cyclone') || t.includes('storm') || t.includes('hurricane') || t.includes('typhoon')) return 'climate_event';
  if (t.includes('drought')) return 'climate_event';
  if (t.includes('volcano')) return 'natural_disaster';
  if (t.includes('tsunami')) return 'natural_disaster';
  if (t.includes('epidemic') || t.includes('pandemic') || t.includes('disease')) return 'disease_outbreak';
  if (t.includes('conflict') || t.includes('war')) return 'conflict';
  if (t.includes('fire') || t.includes('wildfire')) return 'climate_event';
  if (t.includes('cold') || t.includes('heat') || t.includes('wave')) return 'climate_event';
  if (t.includes('landslide') || t.includes('mudslide')) return 'natural_disaster';
  if (t.includes('famine') || t.includes('food')) return 'food_price_shock';
  return 'natural_disaster';
}

function mapReliefWebSeverity(status: string): 1 | 2 | 3 | 4 | 5 {
  const s = status?.toLowerCase() || '';
  if (s.includes('alert') || s.includes('ongoing')) return 4;
  if (s.includes('past')) return 2;
  return 3;
}

interface RWCountry {
  id?: number;
  name?: string;
  iso3?: string;
}

// ISO3 to ISO2 for common countries
const ISO3_TO_ISO2: Record<string, string> = {
  ARE: 'AE', SAU: 'SA', QAT: 'QA', KWT: 'KW', BHR: 'BH', OMN: 'OM',
  USA: 'US', GBR: 'GB', CAN: 'CA', AUS: 'AU', DEU: 'DE', ITA: 'IT',
  SGP: 'SG', MYS: 'MY', LKA: 'LK', MDV: 'MV', IND: 'IN',
  IRN: 'IR', IRQ: 'IQ', RUS: 'RU', UKR: 'UA', CHN: 'CN',
  EGY: 'EG', YEM: 'YE', IDN: 'ID', BRA: 'BR', NGA: 'NG',
  TUR: 'TR', JPN: 'JP', KOR: 'KR', PAK: 'PK', BGD: 'BD',
  MMR: 'MM', NPL: 'NP', PHL: 'PH', THA: 'TH', VNM: 'VN',
  AFG: 'AF', SYR: 'SY', LBN: 'LB', JOR: 'JO', PSE: 'PS',
  ISR: 'IL', ZAF: 'ZA', KEN: 'KE', ETH: 'ET', SOM: 'SO',
  SDN: 'SD', LBY: 'LY', MEX: 'MX', ARG: 'AR', CHL: 'CL',
  COL: 'CO', PER: 'PE', NZL: 'NZ', FRA: 'FR', ESP: 'ES',
};

export async function fetchReliefWebEvents(): Promise<GlobalEvent[]> {
  // API v1 has been discontinued, skip for now.
  return [];
  try {
    const params = new URLSearchParams({
      appname: 'nadunammude',
      'filter[field]': 'status',
      'filter[value]': 'ongoing',
      limit: '20',
      sort: 'date:desc',
      'fields[include][]': 'name,date,country,type,status,url',
    });

    const response = await fetch(`${RELIEFWEB_URL}?${params}`, {
      next: { revalidate: 1800 }, // 30 min cache
      headers: { 
        'User-Agent': 'NaduNammude/2.0',
        'Accept': 'application/json'
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.warn(`[ReliefWeb] HTTP ${response.status}`);
      return [];
    }

    const data = await response.json();
    const events: GlobalEvent[] = [];

    if (!data.data) return [];

    for (const item of data.data) {
      const fields = item.fields || {};
      const title = fields.name || 'Unknown humanitarian event';
      const date = fields.date?.created || new Date().toISOString();
      const status = fields.status || '';
      const url = fields.url || `https://reliefweb.int/disaster/${item.id}`;

      // Get countries
      const countries: RWCountry[] = fields.country || [];
      const primaryCountry = countries[0];
      const countryName = primaryCountry?.name || 'Unknown';
      const iso3 = primaryCountry?.iso3 || '';
      const countryCode = ISO3_TO_ISO2[iso3] || iso3.substring(0, 2).toUpperCase();

      // Get disaster types
      const types = fields.type || [];
      const primaryType = types[0]?.name || '';

      events.push({
        id: `reliefweb-${item.id || Date.now()}-${events.length}`,
        title,
        country: countryName,
        countryCode,
        eventType: mapReliefWebType(primaryType),
        severity: mapReliefWebSeverity(status),
        timestamp: new Date(date).toISOString(),
        sourceUrl: url,
        source: 'reliefweb',
        description: `${primaryType} — ${countryName}. Status: ${status}.`,
      });
    }

    return events;
  } catch (err) {
    console.error('[ReliefWeb] Fetch error:', err);
    return [];
  }
}
