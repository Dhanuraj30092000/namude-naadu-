'use client';

import { useState } from 'react';

const GOV_SOURCES = [
  {
    category: 'Kerala Government',
    icon: '🌴',
    color: '#10b981',
    sources: [
      {
        name: 'Kerala Gazette',
        url: 'https://www.keralagazette.gov.in',
        description: 'Official government notifications & orders',
        icon: '📜',
      },
      {
        name: 'Kerala Legislature',
        url: 'https://www.niyamasabha.org',
        description: 'State assembly bills & proceedings',
        icon: '🏛️',
      },
      {
        name: 'Kerala PSC',
        url: 'https://www.keralapsc.gov.in/notifications',
        description: 'Govt job notifications & rank lists',
        icon: '📋',
      },
      {
        name: 'Kerala Budget',
        url: 'https://finance.kerala.gov.in',
        description: 'State budget documents & fiscal data',
        icon: '💰',
      },
      {
        name: 'Kerala Economic Review',
        url: 'https://spb.kerala.gov.in',
        description: 'Annual economic statistics (PDF)',
        icon: '📊',
      },
    ],
  },
  {
    category: 'Central Government',
    icon: '🇮🇳',
    color: '#f59e0b',
    sources: [
      {
        name: 'PRS India',
        url: 'https://prsindia.org/bills',
        description: 'Bill tracker & legislative research',
        icon: '⚖️',
      },
      {
        name: 'India Budget',
        url: 'https://www.indiabudget.gov.in',
        description: 'Union budget documents & data',
        icon: '📑',
      },
      {
        name: 'Lok Sabha',
        url: 'https://loksabha.nic.in',
        description: 'Parliament bills & press releases',
        icon: '🏛️',
      },
      {
        name: 'Rajya Sabha',
        url: 'https://rajyasabha.nic.in',
        description: 'Upper house proceedings',
        icon: '🏛️',
      },
      {
        name: 'Ministry of Health',
        url: 'https://mohfw.gov.in',
        description: 'Public health data & advisories',
        icon: '🏥',
      },
    ],
  },
  {
    category: 'Economic Data',
    icon: '📈',
    color: '#6366f1',
    sources: [
      {
        name: 'RBI Data',
        url: 'https://rbi.org.in',
        description: 'Inflation, interest rates, forex',
        icon: '🏦',
      },
      {
        name: 'MOSPI / NSSO',
        url: 'https://mospi.gov.in',
        description: 'Labour stats, GDP, employment data',
        icon: '📊',
      },
    ],
  },
];

export default function DataSources() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <section className="mt-12 mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="group flex items-center gap-3 w-full text-left mb-4"
        id="data-sources-toggle"
      >
        <div className="flex items-center gap-2">
          <span className="text-lg">📊</span>
          <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-white/30 group-hover:text-white/50 transition-colors">
            Government Data Sources
          </h2>
        </div>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
        <svg
          className={`w-4 h-4 text-white/20 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      <div
        className={`grid transition-all duration-500 ease-out ${
          isOpen
            ? 'grid-rows-[1fr] opacity-100'
            : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-2">
            {GOV_SOURCES.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl border border-white/[0.05] bg-white/[0.015] p-5"
              >
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-base">{group.icon}</span>
                  <h3
                    className="text-xs font-bold uppercase tracking-[0.12em]"
                    style={{ color: group.color }}
                  >
                    {group.category}
                  </h3>
                </div>

                <div className="space-y-2.5">
                  {group.sources.map((src) => (
                    <a
                      key={src.name}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link flex items-start gap-2.5 p-2.5 -mx-2.5 rounded-xl hover:bg-white/[0.03] transition-all duration-200"
                      id={`data-source-${src.name.toLowerCase().replace(/\s+/g, '-')}`}
                    >
                      <span className="text-sm mt-0.5 flex-shrink-0 opacity-60 group-hover/link:opacity-100 transition-opacity">
                        {src.icon}
                      </span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className="text-xs font-semibold text-white/60 group-hover/link:text-white/80 transition-colors">
                            {src.name}
                          </span>
                          <svg
                            className="w-3 h-3 text-white/15 group-hover/link:text-white/40 transition-colors flex-shrink-0"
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
                        </div>
                        <p className="text-[10px] text-white/25 leading-relaxed mt-0.5">
                          {src.description}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <p className="text-[10px] text-white/15 text-center mt-3">
            All sources are free, publicly accessible government and research portals. No API key needed.
          </p>
        </div>
      </div>
    </section>
  );
}
