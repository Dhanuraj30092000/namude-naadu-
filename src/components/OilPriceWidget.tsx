'use client';

import { OilPrice } from '@/lib/types';
import { oilPriceImpactForKerala } from '@/lib/fetchers/oilPrice';

interface OilPriceWidgetProps {
  prices: OilPrice[];
}

export default function OilPriceWidget({ prices }: OilPriceWidgetProps) {
  const brent = prices.find(p => p.type === 'brent');

  if (!brent) return null;

  const impact = oilPriceImpactForKerala(brent.price);
  const isUp = brent.change24h > 0;

  return (
    <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-4">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <span className="text-sm">🛢️</span>
          <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/40">
            Brent Crude Oil
          </h3>
        </div>
        <span
          className="text-[9px] font-semibold px-2 py-0.5 rounded-full border"
          style={{
            color: impact.color,
            borderColor: `${impact.color}30`,
            backgroundColor: `${impact.color}10`,
          }}
        >
          {impact.level}
        </span>
      </div>

      <div className="flex items-end gap-3 mb-2">
        <span className="text-2xl font-bold text-white/90 font-mono">
          ${brent.price.toFixed(2)}
        </span>
        <span
          className={`text-sm font-semibold font-mono ${
            isUp ? 'text-red-400' : 'text-emerald-400'
          }`}
        >
          {isUp ? '↑' : '↓'} ${Math.abs(brent.change24h).toFixed(2)} ({Math.abs(brent.changePct24h).toFixed(1)}%)
        </span>
      </div>

      <p className="text-[11px] text-white/40 leading-relaxed">
        {impact.description}
      </p>
    </div>
  );
}
