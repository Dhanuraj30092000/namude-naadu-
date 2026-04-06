'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { KeralaImpactReport, ExchangeRates, EVENT_TYPE_META, IMPACT_TYPE_META, AffectedGroup, HiddenConnection, AnalysisDimension, SEVERITY_META } from '@/lib/types';
import SeverityBadge, { SeverityDots } from '@/components/SeverityBadge';

interface Props {
  report: KeralaImpactReport;
  exchangeRates: ExchangeRates | null;
}

function countryFlag(code: string): string {
  if (!code || code === 'XX') return '🌍';
  try {
    const pts = code.toUpperCase().split('').map(c => 127397 + c.charCodeAt(0));
    return String.fromCodePoint(...pts);
  } catch { return '🌍'; }
}

const LEVEL_ICONS: Record<string, { icon: string; label: string; labelMl: string; color: string }> = {
  global:    { icon: '🌍', label: 'Global Event',   labelMl: 'ആഗോള സംഭവം',   color: '#6366f1' },
  region:    { icon: '🗺️', label: 'Regional Effect', labelMl: 'പ്രാദേശിക ഫലം', color: '#8b5cf6' },
  india:     { icon: '🇮🇳', label: 'India Impact',   labelMl: 'ഇന്ത്യാ ആഘാതം', color: '#f59e0b' },
  kerala:    { icon: '🌴', label: 'Kerala Effect',   labelMl: 'കേരള ഫലം',      color: '#10b981' },
  district:  { icon: '📍', label: 'District Level',  labelMl: 'ജില്ലാ തലം',    color: '#14b8a6' },
  you:       { icon: '👤', label: 'You',             labelMl: 'നിങ്ങൾ',       color: '#ef4444' },
  community: { icon: '👥', label: 'Community',       labelMl: 'സമൂഹം',         color: '#f97316' },
  family:    { icon: '👨‍👩‍👧‍👦', label: 'Family',     labelMl: 'കുടുംബം',       color: '#e11d48' },
};

// ── Affected Groups Panel ─────────────────────────────────────────────────────

function AffectedGroupsPanel({ groups, lang }: { groups: AffectedGroup[]; lang: 'en' | 'ml' }) {
  if (groups.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-rose-400 to-rose-600" />
        <h3 className="text-lg font-bold text-white/90">
          {lang === 'en' ? 'Who Is Affected' : 'ആരെ ബാധിക്കുന്നു'}
        </h3>
        <span className="text-xs px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 font-bold">
          {groups.length} {lang === 'en' ? 'groups' : 'ഗ്രൂപ്പുകൾ'}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {groups.map((group, i) => {
          const sevMeta = SEVERITY_META[group.severityForGroup];
          return (
            <div
              key={i}
              className="relative rounded-xl border p-4 transition-all duration-300 hover:scale-[1.01] overflow-hidden"
              style={{
                borderColor: `${sevMeta.color}25`,
                background: `linear-gradient(135deg, ${sevMeta.color}08 0%, transparent 60%)`,
              }}
            >
              {/* Severity strip */}
              <div className="absolute top-0 left-0 w-1 h-full rounded-l-xl" style={{ backgroundColor: sevMeta.color }} />

              <div className="flex items-start gap-3 pl-2">
                <span className="text-2xl flex-shrink-0">{group.icon}</span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="text-sm font-semibold text-white/90 leading-tight">
                      {lang === 'en' ? group.groupName : group.groupNameMl}
                    </span>
                    <SeverityDots severity={group.severityForGroup} />
                  </div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-[10px] font-mono text-white/40">{group.estimatedCount}</span>
                    <span className="text-[10px] text-white/25">•</span>
                    <span className="text-[10px] text-white/30">{group.location}</span>
                  </div>
                  <p className="text-xs text-white/50 leading-relaxed">
                    {lang === 'en' ? group.impactDescription : group.impactDescriptionMl}
                  </p>

                  {/* Group-specific actions */}
                  {group.specificActions.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {group.specificActions.map((action, j) => (
                        <span key={j} className="text-[9px] px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400/70 border border-emerald-500/20">
                          {action.icon} {lang === 'en' ? action.action : (action.actionMl || action.action)}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ── Hidden Connections Panel ──────────────────────────────────────────────────

function HiddenConnectionsPanel({ connections, lang }: { connections: HiddenConnection[]; lang: 'en' | 'ml' }) {
  if (connections.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-violet-400 to-violet-600" />
        <h3 className="text-lg font-bold text-white/90">
          {lang === 'en' ? 'Hidden Connections' : 'മറഞ്ഞിരിക്കുന്ന ബന്ധങ്ങൾ'}
        </h3>
        <span className="text-[10px] px-2 py-0.5 rounded-full bg-violet-500/20 text-violet-400 border border-violet-500/30 font-medium">
          {lang === 'en' ? 'What others miss' : 'മറ്റുള്ളവർ കാണാത്തത്'}
        </span>
      </div>

      <div className="space-y-4">
        {connections.map((conn, i) => (
          <div key={i} className="rounded-xl border border-violet-500/15 bg-violet-500/[0.04] p-5">
            {/* Chain visualization */}
            <div className="flex items-center flex-wrap gap-1 mb-3">
              {conn.chain.map((step, j) => (
                <span key={j} className="flex items-center gap-1">
                  <span className="text-xs px-2.5 py-1 rounded-lg bg-white/[0.06] border border-white/[0.08] text-white/70 font-medium whitespace-nowrap">
                    {step}
                  </span>
                  {j < conn.chain.length - 1 && (
                    <svg className="w-3.5 h-3.5 text-violet-400/50 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  )}
                </span>
              ))}
            </div>

            {/* Explanation */}
            <p className="text-xs text-white/40 leading-relaxed pl-1">
              {lang === 'en' ? conn.explanation : conn.explanationMl}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Dimensions Checked Panel ─────────────────────────────────────────────────

function DimensionsPanel({ dimensions, lang }: { dimensions: AnalysisDimension[]; lang: 'en' | 'ml' }) {
  const relevantDims = dimensions.filter(d => d.isRelevant);
  if (relevantDims.length === 0) return null;

  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-8 rounded-full bg-gradient-to-b from-sky-400 to-sky-600" />
        <h3 className="text-lg font-bold text-white/90">
          {lang === 'en' ? 'Analysis Dimensions' : 'വിശകലന മാനങ്ങൾ'}
        </h3>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {dimensions.map((dim, i) => (
          <div
            key={i}
            className={`rounded-xl border p-3 transition-all ${
              dim.isRelevant
                ? 'border-sky-500/25 bg-sky-500/[0.06]'
                : 'border-white/[0.04] bg-white/[0.01] opacity-40'
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <span className="text-lg">{dim.icon}</span>
              <span className={`text-[10px] font-bold uppercase tracking-wider ${dim.isRelevant ? 'text-sky-400' : 'text-white/30'}`}>
                {lang === 'en' ? dim.label : dim.labelMl}
              </span>
            </div>
            {dim.isRelevant && (
              <p className="text-[10px] text-white/40 leading-relaxed line-clamp-2">
                {lang === 'en' ? dim.summary : dim.summaryMl}
              </p>
            )}
            {!dim.isRelevant && (
              <p className="text-[10px] text-white/20">{lang === 'en' ? 'No connection' : 'ബന്ധമില്ല'}</p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function EventDetailClient({ report }: Props) {
  const [visibleSteps, setVisibleSteps] = useState(0);
  const [lang, setLang] = useState<'en' | 'ml'>('en');

  const { event, impactChain, affectedDistricts, severity, impactType, whatToDo, sources, historicalSimilar, diasporaContext, exchangeRateContext, affectedGroups, dimensions, hiddenConnections } = report;
  const eventMeta = EVENT_TYPE_META[event.eventType];
  const impactMeta = IMPACT_TYPE_META[impactType];

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleSteps(prev => {
        if (prev >= impactChain.length) { clearInterval(timer); return prev; }
        return prev + 1;
      });
    }, 350);
    return () => clearInterval(timer);
  }, [impactChain.length]);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Back link */}
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-xs text-white/30 hover:text-white/60 transition-colors mb-6"
      >
        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
        </svg>
        Back to all events
      </Link>

      {/* Language toggle */}
      <div className="flex justify-end mb-4">
        <div className="flex items-center gap-1 bg-white/[0.04] rounded-lg border border-white/[0.06] p-0.5">
          <button
            onClick={() => setLang('en')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-all ${
              lang === 'en' ? 'bg-white/[0.1] text-white/90' : 'text-white/40 hover:text-white/60'
            }`}
          >
            English
          </button>
          <button
            onClick={() => setLang('ml')}
            className={`px-3 py-1 rounded-md text-xs font-medium transition-all font-malayalam ${
              lang === 'ml' ? 'bg-white/[0.1] text-white/90' : 'text-white/40 hover:text-white/60'
            }`}
          >
            മലയാളം
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="mb-8 animate-fadeIn">
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className="text-3xl">{countryFlag(event.countryCode)}</span>
          <SeverityBadge severity={severity} size="lg" />
          <span
            className="text-xs font-bold px-2.5 py-1 rounded-lg border"
            style={{ color: eventMeta.color, borderColor: `${eventMeta.color}30`, backgroundColor: `${eventMeta.color}10` }}
          >
            {eventMeta.icon} {eventMeta.label}
          </span>
          <span
            className="text-xs font-medium px-2 py-1 rounded-lg border"
            style={{ color: impactMeta.color, borderColor: `${impactMeta.color}25`, backgroundColor: `${impactMeta.color}08` }}
          >
            {impactMeta.icon} {impactMeta.label}
          </span>
          {affectedGroups.length > 0 && (
            <span className="text-xs font-medium px-2 py-1 rounded-lg border border-rose-500/25 bg-rose-500/10 text-rose-400">
              👥 {affectedGroups.length} groups affected
            </span>
          )}
        </div>

        <h1 className="text-2xl sm:text-3xl font-bold text-white/95 leading-tight mb-3">
          {event.title}
        </h1>
        <p className="text-base text-white/50 leading-relaxed mb-4">
          {lang === 'en' ? report.summaryEn : report.summaryMl}
        </p>

        <div className="flex items-center gap-4">
          <time className="text-xs text-white/30 font-mono">
            {new Date(event.timestamp).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </time>
          {event.sourceUrl && (
            <a href={event.sourceUrl} target="_blank" rel="noopener noreferrer" className="text-xs text-white/30 hover:text-white/60 flex items-center gap-1 transition-colors">
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Source
            </a>
          )}
        </div>
      </div>

      {/* Analysis Dimensions — overview */}
      <DimensionsPanel dimensions={dimensions} lang={lang} />

      {/* Who Is Affected — NEW */}
      <AffectedGroupsPanel groups={affectedGroups} lang={lang} />

      {/* Hidden Connections — NEW */}
      <HiddenConnectionsPanel connections={hiddenConnections} lang={lang} />

      {/* Diaspora context */}
      {diasporaContext && (
        <div className="mb-8 p-5 rounded-2xl border border-teal-500/20 bg-teal-500/[0.05]">
          <h3 className="text-sm font-bold text-teal-400 mb-3 flex items-center gap-2">
            <span>👷</span>
            {lang === 'en' ? 'Kerala Workers in' : 'കേരള തൊഴിലാളികൾ'} {diasporaContext.country}
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3 rounded-xl bg-black/20 border border-white/5">
              <div className="text-[10px] text-white/40 uppercase tracking-wider mb-1">{lang === 'en' ? 'Total Workers' : 'ആകെ തൊഴിലാളികൾ'}</div>
              <div className="text-lg font-bold text-teal-300">{diasporaContext.totalWorkers.toLocaleString()}</div>
            </div>
            <div className="p-3 rounded-xl bg-black/20 border border-white/5">
              <div className="text-[10px] text-white/40 uppercase tracking-wider mb-1">{lang === 'en' ? 'Avg Remittance' : 'ശരാശരി റെമിറ്റൻസ്'}</div>
              <div className="text-lg font-bold text-teal-300">₹{diasporaContext.avgMonthlyRemittance_INR.toLocaleString()}/mo</div>
            </div>
            <div className="p-3 rounded-xl bg-black/20 border border-white/5">
              <div className="text-[10px] text-white/40 uppercase tracking-wider mb-1">{lang === 'en' ? 'Top Districts' : 'പ്രധാന ജില്ലകൾ'}</div>
              <div className="text-xs text-white/70">{diasporaContext.topDistricts.slice(0, 3).join(', ')}</div>
            </div>
            <div className="p-3 rounded-xl bg-black/20 border border-white/5">
              <div className="text-[10px] text-white/40 uppercase tracking-wider mb-1">{lang === 'en' ? 'Key Sectors' : 'പ്രധാന മേഖലകൾ'}</div>
              <div className="text-xs text-white/70">{diasporaContext.topSectors.slice(0, 3).join(', ')}</div>
            </div>
          </div>
        </div>
      )}

      {/* Exchange rate context */}
      {exchangeRateContext && (
        <div className="mb-8 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
          <div className="flex items-center gap-2">
            <span className="text-sm">💱</span>
            <span className="text-xs text-white/50">
              1 {exchangeRateContext.currency} = <span className="font-bold text-white/80 font-mono">₹{exchangeRateContext.rate.toFixed(2)}</span> INR
            </span>
          </div>
        </div>
      )}

      {/* Impact Chain */}
      <div className="mb-10">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
            {lang === 'en' ? 'Impact Chain' : 'ആഘാത ശൃംഖല'}
          </span>
          <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        </div>

        <div className="space-y-5">
          {impactChain.map((step, index) => {
            const levelMeta = LEVEL_ICONS[step.level] || LEVEL_ICONS['global'];
            const isLast = index === impactChain.length - 1;
            const isVisible = index < visibleSteps;

            return (
              <div key={index} className="relative">
                {index > 0 && (
                  <div className="absolute left-6 -top-5 w-[2px] h-5 bg-gradient-to-b from-white/5 to-white/10" />
                )}
                <div
                  className={`relative rounded-2xl border p-5 transition-all duration-700 ease-out ${
                    isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                  } ${
                    isLast
                      ? 'bg-gradient-to-br from-amber-500/[0.12] via-orange-500/[0.08] to-red-500/[0.05] border-amber-500/30 shadow-lg shadow-amber-900/10'
                      : 'bg-white/[0.03] border-white/[0.06] hover:border-white/[0.1]'
                  }`}
                  style={{ transitionDelay: `${index * 200}ms` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${isLast ? 'bg-amber-500/20' : 'bg-white/5'}`}>
                      {levelMeta.icon}
                    </div>
                    <div>
                      <span className={`text-[10px] font-bold uppercase tracking-[0.15em] ${isLast ? 'text-amber-400' : 'text-white/40'}`}>
                        {levelMeta.label}
                      </span>
                      <span className="text-[10px] text-white/20 ml-2 font-malayalam">{levelMeta.labelMl}</span>
                    </div>
                    {isLast && (
                      <span className="ml-auto text-[10px] font-bold uppercase tracking-widest text-amber-400/70 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
                        {lang === 'en' ? 'This affects you' : 'ഇത് നിങ്ങളെ ബാധിക്കുന്നു'}
                      </span>
                    )}
                  </div>

                  <h3 className={`text-base font-semibold leading-snug mb-2 ${isLast ? 'text-amber-50' : 'text-white/85'}`}>
                    {step.headline}
                  </h3>
                  <p className={`text-sm leading-relaxed mb-3 ${isLast ? 'text-amber-100/60' : 'text-white/45'}`}>
                    {step.explanation}
                  </p>
                  {step.stat && (
                    <div className={`inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-mono ${
                      isLast ? 'bg-amber-500/15 text-amber-300 border border-amber-500/20' : 'bg-white/[0.04] text-white/60 border border-white/[0.06]'
                    }`}>
                      📊 {step.stat}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Affected Districts */}
      {affectedDistricts.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-bold text-white/60 mb-3 flex items-center gap-2">
            <span>📍</span>
            {lang === 'en' ? 'Affected Kerala Districts' : 'ബാധിത കേരള ജില്ലകൾ'}
          </h3>
          <div className="flex flex-wrap gap-2">
            {affectedDistricts.map(d => (
              <span key={d} className="text-xs px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.08] text-white/60">
                {d}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* What To Do */}
      {whatToDo.length > 0 && (
        <div className="mb-8 p-5 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05]">
          <h3 className="text-sm font-bold text-emerald-400 mb-4 flex items-center gap-2">
            <span>✅</span>
            {lang === 'en' ? 'What Should You Do Right Now' : 'ഇപ്പോൾ നിങ്ങൾ എന്ത് ചെയ്യണം'}
          </h3>
          <div className="space-y-3">
            {whatToDo.map((item, i) => (
              <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-black/20 border border-white/5">
                <span className="text-lg flex-shrink-0">{item.icon || '•'}</span>
                <div className="flex-1">
                  <p className="text-sm text-white/70">{lang === 'en' ? item.action : (item.actionMl || item.action)}</p>
                  {item.contact && (
                    <p className="text-xs text-emerald-400/80 font-mono mt-1">{item.contact}</p>
                  )}
                  {item.url && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-xs text-emerald-400/60 hover:text-emerald-400 mt-1 inline-flex items-center gap-1">
                      Visit website →
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Historical Similar */}
      {historicalSimilar && historicalSimilar.length > 0 && (
        <div className="mb-8">
          <h3 className="text-sm font-bold text-white/60 mb-4 flex items-center gap-2">
            <span>📚</span>
            {lang === 'en' ? 'When Something Like This Happened Before' : 'മുമ്പ് ഇതുപോലെ സംഭവിച്ചപ്പോൾ'}
          </h3>
          <div className="space-y-3">
            {historicalSimilar.map((h, i) => (
              <div key={i} className="p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-xs font-bold text-white/60">{h.title}</span>
                  <span className="text-[10px] text-white/30 font-mono">{h.year}</span>
                </div>
                <p className="text-xs text-white/40 leading-relaxed">{h.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sources */}
      <div className="mb-8">
        <h3 className="text-xs font-bold text-white/40 uppercase tracking-wider mb-3">
          {lang === 'en' ? 'Sources' : 'ഉറവിടങ്ങൾ'}
        </h3>
        <div className="flex flex-wrap gap-2">
          {sources.map((s, i) => (
            <span key={i} className="text-[10px] px-2 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-white/40">
              {s.url ? (
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="hover:text-white/60">{s.name}</a>
              ) : s.name}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
