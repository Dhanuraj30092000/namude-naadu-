// ============================================
// Nadu Nammude v2 — USGS Earthquake API Fetcher
// Source: https://earthquake.usgs.gov/
// Free, no API key required
// ============================================

import { GlobalEvent } from '../types';

// Get M4.5+ earthquakes from last 7 days
const USGS_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/4.5_week.geojson';

export async function fetchUSGSEarthquakes(): Promise<GlobalEvent[]> {
  try {
    const response = await fetch(USGS_URL, {
      next: { revalidate: 900 }, // 15 min cache
      headers: { 'User-Agent': 'NaduNammude/2.0' },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.warn(`[USGS] HTTP ${response.status}`);
      return [];
    }

    const data = await response.json();
    const events: GlobalEvent[] = [];

    if (!data.features) return [];

    for (const feature of data.features) {
      const props = feature.properties;
      const coords = feature.geometry?.coordinates;

      const magnitude = props.mag || 0;
      const place = props.place || 'Unknown location';
      const time = props.time ? new Date(props.time).toISOString() : new Date().toISOString();
      const url = props.url || '';
      const tsunami = props.tsunami || 0;

      // Determine severity from magnitude
      let severity: 1 | 2 | 3 | 4 | 5;
      if (magnitude >= 7.5) severity = 5;
      else if (magnitude >= 6.5) severity = 4;
      else if (magnitude >= 5.5) severity = 3;
      else if (magnitude >= 5.0) severity = 2;
      else severity = 1;

      // Boost severity if tsunami warning
      if (tsunami > 0 && severity < 5) severity = (severity + 1) as 1 | 2 | 3 | 4 | 5;

      // Try to extract country from place string
      const country = extractCountryFromPlace(place);
      const countryCode = placeToCountryCode(place);

      let stableId = `usgs-${props.code || feature.id}-${events.length}`;
      if (!props.code && !feature.id) {
        let hash = 0;
        const seed = url || place;
        for (let i = 0; i < seed.length; i++) {
          hash = ((hash << 5) - hash) + seed.charCodeAt(i);
          hash |= 0;
        }
        stableId = `usgs-${Math.abs(hash)}-${events.length}`;
      }

      events.push({
        id: stableId,
        title: `M${magnitude.toFixed(1)} Earthquake — ${place}`,
        country,
        countryCode,
        eventType: 'natural_disaster',
        severity,
        timestamp: time,
        sourceUrl: url,
        source: 'usgs',
        description: `Magnitude ${magnitude.toFixed(1)} earthquake at depth ${coords?.[2]?.toFixed(1) || '?'}km. ${tsunami > 0 ? 'TSUNAMI WARNING issued.' : ''}`,
        coordinates: coords ? { lat: coords[1], lng: coords[0] } : undefined,
      });
    }

    return events;
  } catch (err) {
    console.error('[USGS] Fetch error:', err);
    return [];
  }
}

function extractCountryFromPlace(place: string): string {
  // USGS format: "123km SSE of Cityname, Country"
  const parts = place.split(',');
  if (parts.length >= 2) {
    return parts[parts.length - 1].trim();
  }
  // Sometimes it's just a region name
  if (place.toLowerCase().includes('india')) return 'India';
  if (place.toLowerCase().includes('iran')) return 'Iran';
  return place;
}

function placeToCountryCode(place: string): string {
  const p = place.toLowerCase();
  const mapping: [string, string][] = [
    ['india', 'IN'], ['iran', 'IR'], ['iraq', 'IQ'], ['turkey', 'TR'], ['türkiye', 'TR'],
    ['japan', 'JP'], ['indonesia', 'ID'], ['philippines', 'PH'], ['china', 'CN'],
    ['pakistan', 'PK'], ['afghanistan', 'AF'], ['nepal', 'NP'], ['bangladesh', 'BD'],
    ['myanmar', 'MM'], ['sri lanka', 'LK'], ['maldives', 'MV'],
    ['united arab emirates', 'AE'], ['uae', 'AE'], ['saudi arabia', 'SA'],
    ['qatar', 'QA'], ['kuwait', 'KW'], ['bahrain', 'BH'], ['oman', 'OM'],
    ['usa', 'US'], ['united states', 'US'], ['california', 'US'], ['alaska', 'US'],
    ['chile', 'CL'], ['mexico', 'MX'], ['peru', 'PE'], ['colombia', 'CO'],
    ['greece', 'GR'], ['italy', 'IT'], ['russia', 'RU'], ['papua new guinea', 'PG'],
    ['fiji', 'FJ'], ['tonga', 'TO'], ['new zealand', 'NZ'], ['australia', 'AU'],
    ['solomon islands', 'SB'], ['vanuatu', 'VU'],
  ];

  for (const [keyword, code] of mapping) {
    if (p.includes(keyword)) return code;
  }
  return 'XX';
}
