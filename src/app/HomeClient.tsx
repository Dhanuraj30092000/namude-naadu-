'use client';

import { useState } from 'react';
import { KeralaImpactReport, ExchangeRates, OilPrice } from '@/lib/types';
import EventCard from '@/components/EventCard';
import FilterBar from '@/components/FilterBar';
import ExchangeRateWidget from '@/components/ExchangeRateWidget';
import OilPriceWidget from '@/components/OilPriceWidget';
import { KeralaStatsPanel } from '@/components/KeralaStatsPanel';

interface HomeClientProps {
  initialReports: KeralaImpactReport[];
  exchangeRates: ExchangeRates | null;
  oilPrices: OilPrice[];
  meta: {
    totalEventsScanned: number;
    keralaRelevant: number;
    fetchedAt: string;
    sourceCounts: Record<string, number>;
  };
}

export default function HomeClient({ initialReports, exchangeRates, oilPrices, meta }: HomeClientProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [reports] = useState<KeralaImpactReport[]>(initialReports);

  const filteredReports = activeFilter === 'all'
    ? reports
    : reports.filter(r => r.event.eventType === activeFilter);

  // Count events by type
  const eventCounts: Record<string, number> = {};
  for (const r of reports) {
    eventCounts[r.event.eventType] = (eventCounts[r.event.eventType] || 0) + 1;
  }

  // Stats for hero
  const highSeverity = reports.filter(r => r.severity >= 4).length;

  const countriesAffected = new Set(reports.map(r => r.event.countryCode)).size;

  return (
    <>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        {/* Hero section */}
        <div className="mb-8 animate-fadeIn">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl">🌴</span>
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white/90 tracking-tight">
                നാട് നമ്മുടെ
              </h1>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 font-semibold mt-0.5">
                Global Events → Kerala Impact
              </p>
            </div>
          </div>
          <p className="text-sm sm:text-base text-white/40 max-w-3xl leading-relaxed">
            We monitor every significant world event and show Kerala people exactly how it affects their{' '}
            <span className="text-amber-400/80 font-medium">life</span>,{' '}
            <span className="text-amber-400/80 font-medium">family</span>,{' '}
            <span className="text-amber-400/80 font-medium">money</span>, and{' '}
            <span className="text-amber-400/80 font-medium">safety</span>.
          </p>

          {/* Quick stats */}
          <div className="flex flex-wrap items-center gap-3 mt-5">
            {meta.totalEventsScanned > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                <span className="text-xs">📡</span>
                <span className="text-[11px] text-white/50">
                  <span className="font-bold text-white/70">{meta.totalEventsScanned}</span> events scanned
                </span>
              </div>
            )}
            {meta.keralaRelevant > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/[0.08] border border-amber-500/[0.15]">
                <span className="text-xs">🎯</span>
                <span className="text-[11px] text-amber-400/80">
                  <span className="font-bold text-amber-400">{meta.keralaRelevant}</span> affect Kerala
                </span>
              </div>
            )}
            {highSeverity > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-red-500/[0.08] border border-red-500/[0.15]">
                <span className="text-xs">🔴</span>
                <span className="text-[11px] text-red-400/80">
                  <span className="font-bold text-red-400">{highSeverity}</span> high severity
                </span>
              </div>
            )}
            {countriesAffected > 0 && (
              <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
                <span className="text-xs">🌍</span>
                <span className="text-[11px] text-white/50">
                  <span className="font-bold text-white/70">{countriesAffected}</span> countries
                </span>
              </div>
            )}
            <div className="flex items-center gap-1.5 ml-auto">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-[10px] text-white/30">
                Updated {new Date(meta.fetchedAt).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
          </div>
        </div>

        {/* Exchange Rate + Oil Price row */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-8">
          <div className="lg:col-span-2">
            <ExchangeRateWidget rates={exchangeRates} />
          </div>
          <div>
            <OilPriceWidget prices={oilPrices} />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="mb-6">
          <FilterBar
            activeFilter={activeFilter}
            onFilterChange={setActiveFilter}
            eventCounts={eventCounts}
          />
        </div>

        {/* Events grid */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-5">
            <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-white/30">
              {activeFilter === 'all' ? 'Kerala Impact Events' : `${activeFilter.replace(/_/g, ' ')} Events`}
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            <span className="text-xs text-white/20">
              {filteredReports.length} events
            </span>
          </div>

          {filteredReports.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredReports.map((report, index) => (
                <EventCard key={report.id} report={report} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 rounded-2xl border border-white/[0.04] bg-white/[0.015]">
              <span className="text-4xl mb-4 block">📡</span>
              <p className="text-white/30 text-sm">
                {activeFilter === 'all'
                  ? 'Scanning global sources for Kerala-relevant events...'
                  : `No ${activeFilter.replace(/_/g, ' ')} events affecting Kerala right now.`
                }
              </p>
              <p className="text-white/20 text-xs mt-2">
                Data refreshes every 15 minutes from GDELT, GDACS, USGS, and ReliefWeb.
              </p>
            </div>
          )}
        </div>

        {/* Kerala Stats Dashboard */}
        <KeralaStatsPanel />

        {/* Data sources footer */}
        <div className="mt-8 mb-4 p-4 rounded-xl border border-white/[0.04] bg-white/[0.015]">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm">📊</span>
            <h3 className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/30">
              Data Sources
            </h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { name: 'GDELT Project', count: meta.sourceCounts?.gdelt },
              { name: 'GDACS (UN)', count: meta.sourceCounts?.gdacs },
              { name: 'USGS', count: meta.sourceCounts?.usgs },
              { name: 'ReliefWeb', count: meta.sourceCounts?.reliefweb },
              { name: 'Exchange Rate API' },
              { name: 'Travel Advisory' },
              { name: 'Kerala Migration Survey 2023' },
              { name: 'NORKA-ROOTS' },
              { name: 'RBI' },
            ].map(src => (
              <span
                key={src.name}
                className="text-[10px] px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-white/40"
              >
                {src.name}
                {src.count !== undefined && (
                  <span className="ml-1 text-white/20">({src.count})</span>
                )}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
