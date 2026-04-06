// ============================================
// Nadu Nammude v2 — Global Event → Kerala Impact
// Type Definitions
// ============================================

// ── Event Types ────────────────────────────────────────────────────────────────

export type EventType =
  | 'conflict'
  | 'economic_crisis'
  | 'oil_price'
  | 'shipping_disruption'
  | 'currency_change'
  | 'natural_disaster'
  | 'disease_outbreak'
  | 'visa_law_change'
  | 'climate_event'
  | 'supply_chain'
  | 'aviation_disruption'
  | 'internet_outage'
  | 'banking_disruption'
  | 'sanctions'
  | 'political_instability'
  | 'food_price_shock';

export type Severity = 1 | 2 | 3 | 4 | 5;

export type ImpactType =
  | 'direct'
  | 'economic_indirect'
  | 'trade_indirect'
  | 'currency_indirect'
  | 'labour_indirect'
  | 'climate_direct';

export type DataSource =
  | 'gdelt'
  | 'gdacs'
  | 'usgs'
  | 'reliefweb'
  | 'who'
  | 'noaa'
  | 'world_bank'
  | 'imf'
  | 'oil_api'
  | 'exchange_rate'
  | 'travel_advisory'
  | 'un_sanctions'
  | 'aviation'
  | 'marine'
  | 'news_api'
  | 'manual';

// ── Core Models ────────────────────────────────────────────────────────────────

export interface GlobalEvent {
  id: string;
  title: string;
  titleMl?: string;
  country: string;
  countryCode: string;
  eventType: EventType;
  severity: Severity;
  timestamp: string;
  sourceUrl: string;
  source: DataSource;
  rawData?: Record<string, unknown>;
  description?: string;
  coordinates?: { lat: number; lng: number };
}

export interface ImpactChainStep {
  level: string;             // flexible: 'global', 'region', 'india', 'kerala', 'district', 'you'
  headline: string;
  headlineMl?: string;
  explanation: string;
  explanationMl?: string;
  stat?: string;
  statMl?: string;
  impactMetrics?: { label: string; value: string; icon?: string }[];
}

export interface WhatToDo {
  action: string;
  actionMl?: string;
  contact?: string;
  url?: string;
  icon?: string;
}

// ── Multi-Group Impact Analysis ───────────────────────────────────────────────

export type AnalysisDimensionType =
  | 'people'
  | 'money'
  | 'supply_chain'
  | 'price'
  | 'jobs'
  | 'policy'
  | 'safety'
  | 'indirect';

export interface AffectedGroup {
  groupName: string;
  groupNameMl: string;
  icon: string;
  estimatedCount: string;
  location: string;
  impactDescription: string;
  impactDescriptionMl: string;
  severityForGroup: Severity;
  specificActions: WhatToDo[];
}

export interface AnalysisDimension {
  dimension: AnalysisDimensionType;
  label: string;
  labelMl: string;
  icon: string;
  isRelevant: boolean;
  summary: string;
  summaryMl: string;
  connections: string[];
}

export interface HiddenConnection {
  chain: string[];
  explanation: string;
  explanationMl: string;
}

export interface KeralaImpactReport {
  id: string;
  eventId: string;
  event: GlobalEvent;
  summaryEn: string;
  summaryMl: string;
  impactChain: ImpactChainStep[];
  affectedDistricts: string[];
  severity: Severity;
  impactType: ImpactType;
  whatToDo: WhatToDo[];
  sources: { name: string; url?: string }[];
  historicalSimilar?: { title: string; year: number; outcome: string }[];
  exchangeRateContext?: { currency: string; rate: number; change24h?: number };
  diasporaContext?: DiasporaEntry;
  // Multi-group deep analysis fields
  affectedGroups: AffectedGroup[];
  dimensions: AnalysisDimension[];
  hiddenConnections: HiddenConnection[];
  createdAt: string;
  updatedAt: string;
}

// ── Diaspora ───────────────────────────────────────────────────────────────────

export interface DiasporaEntry {
  country: string;
  countryCode: string;
  totalWorkers: number;
  topDistricts: string[];
  topSectors: string[];
  avgMonthlyRemittance_INR: number;
  currency: string;
  currencyCode: string;
  indirectConnection: string;
  source: string;
  lastUpdatedYear: number;
}

// ── Event Type Templates ───────────────────────────────────────────────────────

export interface ImpactChainTemplate {
  eventType: EventType;
  label: string;
  labelMl: string;
  icon: string;
  color: string;
  defaultChain: string[];   // Template strings with {placeholders}
  defaultWhatToDo: WhatToDo[];
}

// ── Exchange Rates ─────────────────────────────────────────────────────────────

export interface ExchangeRates {
  base: string;
  timestamp: string;
  rates: Record<string, number>;
}

// ── Travel Advisory ────────────────────────────────────────────────────────────

export interface TravelAdvisory {
  countryCode: string;
  countryName: string;
  score: number;             // 1 (safe) to 5 (do not travel)
  sources: number;
  lastUpdated: string;
}

// ── Oil Price ──────────────────────────────────────────────────────────────────

export interface OilPrice {
  type: 'brent' | 'wti';
  price: number;
  currency: string;
  change24h: number;
  changePct24h: number;
  timestamp: string;
}

// ── UI / Display ───────────────────────────────────────────────────────────────

export const SEVERITY_META: Record<Severity, { label: string; labelMl: string; color: string; bgClass: string; textClass: string; borderClass: string }> = {
  1: { label: 'Low', labelMl: 'കുറവ്', color: '#10b981', bgClass: 'bg-emerald-500/10', textClass: 'text-emerald-400', borderClass: 'border-emerald-500/30' },
  2: { label: 'Moderate', labelMl: 'മിതം', color: '#3b82f6', bgClass: 'bg-blue-500/10', textClass: 'text-blue-400', borderClass: 'border-blue-500/30' },
  3: { label: 'Significant', labelMl: 'ശ്രദ്ധേയം', color: '#f59e0b', bgClass: 'bg-amber-500/10', textClass: 'text-amber-400', borderClass: 'border-amber-500/30' },
  4: { label: 'High', labelMl: 'ഉയർന്നത്', color: '#f97316', bgClass: 'bg-orange-500/10', textClass: 'text-orange-400', borderClass: 'border-orange-500/30' },
  5: { label: 'Critical', labelMl: 'അതീവ ഗുരുതരം', color: '#ef4444', bgClass: 'bg-red-500/10', textClass: 'text-red-400', borderClass: 'border-red-500/30' },
};

export const EVENT_TYPE_META: Record<EventType, { label: string; labelMl: string; icon: string; color: string }> = {
  conflict:              { label: 'Conflict',            labelMl: 'സംഘർഷം',                icon: '⚔️',  color: '#ef4444' },
  economic_crisis:       { label: 'Economic Crisis',     labelMl: 'സാമ്പത്തിക പ്രതിസന്ധി', icon: '📉',  color: '#f97316' },
  oil_price:             { label: 'Oil Price',           labelMl: 'എണ്ണ വില',               icon: '🛢️',  color: '#a855f7' },
  shipping_disruption:   { label: 'Shipping',            labelMl: 'ഷിപ്പിംഗ്',              icon: '🚢',  color: '#6366f1' },
  currency_change:       { label: 'Currency',            labelMl: 'കറൻസി',                  icon: '💱',  color: '#14b8a6' },
  natural_disaster:      { label: 'Natural Disaster',    labelMl: 'പ്രകൃതി ദുരന്തം',        icon: '🌋',  color: '#dc2626' },
  disease_outbreak:      { label: 'Disease Outbreak',    labelMl: 'രോഗ വ്യാപനം',            icon: '🦠',  color: '#e11d48' },
  visa_law_change:       { label: 'Visa / Law Change',   labelMl: 'വിസ / നിയമ മാറ്റം',      icon: '📋',  color: '#0891b2' },
  climate_event:         { label: 'Climate Event',       labelMl: 'കാലാവസ്ഥ',               icon: '🌪️',  color: '#0d9488' },
  supply_chain:          { label: 'Supply Chain',        labelMl: 'വിതരണ ശൃംഖല',            icon: '📦',  color: '#8b5cf6' },
  aviation_disruption:   { label: 'Aviation',            labelMl: 'വ്യോമയാനം',              icon: '✈️',  color: '#2563eb' },
  internet_outage:       { label: 'Internet Outage',     labelMl: 'ഇന്റർനെറ്റ്',            icon: '🔌',  color: '#64748b' },
  banking_disruption:    { label: 'Banking',             labelMl: 'ബാങ്കിംഗ്',              icon: '🏦',  color: '#d97706' },
  sanctions:             { label: 'Sanctions',           labelMl: 'ഉപരോധം',                 icon: '🚫',  color: '#b91c1c' },
  political_instability: { label: 'Political',           labelMl: 'രാഷ്ട്രീയ അസ്ഥിരത',      icon: '🏛️',  color: '#7c3aed' },
  food_price_shock:      { label: 'Food Prices',         labelMl: 'ഭക്ഷ്യ വില',             icon: '🌾',  color: '#ca8a04' },
};

export const IMPACT_TYPE_META: Record<ImpactType, { label: string; labelMl: string; icon: string; color: string }> = {
  direct:            { label: 'Direct Impact',     labelMl: 'നേരിട്ടുള്ള ആഘാതം',        icon: '🎯', color: '#ef4444' },
  economic_indirect: { label: 'Economic Impact',   labelMl: 'സാമ്പത്തിക ആഘാതം',         icon: '💰', color: '#f59e0b' },
  trade_indirect:    { label: 'Trade Impact',      labelMl: 'വ്യാപാര ആഘാതം',             icon: '🚢', color: '#6366f1' },
  currency_indirect: { label: 'Currency Impact',   labelMl: 'കറൻസി ആഘാതം',               icon: '💱', color: '#14b8a6' },
  labour_indirect:   { label: 'Labour Impact',     labelMl: 'തൊഴിൽ ആഘാതം',               icon: '👷', color: '#3b82f6' },
  climate_direct:    { label: 'Climate Impact',    labelMl: 'കാലാവസ്ഥാ ആഘാതം',           icon: '🌊', color: '#0d9488' },
};

export const KERALA_DISTRICTS = [
  'Thiruvananthapuram', 'Kollam', 'Pathanamthitta', 'Alappuzha', 'Kottayam',
  'Idukki', 'Ernakulam', 'Thrissur', 'Palakkad', 'Malappuram',
  'Kozhikode', 'Wayanad', 'Kannur', 'Kasaragod',
] as const;

export type KeralaDistrict = typeof KERALA_DISTRICTS[number];

// ── Legacy types (backward compat) ─────────────────────────────────────────────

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

export const TOPIC_COLORS: Record<Topic, TopicMeta> = {
  Health:      { name: 'Health',      label: 'Health',      labelMl: 'ആരോഗ്യം',        icon: '🏥', color: '#ef4444', bgClass: 'bg-red-500/10',     textClass: 'text-red-400',     borderClass: 'border-red-500/30',     gradientFrom: 'from-red-500/20',     gradientTo: 'to-red-600/10' },
  Jobs:        { name: 'Jobs',        label: 'Jobs',        labelMl: 'ജോലി',            icon: '💼', color: '#3b82f6', bgClass: 'bg-blue-500/10',    textClass: 'text-blue-400',    borderClass: 'border-blue-500/30',    gradientFrom: 'from-blue-500/20',    gradientTo: 'to-blue-600/10' },
  Prices:      { name: 'Prices',      label: 'Prices',      labelMl: 'വില',             icon: '📈', color: '#f59e0b', bgClass: 'bg-amber-500/10',   textClass: 'text-amber-400',   borderClass: 'border-amber-500/30',   gradientFrom: 'from-amber-500/20',   gradientTo: 'to-amber-600/10' },
  Laws:        { name: 'Laws',        label: 'Laws',        labelMl: 'നിയമം',           icon: '⚖️', color: '#a855f7', bgClass: 'bg-purple-500/10',  textClass: 'text-purple-400',  borderClass: 'border-purple-500/30',  gradientFrom: 'from-purple-500/20',  gradientTo: 'to-purple-600/10' },
  Gulf:        { name: 'Gulf',        label: 'Gulf',        labelMl: 'ഗൾഫ്',            icon: '✈️', color: '#14b8a6', bgClass: 'bg-teal-500/10',    textClass: 'text-teal-400',    borderClass: 'border-teal-500/30',    gradientFrom: 'from-teal-500/20',    gradientTo: 'to-teal-600/10' },
  Environment: { name: 'Environment', label: 'Environment', labelMl: 'പരിസ്ഥിതി',       icon: '🌿', color: '#10b981', bgClass: 'bg-emerald-500/10', textClass: 'text-emerald-400', borderClass: 'border-emerald-500/30', gradientFrom: 'from-emerald-500/20', gradientTo: 'to-emerald-600/10' },
  Education:   { name: 'Education',   label: 'Education',   labelMl: 'വിദ്യാഭ്യാസം',    icon: '🎓', color: '#6366f1', bgClass: 'bg-indigo-500/10',  textClass: 'text-indigo-400',  borderClass: 'border-indigo-500/30',  gradientFrom: 'from-indigo-500/20',  gradientTo: 'to-indigo-600/10' },
};

export const LEVEL_META: Record<ImpactLevel, { label: string; labelMl: string; icon: string; color: string }> = {
  world:  { label: 'World',  labelMl: 'ലോകം',     icon: '🌍', color: '#6366f1' },
  india:  { label: 'India',  labelMl: 'ഇന്ത്യ',   icon: '🇮🇳', color: '#f59e0b' },
  kerala: { label: 'Kerala', labelMl: 'കേരളം',    icon: '🌴', color: '#10b981' },
  you:    { label: 'You',    labelMl: 'നിങ്ങൾ',  icon: '👤', color: '#ef4444' },
};
