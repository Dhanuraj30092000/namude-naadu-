'use client';

import { useState } from 'react';
import {
  DOMESTIC_MIGRATION,
  SECTOR_WORKER_PROFILES,
} from '@/lib/keralaWorkerStats';

// =============================================
// KeralaStatsPanel — verified real-world data
// Sources: RBI, KMS 2023, PLFS 2023-24, NCRB
// =============================================

type Tab = 'economy' | 'nri' | 'costOfLiving' | 'workers' | 'policy';

const RISK_COLORS: Record<string, string> = {
  'Very High': 'text-red-400 bg-red-500/10 border-red-500/30',
  'High': 'text-orange-400 bg-orange-500/10 border-orange-500/30',
  'Medium': 'text-amber-400 bg-amber-500/10 border-amber-500/30',
  'Low': 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
};

function StatCard({ label, value, sub, icon, highlight }: {
  label: string; value: string; sub?: string; icon: string; highlight?: boolean;
}) {
  return (
    <div className={`rounded-xl border p-4 flex flex-col gap-1 transition-all duration-200 hover:scale-[1.02] ${
      highlight
        ? 'border-teal-500/40 bg-teal-500/10'
        : 'border-white/10 bg-white/5'
    }`}>
      <div className="text-2xl">{icon}</div>
      <div className={`text-lg font-bold leading-tight ${highlight ? 'text-teal-300' : 'text-white'}`}>
        {value}
      </div>
      <div className="text-xs text-white/50 leading-snug">{label}</div>
      {sub && <div className="text-xs text-white/35 mt-1">{sub}</div>}
    </div>
  );
}

function TabButton({ label, icon, active, onClick }: {
  id: Tab; label: string; icon: string; active: boolean; onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 whitespace-nowrap ${
        active
          ? 'bg-teal-500 text-white shadow-lg shadow-teal-500/25'
          : 'text-white/60 hover:text-white hover:bg-white/10'
      }`}
    >
      <span>{icon}</span>
      <span className="hidden sm:inline">{label}</span>
    </button>
  );
}

export function KeralaStatsPanel() {
  const [activeTab, setActiveTab] = useState<Tab>('economy');

  const tabs: { id: Tab; label: string; icon: string }[] = [
    { id: 'economy',     label: 'Economy',        icon: '📊' },
    { id: 'nri',         label: 'NRI / Gulf',      icon: '✈️' },
    { id: 'costOfLiving',label: 'Cost of Living',  icon: '🏠' },
    { id: 'workers',     label: 'Worker Profiles', icon: '👷' },
    { id: 'policy',      label: 'Policy Impact',   icon: '⚖️' },
  ];

  return (
    <section className="mt-12 mb-8">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-1 h-8 rounded-full bg-gradient-to-b from-teal-400 to-teal-600" />
          <h2 className="text-xl font-bold text-white">Kerala at a Glance</h2>
          <span className="text-xs px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-400 border border-teal-500/30 font-medium">
            Verified Data
          </span>
        </div>
        <p className="text-sm text-white/50 ml-4">
          All figures sourced from RBI, Kerala Migration Survey 2023, PLFS 2023-24, NCRB, Kerala State Planning Board
        </p>
      </div>

      {/* Tab bar */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2 scrollbar-hide">
        {tabs.map(t => (
          <TabButton
            key={t.id}
            id={t.id}
            label={t.label}
            icon={t.icon}
            active={activeTab === t.id}
            onClick={() => setActiveTab(t.id)}
          />
        ))}
      </div>

      {/* Tab content */}
      <div className="rounded-2xl border border-white/10 bg-white/3 p-6 backdrop-blur-sm">

        {/* ── ECONOMY ─────────────────────────────── */}
        {activeTab === 'economy' && (
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
              Kerala Macro Snapshot (FY 2024-25)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 mb-6">
              <StatCard icon="💰" label="Per Capita Income" value="₹3,08,338/yr" sub="7th in India" highlight />
              <StatCard icon="📈" label="GSDP" value="₹12.48L crore" sub="6.19% real growth" />
              <StatCard icon="😟" label="Unemployment Rate" value="7.2%" sub="vs 3.2% national — more than double" />
              <StatCard icon="🌾" label="Avg Farm HH Income" value="₹28,984/mo" sub="Situation Assessment Survey 2024-25" />
              <StatCard icon="🏦" label="NR Bank Deposits" value="₹2.86L crore" sub="As of Dec 2024 (RBI)" highlight />
              <StatCard icon="🔥" label="Peak Inflation 2025" value="9.49%" sub="vs 1.33% national (Dec 2025)" />
              <StatCard icon="⚖️" label="Fiscal Deficit" value="₹30,000+ crore" sub="3.2% of GSDP target" />
              <StatCard icon="🏥" label="Private Hospital Beds" value="70% private" sub="Out-of-pocket health: highest in South India" />
            </div>
            <div className="mt-4 p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 text-sm text-amber-300/80 leading-relaxed">
              <span className="font-semibold text-amber-300">Key Tension: </span>
              Kerala has India&apos;s 7th highest per capita income (₹3.08L/yr) — but also one of India&apos;s{' '}
              highest inflation rates (9.49% in Dec 2025), highest unemployment (7.2%), and highest{' '}
              out-of-pocket healthcare costs. The wealth is real — but so are the pressures.
            </div>
          </div>
        )}

        {/* ── NRI / GULF ──────────────────────────── */}
        {activeTab === 'nri' && (
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
              Kerala NRI &amp; Remittance Economy
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              <StatCard icon="✈️" label="Keralites Working Abroad" value="~30 lakh" sub="Kerala Migration Survey 2023" highlight />
              <StatCard icon="💸" label="Annual Remittances" value="$23.4 Billion" sub="19.7% of India's total inward remittances" highlight />
              <StatCard icon="🏘️" label="Families Dependent" value="38 lakh" sub="Directly receiving Gulf remittances" />
              <StatCard icon="🌍" label="In GCC Countries" value="80%" sub="UAE, Saudi, Qatar, Kuwait, Bahrain, Oman" />
              <StatCard icon="📊" label="Remittance as % GSDP" value="~20%" sub="Of Kerala's total state GDP" />
              <StatCard icon="↩️" label="Return Migration Rise" value="+38.3%" sub="Largest rise since survey began (2018–2023)" />
            </div>

            {/* Family Impact */}
            <h4 className="text-sm font-semibold text-white/50 mb-3 mt-4">Human Cost of Migration</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { icon: '👶', title: 'Gulf Syndrome', desc: 'Children in migrant HH show 2× higher rates of anxiety, depression, and behavioural disorders (documented in Kerala research)' },
                { icon: '👩', title: 'Wives\' Time Poverty', desc: 'Spouses left behind manage 100% of home, finances, children alone — high loneliness and exhaustion documented' },
                { icon: '👴', title: 'Elderly Living Alone', desc: 'Both children abroad, grandchildren in cities — thousands of elderly parents with remittance money but no family presence' },
                { icon: '🔄', title: 'Re-migration Cycle', desc: 'Returnees borrow ₹2–4 lakh again and leave again — social pressure to maintain status drives repeat migration' },
              ].map(item => (
                <div key={item.title} className="flex gap-3 p-3 rounded-xl border border-white/8 bg-white/5">
                  <span className="text-2xl flex-shrink-0">{item.icon}</span>
                  <div>
                    <div className="text-sm font-semibold text-white mb-1">{item.title}</div>
                    <div className="text-xs text-white/55 leading-relaxed">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Nationalization risk */}
            <div className="mt-4 p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-sm text-red-300/80 leading-relaxed">
              <span className="font-semibold text-red-300">⚠️ Saudization / Emiratization Risk: </span>
              ~5 lakh Kerala workers are in roles now being added to nationalization lists.
              Return migration rose 38.3% between 2018–2023 — before the latest acceleration.
              Sectors at risk: Retail, Tourism, Admin, Engineering, Hospitality.
            </div>
          </div>
        )}

        {/* ── COST OF LIVING ──────────────────────── */}
        {activeTab === 'costOfLiving' && (
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
              Typical Middle-Class Kerala Family of 4 — Monthly Budget
            </h3>
            <div className="space-y-2 mb-6">
              {[
                { label: 'Rent (2BHK, small town)', amount: 18000, pct: 43, color: 'bg-purple-500' },
                { label: 'Groceries & vegetables', amount: 7000, pct: 17, color: 'bg-emerald-500' },
                { label: 'EMI or savings', amount: 5000, pct: 12, color: 'bg-blue-500' },
                { label: 'Transport (fuel/auto/bus)', amount: 3000, pct: 7, color: 'bg-amber-500' },
                { label: 'School fees + private tuition', amount: 4000, pct: 10, color: 'bg-indigo-500' },
                { label: 'Utilities (electricity, internet, gas)', amount: 2500, pct: 6, color: 'bg-teal-500' },
                { label: 'Routine healthcare', amount: 2000, pct: 5, color: 'bg-red-500' },
              ].map(item => (
                <div key={item.label} className="flex items-center gap-3">
                  <div className="w-36 text-xs text-white/60 text-right flex-shrink-0 leading-tight">{item.label}</div>
                  <div className="flex-1 bg-white/10 rounded-full h-2.5 overflow-hidden">
                    <div
                      className={`h-2.5 rounded-full ${item.color} transition-all duration-700`}
                      style={{ width: `${item.pct}%` }}
                    />
                  </div>
                  <div className="w-20 text-xs font-semibold text-white text-right flex-shrink-0">
                    ₹{item.amount.toLocaleString('en-IN')}
                  </div>
                </div>
              ))}
              <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                <span className="text-sm text-white/70">Total Monthly</span>
                <span className="text-lg font-bold text-teal-300">₹41,500+</span>
              </div>
            </div>

            {/* Healthcare emergency */}
            <h4 className="text-sm font-semibold text-white/50 mb-3">Healthcare Emergency Cost</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <StatCard icon="🏥" label="Private ICU (per day)" value="₹25,000" sub="Range: ₹15K–50K/day" />
              <StatCard icon="💉" label="Major Surgery (Private)" value="₹8–15 lakh" sub="vs ₹2 lakh in govt hospital" />
              <StatCard icon="🚨" label="Medical Debt" value="#1 Crisis Cause" sub="Top reason for family financial collapse" highlight />
            </div>
            <div className="mt-3 p-3 rounded-xl border border-white/10 bg-white/5 text-xs text-white/50 leading-relaxed">
              <span className="text-white/70 font-medium">3 years ago</span> the same family managed on ~₹32,000/month.
              Kerala&apos;s 9.49% inflation peak in 2025 added ~₹9,500/month in real costs.
              A salary that didn&apos;t rise 25% in 3 years means you&apos;re effectively poorer.
            </div>
          </div>
        )}

        {/* ── WORKER PROFILES ─────────────────────── */}
        {activeTab === 'workers' && (
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
              Kerala Worker Segments — Who They Are &amp; What Threatens Them
            </h3>
            <div className="space-y-3">
              {SECTOR_WORKER_PROFILES.map(profile => (
                <div key={profile.segment} className="rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <div className="font-semibold text-white text-sm">{profile.segment}</div>
                      <div className="text-xs text-white/45 mt-0.5">{profile.count_estimate} workers</div>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-white/50">Avg earnings:</span>
                      <span className="text-sm font-bold text-teal-300">
                        ₹{(
                          (profile as { avgMonthlyEarning_INR?: number; avgMonthlyIncome_INR?: number })
                            .avgMonthlyEarning_INR ||
                          (profile as { avgMonthlyIncome_INR?: number }).avgMonthlyIncome_INR ||
                          0
                        ).toLocaleString('en-IN')}/mo
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border font-medium ${RISK_COLORS[profile.riskLevel] ?? 'text-white/50'}`}>
                        {profile.riskLevel} risk
                      </span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {profile.topRisks.map(risk => (
                      <span key={risk} className="text-xs px-2 py-1 rounded-lg bg-white/8 text-white/60 border border-white/10">
                        {risk}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── POLICY IMPACT ───────────────────────── */}
        {activeTab === 'policy' && (
          <div>
            <h3 className="text-sm font-semibold text-white/60 uppercase tracking-wider mb-4">
              Policy Decisions That Directly Affect Kerala Families
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-6">
              <StatCard icon="📋" label="PSC Rank Lists Pending" value="350+" sub="Verified: Kerala Assembly data" highlight />
              <StatCard icon="👥" label="PSC Candidates Waiting" value="4.5 lakh+" sub="Many have crossed age limits" highlight />
              <StatCard icon="💸" label="GST Revenue Risk" value="₹8,000–10,000 cr" sub="Potential annual loss from rationalization" />
              <StatCard icon="📈" label="Central Tax Share Increase" value="1.925% → 2.382%" sub="16th Finance Commission (positive)" />
              <StatCard icon="🚫" label="Labour Codes" value="Refused" sub="Kerala refuses central Labour Codes" />
              <StatCard icon="👷" label="Guest Workers Registered" value="4.2 lakh" sub="of 30–35 lakh in Kerala (Oct 2025)" />
            </div>

            {/* Returnee Crisis */}
            <h4 className="text-sm font-semibold text-white/50 mb-3">Gulf Returnee Crisis (Verified)</h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-4">
              <StatCard icon="🆘" label="Suicides (Jan 2021–Mar 2025)" value="39,962" sub="Kerala Assembly data" />
              <StatCard icon="📊" label="Unemployed Suicides" value="15.5% of India" sub="Kerala's share nationally (NCRB 2023)" />
              <StatCard icon="↩️" label="Return Migration Rise" value="+38.3%" sub="Highest ever rise (KMS 2023)" />
            </div>

            {/* Domestic migration at risk */}
            <div className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5 space-y-2">
              <div className="text-sm font-semibold text-amber-300">Keralites Inside India — At Risk</div>
              <div className="text-xs text-amber-300/70 leading-relaxed">
                <strong>5–8 lakh Keralites</strong> work in Bangalore, Chennai, and Mumbai.
                Karnataka&apos;s proposed job-reservation bill would affect them directly.
                Kerala&apos;s own unemployment rate (7.2%) means there&apos;s nowhere safe to return to.
              </div>
              <div className="flex flex-wrap gap-2 mt-2">
                {DOMESTIC_MIGRATION.challenges.map(c => (
                  <span key={c} className="text-xs px-2 py-1 rounded bg-amber-500/10 text-amber-300/70 border border-amber-500/20">
                    {c}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-3 text-xs text-white/35 text-right">
              Sources: RBI · KMS 2023 · PLFS 2023-24 · NCRB 2023 · Kerala Assembly · Kerala Budget 2025-26
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
