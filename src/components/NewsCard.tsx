'use client';

import Link from 'next/link';
import { ImpactItem, TOPIC_COLORS, LEVEL_META } from '@/lib/types';
import TopicBadge from './TopicBadge';
import ImpactDots from './ImpactDots';

interface NewsCardProps {
  item: ImpactItem;
  index?: number;
}

export default function NewsCard({ item, index = 0 }: NewsCardProps) {
  const topicMeta = TOPIC_COLORS[item.topic];

  return (
    <Link href={`/impact/${item.id}`} className="group block">
      <article
        className={`
          relative overflow-hidden rounded-2xl border border-white/[0.06]
          bg-gradient-to-br from-white/[0.04] to-white/[0.01]
          backdrop-blur-xl
          p-5 sm:p-6
          transition-all duration-500 ease-out
          hover:border-white/[0.12] hover:shadow-2xl hover:shadow-black/20
          hover:-translate-y-1
        `}
        style={{
          animationDelay: `${index * 100}ms`,
        }}
      >
        {/* Accent gradient top border */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: `linear-gradient(90deg, transparent, ${topicMeta.color}, transparent)`,
          }}
        />

        {/* Header: Badge + Dots */}
        <div className="flex items-center justify-between mb-4">
          <TopicBadge topic={item.topic} size="sm" />
          <ImpactDots score={item.impactScore} size="sm" />
        </div>

        {/* Title */}
        <h3 className="text-[15px] sm:text-base font-semibold text-white/90 leading-snug mb-2 group-hover:text-white transition-colors line-clamp-2">
          {item.title}
        </h3>

        {/* One-liner */}
        <p className="text-sm text-white/50 leading-relaxed mb-4 line-clamp-2">
          {item.oneLiner}
        </p>

        {/* Impact chain preview — mini dots */}
        <div className="flex items-center gap-1 mb-4">
          {item.chain.map((step, i) => (
            <div key={step.level} className="flex items-center">
              <span
                className="text-xs"
                title={LEVEL_META[step.level].label}
              >
                {LEVEL_META[step.level].icon}
              </span>
              {i < item.chain.length - 1 && (
                <span className="text-white/20 mx-0.5 text-[10px]">→</span>
              )}
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between">
          <time className="text-[11px] text-white/30 font-mono">
            {new Date(item.sourceDate).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            })}
          </time>

          <span className="text-xs font-medium text-white/40 group-hover:text-white/70 transition-colors flex items-center gap-1.5">
            See full impact
            <svg className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </span>
        </div>

        {/* Hover glow effect */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 0%, ${topicMeta.color}08 0%, transparent 60%)`,
          }}
        />
      </article>
    </Link>
  );
}
