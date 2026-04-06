// ============================================
// Nadu Nammude v2 — GDACS Disaster Feed Fetcher
// Source: https://www.gdacs.org/
// Free, no API key required
// ============================================

import { GlobalEvent, EventType } from '../types';

const GDACS_FEED_URL = 'https://www.gdacs.org/xml/rss.xml';

function mapGdacsAlertLevel(level: string): 1 | 2 | 3 | 4 | 5 {
  switch (level?.toLowerCase()) {
    case 'red': return 5;
    case 'orange': return 4;
    case 'green': return 2;
    default: return 3;
  }
}

function mapGdacsEventType(type: string): EventType {
  const t = type?.toLowerCase() || '';
  if (t.includes('eq') || t.includes('earthquake')) return 'natural_disaster';
  if (t.includes('tc') || t.includes('cyclone') || t.includes('typhoon') || t.includes('hurricane')) return 'climate_event';
  if (t.includes('fl') || t.includes('flood')) return 'natural_disaster';
  if (t.includes('vo') || t.includes('volcano')) return 'natural_disaster';
  if (t.includes('dr') || t.includes('drought')) return 'climate_event';
  if (t.includes('wf') || t.includes('wildfire') || t.includes('fire')) return 'climate_event';
  if (t.includes('ts') || t.includes('tsunami')) return 'natural_disaster';
  return 'natural_disaster';
}

function extractTag(xml: string, tag: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)<\\/${tag}>`, 'i');
  const match = xml.match(regex);
  return match ? match[1].trim() : null;
}

function extractAttr(xml: string, tag: string, attr: string): string | null {
  const regex = new RegExp(`<${tag}[^>]*\\s${attr}=["']([^"']*)["']`, 'i');
  const match = xml.match(regex);
  return match ? match[1] : null;
}

export async function fetchGDACSEvents(): Promise<GlobalEvent[]> {
  try {
    const response = await fetch(GDACS_FEED_URL, {
      next: { revalidate: 900 }, // 15 min cache
      headers: {
        'User-Agent': 'NaduNammude/2.0 (Kerala Impact Monitor)',
        Accept: 'application/rss+xml, application/xml, text/xml',
      },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.warn(`[GDACS] HTTP ${response.status}`);
      return [];
    }

    const xml = await response.text();
    const events: GlobalEvent[] = [];

    const itemRegex = /<item>[\s\S]*?<\/item>/g;
    let match;

    while ((match = itemRegex.exec(xml)) !== null) {
      const itemXml = match[0];

      const title = extractTag(itemXml, 'title') || 'Unknown disaster event';
      const description = extractTag(itemXml, 'description') || '';
      const link = extractTag(itemXml, 'link') || '';
      const pubDate = extractTag(itemXml, 'pubDate') || new Date().toISOString();

      // GDACS-specific fields
      const alertLevel = extractTag(itemXml, 'gdacs:alertlevel') ||
                         extractAttr(itemXml, 'gdacs:alertlevel', 'value') || 'green';
      const country = extractTag(itemXml, 'gdacs:country') || '';
      const eventType = extractTag(itemXml, 'gdacs:eventtype') || '';
      const iso3 = extractTag(itemXml, 'gdacs:iso3') || '';

      // Coordinates
      const latStr = extractTag(itemXml, 'geo:lat') || extractTag(itemXml, 'gdacs:lat');
      const lngStr = extractTag(itemXml, 'geo:long') || extractTag(itemXml, 'gdacs:lng');

      const lat = latStr ? parseFloat(latStr) : undefined;
      const lng = lngStr ? parseFloat(lngStr) : undefined;

      // Convert ISO3 to ISO2 (rough mapping for key countries)
      const countryCode = iso3ToIso2(iso3) || iso3.substring(0, 2).toUpperCase();

      let hash = 0;
      const seed = link || title;
      for (let i = 0; i < seed.length; i++) {
        hash = ((hash << 5) - hash) + seed.charCodeAt(i);
        hash |= 0;
      }
      const stableId = `gdacs-${Math.abs(hash)}-${events.length}`;

      events.push({
        id: stableId,
        title: cleanText(title),
        country: country || 'Unknown',
        countryCode,
        eventType: mapGdacsEventType(eventType),
        severity: mapGdacsAlertLevel(alertLevel),
        timestamp: normalizeDate(pubDate),
        sourceUrl: link,
        source: 'gdacs',
        description: cleanText(description),
        coordinates: lat !== undefined && lng !== undefined ? { lat, lng } : undefined,
      });
    }

    return events;
  } catch (err) {
    console.error('[GDACS] Fetch error:', err);
    return [];
  }
}

function cleanText(text: string): string {
  return text
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeDate(dateStr: string): string {
  try {
    const d = new Date(dateStr);
    if (!isNaN(d.getTime())) return d.toISOString();
  } catch {}
  return new Date().toISOString();
}

// Common ISO3 to ISO2 mapping for countries relevant to Kerala
function iso3ToIso2(iso3: string): string | null {
  const map: Record<string, string> = {
    ARE: 'AE', SAU: 'SA', QAT: 'QA', KWT: 'KW', BHR: 'BH', OMN: 'OM',
    USA: 'US', GBR: 'GB', CAN: 'CA', AUS: 'AU', DEU: 'DE', ITA: 'IT',
    SGP: 'SG', MYS: 'MY', LKA: 'LK', MDV: 'MV', IND: 'IN',
    IRN: 'IR', IRQ: 'IQ', RUS: 'RU', UKR: 'UA', CHN: 'CN',
    EGY: 'EG', YEM: 'YE', PAN: 'PA', IDN: 'ID', BRA: 'BR',
    NGA: 'NG', VEN: 'VE', TUR: 'TR', JPN: 'JP', KOR: 'KR',
    PAK: 'PK', BGD: 'BD', MMR: 'MM', NPL: 'NP', PHL: 'PH',
    THA: 'TH', VNM: 'VN', AFG: 'AF', SYR: 'SY', LBN: 'LB',
    JOR: 'JO', PSE: 'PS', ISR: 'IL', ZAF: 'ZA', KEN: 'KE',
    ETH: 'ET', SOM: 'SO', SDN: 'SD', LBY: 'LY', DZA: 'DZ',
    MAR: 'MA', TUN: 'TN', MEX: 'MX', ARG: 'AR', CHL: 'CL',
    COL: 'CO', PER: 'PE', NZL: 'NZ', FRA: 'FR', ESP: 'ES',
    PRT: 'PT', NLD: 'NL', BEL: 'BE', CHE: 'CH', AUT: 'AT',
    SWE: 'SE', NOR: 'NO', DNK: 'DK', FIN: 'FI', POL: 'PL',
    GRC: 'GR', HUN: 'HU', CZE: 'CZ', ROU: 'RO', BGR: 'BG',
  };
  return map[iso3?.toUpperCase()] || null;
}
