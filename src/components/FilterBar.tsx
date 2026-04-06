'use client';

import { EventType, EVENT_TYPE_META } from '@/lib/types';

interface FilterBarProps {
  activeFilter: string;
  onFilterChange: (filter: string) => void;
  eventCounts?: Record<string, number>;
}

const FILTER_TABS: { label: string; value: string; icon: string }[] = [
  { label: 'All Events', value: 'all', icon: '🌍' },
  { label: 'Conflicts', value: 'conflict', icon: '⚔️' },
  { label: 'Disasters', value: 'natural_disaster', icon: '🌋' },
  { label: 'Economic', value: 'economic_crisis', icon: '📉' },
  { label: 'Oil & Energy', value: 'oil_price', icon: '🛢️' },
  { label: 'Climate', value: 'climate_event', icon: '🌪️' },
  { label: 'Health', value: 'disease_outbreak', icon: '🦠' },
  { label: 'Visa / Law', value: 'visa_law_change', icon: '📋' },
  { label: 'Shipping', value: 'shipping_disruption', icon: '🚢' },
  { label: 'Currency', value: 'currency_change', icon: '💱' },
];

export default function FilterBar({ activeFilter, onFilterChange, eventCounts }: FilterBarProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {FILTER_TABS.map((tab) => {
        const isActive = activeFilter === tab.value;
        const count = tab.value === 'all'
          ? undefined
          : eventCounts?.[tab.value];
        const meta = tab.value !== 'all' ? EVENT_TYPE_META[tab.value as EventType] : null;

        return (
          <button
            key={tab.value}
            onClick={() => onFilterChange(tab.value)}
            id={`filter-${tab.value}`}
            className={`
              flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium
              whitespace-nowrap transition-all duration-300 border
              ${isActive
                ? 'bg-white/[0.08] text-white/90 border-white/[0.12] shadow-lg'
                : 'bg-white/[0.02] text-white/40 border-white/[0.04] hover:bg-white/[0.05] hover:text-white/60'
              }
            `}
            style={
              isActive && meta
                ? { borderColor: `${meta.color}30`, boxShadow: `0 4px 20px ${meta.color}10` }
                : undefined
            }
          >
            <span className="text-xs">{tab.icon}</span>
            <span>{tab.label}</span>
            {count !== undefined && count > 0 && (
              <span className="text-[9px] opacity-50 ml-0.5">{count}</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
