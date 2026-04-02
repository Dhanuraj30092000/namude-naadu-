'use client';

import { ImpactItem, LEVEL_META, TOPIC_COLORS, ChainStep } from '@/lib/types';
import TopicBadge from './TopicBadge';
import ImpactDots from './ImpactDots';
import { useEffect, useState } from 'react';

interface ImpactChainProps {
  item: ImpactItem;
}

function ChainStepCard({ step, index, isVisible }: { step: ChainStep; index: number; isVisible: boolean }) {
  const meta = LEVEL_META[step.level];
  const isYou = step.level === 'you';

  return (
    <div className="relative">
      {/* Connector line */}
      {index > 0 && (
        <div className="absolute left-8 -top-8 w-[2px] h-8 bg-gradient-to-b from-white/5 to-white/10" />
      )}

      <div
        className={`
          relative rounded-2xl border p-5 sm:p-6
          transition-all duration-700 ease-out
          ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}
          ${isYou
            ? 'bg-gradient-to-br from-amber-500/[0.12] via-orange-500/[0.08] to-red-500/[0.05] border-amber-500/30 shadow-lg shadow-amber-900/10'
            : 'bg-white/[0.03] border-white/[0.06] hover:border-white/[0.1]'
          }
        `}
        style={{
          transitionDelay: `${index * 200}ms`,
        }}
      >
        {/* Level indicator */}
        <div className="flex items-center gap-3 mb-3">
          <div
            className={`
              w-10 h-10 rounded-xl flex items-center justify-center text-lg
              ${isYou
                ? 'bg-amber-500/20 shadow-[0_0_20px_rgba(245,158,11,0.15)]'
                : 'bg-white/5'
              }
            `}
          >
            {meta.icon}
          </div>

          <div>
            <span
              className={`
                text-[10px] font-bold uppercase tracking-[0.15em]
                ${isYou ? 'text-amber-400' : 'text-white/40'}
              `}
            >
              {meta.label}
            </span>
            <span className="text-[10px] text-white/20 ml-2 font-malayalam">
              {meta.labelMl}
            </span>
          </div>

          {isYou && (
            <span className="ml-auto text-[10px] font-bold uppercase tracking-widest text-amber-400/70 bg-amber-500/10 px-2.5 py-1 rounded-full border border-amber-500/20">
              This affects you
            </span>
          )}
        </div>

        {/* Headline */}
        <h3
          className={`
            text-base sm:text-lg font-semibold leading-snug mb-3
            ${isYou ? 'text-amber-50' : 'text-white/85'}
          `}
        >
          {step.headline}
        </h3>

        {/* Explanation */}
        <p
          className={`
            text-sm leading-relaxed mb-4
            ${isYou ? 'text-amber-100/60' : 'text-white/45'}
          `}
        >
          {step.explanation}
        </p>

        {/* Key stat */}
        <div
          className={`
            inline-flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-mono mb-4
            ${isYou
              ? 'bg-amber-500/15 text-amber-300 border border-amber-500/20'
              : 'bg-white/[0.04] text-white/60 border border-white/[0.06]'
            }
          `}
        >
          <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
          {step.stat}
        </div>

        {/* Detailed Metrics */}
        {step.impactMetrics && step.impactMetrics.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {step.impactMetrics.map((metric, i) => (
              <div 
                key={i} 
                className="flex flex-col p-3 rounded-xl bg-black/20 border border-white/5 relative overflow-hidden"
              >
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] uppercase tracking-wider text-white/40 font-semibold">{metric.label}</span>
                  {metric.icon && <span className="text-sm opacity-80">{metric.icon}</span>}
                </div>
                <span className={`text-sm font-bold ${isYou ? 'text-amber-200' : 'text-white/80'}`}>
                  {metric.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Glow effect for "You" step */}
        {isYou && (
          <div className="absolute inset-0 rounded-2xl pointer-events-none">
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-amber-500/10 via-orange-500/5 to-amber-500/10 blur-sm" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function ImpactChain({ item }: ImpactChainProps) {
  const [visibleSteps, setVisibleSteps] = useState<number>(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleSteps((prev) => {
        if (prev >= item.chain.length) {
          clearInterval(timer);
          return prev;
        }
        return prev + 1;
      });
    }, 300);

    return () => clearInterval(timer);
  }, [item.chain.length]);

  const handleShare = async () => {
    const shareData = {
      title: item.title,
      text: item.oneLiner,
      url: window.location.href,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch {
        // User cancelled
      }
    } else {
      await navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-3 mb-4">
          <TopicBadge topic={item.topic} size="lg" />
          <ImpactDots score={item.impactScore} />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-white/95 leading-tight mb-3">
          {item.title}
        </h1>
        <p className="text-base sm:text-lg text-white/50 leading-relaxed">
          {item.oneLiner}
        </p>
        <div className="flex items-center gap-4 mt-4">
          <time className="text-xs text-white/30 font-mono">
            {new Date(item.sourceDate).toLocaleDateString('en-IN', {
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </time>
          <button
            onClick={handleShare}
            className="text-xs text-white/40 hover:text-white/70 transition-colors flex items-center gap-1.5 group"
          >
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
            </svg>
            Share
          </button>
        </div>
      </div>

      {/* Chain label */}
      <div className="flex items-center gap-3 mb-6">
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/30">
          Impact Chain
        </span>
        <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      </div>

      {/* Chain steps */}
      <div className="space-y-6">
        {item.chain.map((step, index) => (
          <ChainStepCard
            key={step.level}
            step={step}
            index={index}
            isVisible={index < visibleSteps}
          />
        ))}
      </div>

      {/* Related topics */}
      {item.relatedTopics.length > 0 && (
        <div className="mt-10 pt-6 border-t border-white/[0.06]">
          <h4 className="text-xs font-bold uppercase tracking-[0.15em] text-white/30 mb-3">
            Related Topics
          </h4>
          <div className="flex flex-wrap gap-2">
            {item.relatedTopics.map((topic) => (
              <TopicBadge key={topic} topic={topic} size="sm" />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
