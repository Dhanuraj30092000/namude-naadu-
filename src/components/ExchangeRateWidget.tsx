'use client';

import { ExchangeRates } from '@/lib/types';
import { CURRENCY_LABELS, FALLBACK_RATES } from '@/lib/fetchers/exchangeRate';

interface ExchangeRateWidgetProps {
  rates: ExchangeRates | null;
}

export default function ExchangeRateWidget({ rates }: ExchangeRateWidgetProps) {
  // Show top 8 currencies relevant to Kerala
  const displayCurrencies = ['AED', 'SAR', 'USD', 'GBP', 'EUR', 'QAR', 'KWD', 'SGD'] as const;

  const getRateForCurrency = (code: string): number => {
    if (rates?.rates?.[code]) return rates.rates[code];
    return FALLBACK_RATES[code] || 0;
  };

  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-sm">💱</span>
        <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">
          Exchange Rates → INR
        </h3>
        <span className="text-[9px] text-white/20 ml-auto">
          {rates ? 'Live' : 'Estimated'}
        </span>
        {rates && (
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
          </span>
        )}
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
        {displayCurrencies.map((code) => {
          const rate = getRateForCurrency(code);
          const label = CURRENCY_LABELS[code] || code;

          return (
            <div
              key={code}
              className="flex flex-col items-center gap-1 p-2 rounded-lg bg-white/[0.03] border border-white/[0.04] hover:border-white/[0.1] transition-colors"
            >
              <span className="text-[10px] text-white/40 font-medium">{label}</span>
              <span className="text-xs font-bold text-white/80 font-mono">
                ₹{rate > 100 ? rate.toFixed(1) : rate.toFixed(2)}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
