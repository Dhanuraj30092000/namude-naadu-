'use client';

import { useState } from 'react';
import { ImpactItem, LiveNewsItem, Topic, TOPIC_COLORS } from '@/lib/types';
import NewsCard from '@/components/NewsCard';
import LiveTicker from '@/components/LiveTicker';
import DataSources from '@/components/DataSources';

interface HomeClientProps {
  impactItems: ImpactItem[];
  keralaNews: LiveNewsItem[];
  nationalNews: LiveNewsItem[];
}

const filterTabs: { label: string; value: string; icon: string }[] = [
  { label: 'All', value: 'all', icon: '📰' },
  { label: 'Health', value: 'Health', icon: '🏥' },
  { label: 'Jobs', value: 'Jobs', icon: '💼' },
  { label: 'Prices', value: 'Prices', icon: '📈' },
  { label: 'Laws', value: 'Laws', icon: '⚖️' },
  { label: 'Gulf', value: 'Gulf', icon: '✈️' },
];

const SOURCE_COLORS: Record<string, string> = {
  'The Hindu': '#2563eb',
  'Mathrubhumi': '#dc2626',
  'Manorama': '#7c3aed',
  'DD News': '#0891b2',
  'PIB': '#059669',
  'PRS India': '#d97706',
  'Google News': '#6b7280',
};

type NewsTab = 'kerala' | 'national';

export default function HomeClient({
  impactItems,
  keralaNews,
  nationalNews,
}: HomeClientProps) {
  const [activeFilter, setActiveFilter] = useState('all');
  const [newsTab, setNewsTab] = useState<NewsTab>('kerala');

  const filteredItems =
    activeFilter === 'all'
      ? impactItems
      : impactItems.filter((item) => item.topic === activeFilter);

  // Combine for ticker
  const tickerItems = [...keralaNews.slice(0, 5), ...nationalNews.slice(0, 5)];
  const activeNewsItems = newsTab === 'kerala' ? keralaNews : nationalNews;

  return (
    <>
      {/* Live ticker */}
      <LiveTicker items={tickerItems} />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero section */}
        <div className="mb-10 animate-fadeIn">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-2xl">🌴</span>
            <h1 className="text-2xl sm:text-3xl font-bold text-white/90 tracking-tight">
              നാട് നമ്മുടെ
            </h1>
          </div>
          <p className="text-base sm:text-lg text-white/40 max-w-2xl leading-relaxed">
            How does world news affect{' '}
            <span className="text-amber-400/80 font-medium">your</span> daily
            life in Kerala? Every story has an impact chain — from global events
            to your kitchen table.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex items-center gap-2 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          {filterTabs.map((tab) => {
            const isActive = activeFilter === tab.value;
            const topicColor =
              tab.value !== 'all'
                ? TOPIC_COLORS[tab.value as Topic]?.color
                : undefined;

            return (
              <button
                key={tab.value}
                onClick={() => setActiveFilter(tab.value)}
                id={`filter-tab-${tab.value}`}
                className={`
                  flex items-center gap-1.5 px-4 py-2 rounded-xl text-sm font-medium
                  whitespace-nowrap transition-all duration-300 border
                  ${
                    isActive
                      ? 'bg-white/[0.08] text-white/90 border-white/[0.12] shadow-lg'
                      : 'bg-white/[0.02] text-white/40 border-white/[0.04] hover:bg-white/[0.05] hover:text-white/60'
                  }
                `}
                style={
                  isActive && topicColor
                    ? {
                        borderColor: `${topicColor}30`,
                        boxShadow: `0 4px 20px ${topicColor}10`,
                      }
                    : undefined
                }
              >
                <span className="text-sm">{tab.icon}</span>
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Impact stories section */}
        <div className="mb-12">
          <div className="flex items-center gap-3 mb-6">
            <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-white/30">
              Impact Stories
            </h2>
            <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            <span className="text-xs text-white/20">
              {filteredItems.length} stories
            </span>
          </div>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredItems.map((item, index) => (
                <div
                  key={item.id}
                  className="animate-fadeInUp"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <NewsCard item={item} index={index} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <span className="text-4xl mb-4 block">🔍</span>
              <p className="text-white/30 text-sm">
                No stories found for this topic yet.
              </p>
            </div>
          )}
        </div>

        {/* Live news section — tabbed Kerala / National */}
        {(keralaNews.length > 0 || nationalNews.length > 0) && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <h2 className="text-sm font-bold uppercase tracking-[0.15em] text-white/30">
                  Latest News
                </h2>
              </div>

              {/* News tabs */}
              <div className="flex items-center gap-1 ml-3">
                <button
                  onClick={() => setNewsTab('kerala')}
                  id="news-tab-kerala"
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    newsTab === 'kerala'
                      ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                      : 'text-white/30 hover:text-white/50 border border-transparent'
                  }`}
                >
                  🌴 Kerala
                  {keralaNews.length > 0 && (
                    <span className="ml-1.5 text-[10px] opacity-60">
                      {keralaNews.length}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setNewsTab('national')}
                  id="news-tab-national"
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all duration-200 ${
                    newsTab === 'national'
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                      : 'text-white/30 hover:text-white/50 border border-transparent'
                  }`}
                >
                  🇮🇳 National
                  {nationalNews.length > 0 && (
                    <span className="ml-1.5 text-[10px] opacity-60">
                      {nationalNews.length}
                    </span>
                  )}
                </button>
              </div>

              <div className="h-[1px] flex-1 bg-gradient-to-r from-white/10 to-transparent" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeNewsItems.slice(0, 10).map((news, i) => {
                const srcColor = SOURCE_COLORS[news.source] || '#6b7280';
                return (
                  <a
                    key={`${news.title}-${i}`}
                    href={news.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-start gap-3 p-4 rounded-xl border border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.08] transition-all duration-300"
                    id={`news-item-${newsTab}-${i}`}
                  >
                    <span className="text-white/10 text-sm font-mono mt-0.5 flex-shrink-0">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm text-white/60 group-hover:text-white/80 transition-colors leading-snug line-clamp-2">
                        {news.title}
                      </h4>
                      <div className="flex items-center gap-2 mt-1.5">
                        <span
                          className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded-md"
                          style={{
                            backgroundColor: `${srcColor}15`,
                            color: srcColor,
                          }}
                        >
                          {news.source}
                        </span>
                        <span className="text-white/10">·</span>
                        <time className="text-[10px] text-white/20">
                          {new Date(news.pubDate).toLocaleDateString('en-IN', {
                            day: 'numeric',
                            month: 'short',
                          })}
                        </time>
                      </div>
                    </div>
                    <svg
                      className="w-4 h-4 text-white/10 group-hover:text-white/30 transition-colors flex-shrink-0 mt-0.5"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                      />
                    </svg>
                  </a>
                );
              })}
            </div>

            {activeNewsItems.length === 0 && (
              <div className="text-center py-10 rounded-xl border border-white/[0.04] bg-white/[0.015]">
                <span className="text-2xl mb-2 block">📡</span>
                <p className="text-white/25 text-xs">
                  No live {newsTab === 'kerala' ? 'Kerala' : 'national'} news
                  available right now. RSS feeds will refresh shortly.
                </p>
              </div>
            )}
          </div>
        )}

        {/* Government Data Sources */}
        <DataSources />
      </div>
    </>
  );
}
