'use client';

import Link from 'next/link';
import { KeralaImpactReport, EVENT_TYPE_META, IMPACT_TYPE_META, SEVERITY_META } from '@/lib/types';
import { SeverityDots } from './SeverityBadge';

interface EventCardProps {
  report: KeralaImpactReport;
  index: number;
}

// Country code to flag emoji
function countryFlag(code: string): string {
  if (!code || code === 'XX') return '🌍';
  try {
    const codePoints = code
      .toUpperCase()
      .split('')
      .map(c => 127397 + c.charCodeAt(0));
    return String.fromCodePoint(...codePoints);
  } catch {
    return '🌍';
  }
}

function timeAgo(timestamp: string): string {
  const diff = Date.now() - new Date(timestamp).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  return new Date(timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' });
}

export default function EventCard({ report, index }: EventCardProps) {
  const { event, severity, impactType, affectedDistricts, summaryEn, diasporaContext, affectedGroups } = report;
  const eventMeta = EVENT_TYPE_META[event.eventType];
  const impactMeta = IMPACT_TYPE_META[impactType];
  const severityMeta = SEVERITY_META[severity];

  return (
    <Link
      href={`/event/${report.id}`}
      prefetch={false}
      className="group block animate-fadeInUp"
      style={{ animationDelay: `${index * 80}ms` }}
      id={`event-card-${report.id}`}
    >
      <div
        className="relative rounded-2xl border p-5 transition-all duration-300 hover:scale-[1.015] hover:shadow-xl cursor-pointer overflow-hidden"
        style={{
          borderColor: `${severityMeta.color}20`,
          background: `linear-gradient(135deg, ${severityMeta.color}08 0%, transparent 60%)`,
        }}
      >
        {/* Severity indicator strip */}
        <div
          className="absolute top-0 left-0 w-1 h-full rounded-l-2xl"
          style={{ backgroundColor: severityMeta.color }}
        />

        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3 pl-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xl">{countryFlag(event.countryCode)}</span>
            <span
              className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md border"
              style={{
                color: eventMeta.color,
                borderColor: `${eventMeta.color}30`,
                backgroundColor: `${eventMeta.color}10`,
              }}
            >
              {eventMeta.icon} {eventMeta.label}
            </span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <SeverityDots severity={severity} />
          </div>
        </div>

        {/* Title */}
        <h3 className="text-sm font-semibold text-white/90 leading-snug mb-2 pl-2 line-clamp-2 group-hover:text-white transition-colors">
          {event.title}
        </h3>

        {/* Summary */}
        <p className="text-xs text-white/40 leading-relaxed mb-3 pl-2 line-clamp-2">
          {summaryEn}
        </p>

        {/* Bottom row */}
        <div className="flex items-center justify-between gap-2 pl-2 flex-wrap">
          <div className="flex items-center gap-2">
            {/* Impact type badge */}
            <span
              className="text-[9px] font-medium px-1.5 py-0.5 rounded border"
              style={{
                color: impactMeta.color,
                borderColor: `${impactMeta.color}25`,
                backgroundColor: `${impactMeta.color}08`,
              }}
            >
              {impactMeta.icon} {impactMeta.label}
            </span>

            {/* Districts count */}
            {affectedDistricts.length > 0 && affectedDistricts[0] !== 'All districts' && (
              <span className="text-[9px] text-white/30 flex items-center gap-1">
                📍 {affectedDistricts.length} district{affectedDistricts.length > 1 ? 's' : ''}
              </span>
            )}

            {/* Affected groups */}
            {affectedGroups && affectedGroups.length > 0 && (
              <span className="text-[9px] text-white/30 flex items-center gap-1">
                👥 {affectedGroups.length} group{affectedGroups.length > 1 ? 's' : ''}
              </span>
            )}

            {/* Worker count */}
            {diasporaContext && (
              <span className="text-[9px] text-white/30 flex items-center gap-1">
                👷 {(diasporaContext.totalWorkers / 1000).toFixed(0)}K workers
              </span>
            )}
          </div>

          <span className="text-[9px] text-white/20 font-mono">
            {timeAgo(event.timestamp)}
          </span>
        </div>

        {/* Hover glow */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl"
          style={{
            background: `radial-gradient(ellipse at 50% 0%, ${severityMeta.color}08, transparent 70%)`,
          }}
        />
      </div>
    </Link>
  );
}
