'use client';

import { LiveNewsItem } from '@/lib/types';

interface LiveTickerProps {
  items: LiveNewsItem[];
}

const SOURCE_COLORS: Record<string, string> = {
  'The Hindu': '#2563eb',
  'Mathrubhumi': '#dc2626',
  'Manorama': '#7c3aed',
  'DD News': '#0891b2',
  'PIB': '#059669',
  'PRS India': '#d97706',
};

export default function LiveTicker({ items }: LiveTickerProps) {
  if (!items || items.length === 0) return null;

  return (
    <div className="relative overflow-hidden bg-white/[0.02] border-b border-white/[0.04] py-2.5">
      <div className="flex items-center">
        {/* Live badge */}
        <div className="flex-shrink-0 flex items-center gap-2 px-4 border-r border-white/[0.08]">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500" />
          </span>
          <span className="text-[10px] font-bold uppercase tracking-[0.15em] text-red-400/80">
            Live
          </span>
        </div>

        {/* Scrolling ticker */}
        <div className="overflow-hidden flex-1 ml-3">
          <div className="animate-ticker flex items-center gap-8 whitespace-nowrap">
            {items.concat(items).map((item, i) => {
              const srcColor = SOURCE_COLORS[item.source] || '#6b7280';
              return (
                <a
                  key={`${item.title}-${i}`}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs text-white/50 hover:text-white/80 transition-colors"
                >
                  <span className="text-white/20">●</span>
                  <span
                    className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded"
                    style={{
                      backgroundColor: `${srcColor}18`,
                      color: srcColor,
                    }}
                  >
                    {item.source}
                  </span>
                  <span className="max-w-[300px] truncate">{item.title}</span>
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
