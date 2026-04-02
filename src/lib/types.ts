// ============================================
// Nadu Nammude — Type Definitions
// ============================================

export type ImpactLevel = 'world' | 'india' | 'kerala' | 'you';

export type Topic = 'Health' | 'Jobs' | 'Prices' | 'Laws' | 'Gulf' | 'Environment' | 'Education';

export type BillStatus = 'passed' | 'pending' | 'implemented';

export type BillLevel = 'central' | 'state';

export interface ChainStep {
  level: ImpactLevel;
  headline: string;
  explanation: string;
  stat: string;
  impactMetrics?: { label: string; value: string; icon?: string }[];
}

export interface ImpactItem {
  id: string;
  title: string;
  oneLiner: string;
  impactScore: 1 | 2 | 3;
  topic: Topic;
  chain: ChainStep[];
  relatedTopics: Topic[];
  sourceDate: string;
  sourceUrl?: string;
}

export interface Bill {
  id: string;
  name: string;
  status: BillStatus;
  summary: string;
  impactChainId?: string;
  level: BillLevel;
  date: string;
}

export interface LiveNewsItem {
  title: string;
  link: string;
  pubDate: string;
  source: string;
  snippet?: string;
}

export interface TopicMeta {
  name: Topic;
  label: string;
  labelMl: string;
  icon: string;
  color: string;
  bgClass: string;
  textClass: string;
  borderClass: string;
  gradientFrom: string;
  gradientTo: string;
}

// Topic color definitions
export const TOPIC_COLORS: Record<Topic, TopicMeta> = {
  Health: {
    name: 'Health',
    label: 'Health',
    labelMl: 'ആരോഗ്യം',
    icon: '🏥',
    color: '#ef4444',
    bgClass: 'bg-red-500/10',
    textClass: 'text-red-400',
    borderClass: 'border-red-500/30',
    gradientFrom: 'from-red-500/20',
    gradientTo: 'to-red-600/10',
  },
  Jobs: {
    name: 'Jobs',
    label: 'Jobs',
    labelMl: 'ജോലി',
    icon: '💼',
    color: '#3b82f6',
    bgClass: 'bg-blue-500/10',
    textClass: 'text-blue-400',
    borderClass: 'border-blue-500/30',
    gradientFrom: 'from-blue-500/20',
    gradientTo: 'to-blue-600/10',
  },
  Prices: {
    name: 'Prices',
    label: 'Prices',
    labelMl: 'വില',
    icon: '📈',
    color: '#f59e0b',
    bgClass: 'bg-amber-500/10',
    textClass: 'text-amber-400',
    borderClass: 'border-amber-500/30',
    gradientFrom: 'from-amber-500/20',
    gradientTo: 'to-amber-600/10',
  },
  Laws: {
    name: 'Laws',
    label: 'Laws',
    labelMl: 'നിയമം',
    icon: '⚖️',
    color: '#a855f7',
    bgClass: 'bg-purple-500/10',
    textClass: 'text-purple-400',
    borderClass: 'border-purple-500/30',
    gradientFrom: 'from-purple-500/20',
    gradientTo: 'to-purple-600/10',
  },
  Gulf: {
    name: 'Gulf',
    label: 'Gulf',
    labelMl: 'ഗൾഫ്',
    icon: '✈️',
    color: '#14b8a6',
    bgClass: 'bg-teal-500/10',
    textClass: 'text-teal-400',
    borderClass: 'border-teal-500/30',
    gradientFrom: 'from-teal-500/20',
    gradientTo: 'to-teal-600/10',
  },
  Environment: {
    name: 'Environment',
    label: 'Environment',
    labelMl: 'പരിസ്ഥിതി',
    icon: '🌿',
    color: '#10b981',
    bgClass: 'bg-emerald-500/10',
    textClass: 'text-emerald-400',
    borderClass: 'border-emerald-500/30',
    gradientFrom: 'from-emerald-500/20',
    gradientTo: 'to-emerald-600/10',
  },
  Education: {
    name: 'Education',
    label: 'Education',
    labelMl: 'വിദ്യാഭ്യാസം',
    icon: '🎓',
    color: '#6366f1',
    bgClass: 'bg-indigo-500/10',
    textClass: 'text-indigo-400',
    borderClass: 'border-indigo-500/30',
    gradientFrom: 'from-indigo-500/20',
    gradientTo: 'to-indigo-600/10',
  },
};

export const LEVEL_META: Record<ImpactLevel, { label: string; labelMl: string; icon: string; color: string }> = {
  world: { label: 'World', labelMl: 'ലോകം', icon: '🌍', color: '#6366f1' },
  india: { label: 'India', labelMl: 'ഇന്ത്യ', icon: '🇮🇳', color: '#f59e0b' },
  kerala: { label: 'Kerala', labelMl: 'കേരളം', icon: '🌴', color: '#10b981' },
  you: { label: 'You', labelMl: 'നിങ്ങൾ', icon: '👤', color: '#ef4444' },
};
