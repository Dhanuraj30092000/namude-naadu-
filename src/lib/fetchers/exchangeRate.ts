// ============================================
// Nadu Nammude v2 — Exchange Rate Fetcher
// Free open API, no key required
// ============================================

import { ExchangeRates } from '../types';

// Using open.er-api.com (free, no key, limited calls)
const BASE_URL = 'https://open.er-api.com/v6/latest/INR';

// All currencies relevant to Kerala diaspora
export const KERALA_CURRENCIES = ['AED', 'SAR', 'QAR', 'KWD', 'BHD', 'OMR', 'USD', 'GBP', 'CAD', 'AUD', 'EUR', 'SGD', 'MYR', 'LKR', 'MVR'] as const;

export const CURRENCY_LABELS: Record<string, string> = {
  AED: '🇦🇪 AED',
  SAR: '🇸🇦 SAR',
  QAR: '🇶🇦 QAR',
  KWD: '🇰🇼 KWD',
  BHD: '🇧🇭 BHD',
  OMR: '🇴🇲 OMR',
  USD: '🇺🇸 USD',
  GBP: '🇬🇧 GBP',
  CAD: '🇨🇦 CAD',
  AUD: '🇦🇺 AUD',
  EUR: '🇪🇺 EUR',
  SGD: '🇸🇬 SGD',
  MYR: '🇲🇾 MYR',
  LKR: '🇱🇰 LKR',
  MVR: '🇲🇻 MVR',
};

export async function fetchExchangeRates(): Promise<ExchangeRates | null> {
  try {
    const response = await fetch(BASE_URL, {
      next: { revalidate: 3600 }, // 1 hour cache
      headers: { 'User-Agent': 'NaduNammude/2.0' },
      signal: AbortSignal.timeout(10000),
    });

    if (!response.ok) {
      console.warn(`[ExchangeRate] HTTP ${response.status}`);
      return null;
    }

    const data = await response.json();

    if (data.result !== 'success' || !data.rates) {
      console.warn('[ExchangeRate] Invalid response');
      return null;
    }

    // Invert rates: API gives INR->X, we want X->INR (how many INR per 1 unit of foreign currency)
    const invertedRates: Record<string, number> = {};
    for (const currency of KERALA_CURRENCIES) {
      if (data.rates[currency]) {
        invertedRates[currency] = parseFloat((1 / data.rates[currency]).toFixed(4));
      }
    }

    return {
      base: 'INR',
      timestamp: data.time_last_update_utc || new Date().toISOString(),
      rates: invertedRates,
    };
  } catch (err) {
    console.error('[ExchangeRate] Fetch error:', err);
    return null;
  }
}

// Get how much INR you get for 1 unit of a foreign currency
export function getINRPerUnit(rates: ExchangeRates, currencyCode: string): number | null {
  return rates.rates[currencyCode] || null;
}

// Fallback static rates (conservative estimates for when API is unavailable)
export const FALLBACK_RATES: Record<string, number> = {
  AED: 22.85,
  SAR: 22.38,
  QAR: 23.06,
  KWD: 273.0,
  BHD: 222.7,
  OMR: 218.1,
  USD: 83.95,
  GBP: 106.5,
  CAD: 62.0,
  AUD: 54.5,
  EUR: 91.0,
  SGD: 63.0,
  MYR: 17.8,
  LKR: 0.27,
  MVR: 5.43,
};
