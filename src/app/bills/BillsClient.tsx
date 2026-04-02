'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Bill, BillStatus } from '@/lib/types';
import { LiveBillItem } from '@/lib/billsFetcher';

interface BillsClientProps {
  bills: Bill[];
  liveBills: LiveBillItem[];
}

const statusConfig: Record<
  BillStatus,
  { label: string; icon: string; color: string; bg: string; border: string }
> = {
  passed: {
    label: 'Passed',
    icon: '✅',
    color: 'text-emerald-400',
    bg: 'bg-emerald-500/10',
    border: 'border-emerald-500/20',
  },
  pending: {
    label: 'Pending',
    icon: '⏳',
    color: 'text-amber-400',
    bg: 'bg-amber-500/10',
    border: 'border-amber-500/20',
  },
  implemented: {
    label: 'Implemented',
    icon: '🟢',
    color: 'text-blue-400',
    bg: 'bg-blue-500/10',
    border: 'border-blue-500/20',
  },
};

const filters = [
  { label: 'All', value: 'all' },
  { label: 'Central', value: 'central' },
  { label: 'State', value: 'state' },
  { label: 'Passed', value: 'passed' },
  { label: 'Pending', value: 'pending' },
];

function BillCard({ bill }: { bill: Bill }) {
  const status = statusConfig[bill.status];

  return (
    <div className="group rounded-2xl border border-white/[0.06] bg-white/[0.025] p-5 hover:border-white/[0.1] hover:bg-white/[0.04] transition-all duration-300">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <span
            className={`text-[10px] font-bold uppercase tracking-[0.12em] px-2 py-0.5 rounded-md ${
              bill.level === 'central'
                ? 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'
                : 'bg-teal-500/10 text-teal-400 border border-teal-500/20'
            }`}
          >
            {bill.level === 'central' ? '🇮🇳 Central' : '🌴 Kerala'}
          </span>
        </div>
        <span
          className={`inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${status.bg} ${status.color} ${status.border}`}
        >
          <span>{status.icon}</span>
          {status.label}
        </span>
      </div>

      <h3 className="text-[15px] font-semibold text-white/85 leading-snug mb-2">
        {bill.name}
      </h3>

      <p className="text-sm text-white/40 leading-relaxed mb-4">
        {bill.summary}
      </p>

      <div className="flex items-center justify-between">
        <time className="text-[10px] text-white/20 font-mono">
          {new Date(bill.date).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
          })}
        </time>
        {bill.impactChainId && (
          <Link
            href={`/impact/${bill.impactChainId}`}
            className="text-xs text-amber-400/60 hover:text-amber-400 transition-colors flex items-center gap-1"
          >
            View impact chain
            <svg
              className="w-3 h-3"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M13 7l5 5m0 0l-5 5m5-5H6"
              />
            </svg>
          </Link>
        )}
      </div>
    </div>
  );
}

export default function BillsClient({ bills, liveBills }: BillsClientProps) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filteredBills = bills.filter((bill) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'central' || activeFilter === 'state')
      return bill.level === activeFilter;
    return bill.status === activeFilter;
  });

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <div className="mb-8 animate-fadeIn">
        <div className="flex items-center gap-2 mb-2">
          <span className="text-2xl">📜</span>
          <h1 className="text-2xl sm:text-3xl font-bold text-white/90">
            Bill Tracker
          </h1>
        </div>
        <p className="text-sm text-white/40 max-w-xl">
          Recent bills and policies from Kerala and Central government —
          explained in plain language.
        </p>
      </div>

      {/* Live from PRS India */}
      {liveBills.length > 0 && (
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-5">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
              </span>
              <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-white/30">
                Live from PRS India
              </h2>
            </div>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-amber-500/15 to-transparent" />
            <a
              href="https://prsindia.org/bills"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[10px] text-amber-400/50 hover:text-amber-400 transition-colors flex items-center gap-1"
            >
              prsindia.org
              <svg
                className="w-3 h-3"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                />
              </svg>
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {liveBills.slice(0, 6).map((bill, i) => (
              <a
                key={`${bill.title}-${i}`}
                href={bill.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col p-4 rounded-xl border border-amber-500/[0.08] bg-amber-500/[0.02] hover:bg-amber-500/[0.05] hover:border-amber-500/[0.15] transition-all duration-300"
                id={`prs-bill-${i}`}
              >
                <div className="flex items-start gap-2 mb-2">
                  <span className="text-amber-400/40 text-xs font-mono mt-0.5 flex-shrink-0">
                    ⚖️
                  </span>
                  <h4 className="text-sm text-white/60 group-hover:text-white/85 transition-colors leading-snug line-clamp-2 flex-1">
                    {bill.title}
                  </h4>
                </div>
                {bill.summary && (
                  <p className="text-[11px] text-white/25 line-clamp-2 mb-3 leading-relaxed">
                    {bill.summary}
                  </p>
                )}
                <div className="flex items-center justify-between mt-auto">
                  <span className="text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-amber-500/10 text-amber-400/70">
                    {bill.category}
                  </span>
                  <time className="text-[10px] text-white/15 font-mono">
                    {new Date(bill.pubDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </time>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* Divider */}
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-white/30">
          Curated Bills
        </h2>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
      </div>

      {/* Filters */}
      <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2">
        {filters.map((filter) => (
          <button
            key={filter.value}
            onClick={() => setActiveFilter(filter.value)}
            id={`bill-filter-${filter.value}`}
            className={`
              px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap
              transition-all duration-300 border
              ${
                activeFilter === filter.value
                  ? 'bg-white/[0.08] text-white/90 border-white/[0.12]'
                  : 'bg-white/[0.02] text-white/40 border-white/[0.04] hover:bg-white/[0.05]'
              }
            `}
          >
            {filter.label}
          </button>
        ))}
      </div>

      {/* Bills grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredBills.map((bill, i) => (
          <div
            key={bill.id}
            className="animate-fadeInUp"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <BillCard bill={bill} />
          </div>
        ))}
      </div>

      {filteredBills.length === 0 && (
        <div className="text-center py-16">
          <span className="text-4xl mb-4 block">📭</span>
          <p className="text-white/30 text-sm">No bills match this filter.</p>
        </div>
      )}
    </div>
  );
}
