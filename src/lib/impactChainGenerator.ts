// ============================================
// Nadu Nammude v2 — Impact Chain Generator
// Creates multi-group, multi-dimensional reports
// ============================================

import { GlobalEvent, KeralaImpactReport, ImpactChainStep, WhatToDo, ExchangeRates, AffectedGroup, AnalysisDimension, HiddenConnection } from './types';
import { getTemplateForEventType } from './eventTypes';
import { RelevanceResult } from './relevanceEngine';
import { getDiasporaByCountryCode } from './keralaDiaspora';
import { FALLBACK_RATES } from './fetchers/exchangeRate';
import { getSimilarHistoricalEvents } from './chromaClient';
import { generateIntelligentAnalysis } from './intelligenceEngine';

interface GeneratorContext {
  event: GlobalEvent;
  relevance: RelevanceResult;
  exchangeRates?: ExchangeRates | null;
  skipLLM?: boolean;
}

export async function generateImpactReport(ctx: GeneratorContext): Promise<KeralaImpactReport> {
  const { event, relevance, exchangeRates, skipLLM } = ctx;
  const diaspora = getDiasporaByCountryCode(event.countryCode);
  const template = getTemplateForEventType(event.eventType);

  // Historical similar events
  const historicalSimilar = await getSimilarHistoricalEvents(event.title + ' ' + (event.description || ''), event.eventType, event.countryCode);

  // Try LLM-powered deep analysis if not skipped
  const llmAnalysis = skipLLM ? null : await generateIntelligentAnalysis(event, relevance, diaspora, historicalSimilar);

  // Build impact chain — prefer LLM, fallback to static
  let chain: ImpactChainStep[];
  if (llmAnalysis && llmAnalysis.impactChain.length > 0) {
    chain = llmAnalysis.impactChain;
  } else {
    chain = generateChain(event, relevance, diaspora, template?.defaultChain);
  }

  // Build affected groups — merge relevance engine groups with LLM groups
  let affectedGroups: AffectedGroup[] = [...relevance.affectedGroups];
  if (llmAnalysis && llmAnalysis.affectedGroups.length > 0) {
    // Merge: add LLM groups that aren't already in relevance groups
    for (const llmGroup of llmAnalysis.affectedGroups) {
      const exists = affectedGroups.some(g =>
        g.groupName.toLowerCase() === llmGroup.groupName.toLowerCase()
      );
      if (!exists) {
        affectedGroups.push(llmGroup);
      }
    }
  }

  // Build hidden connections — merge
  let hiddenConnections: HiddenConnection[] = [...relevance.hiddenConnections];
  if (llmAnalysis && llmAnalysis.hiddenConnections.length > 0) {
    hiddenConnections.push(...llmAnalysis.hiddenConnections);
  }

  // Dimensions from relevance engine
  const dimensions: AnalysisDimension[] = relevance.dimensions;

  // Summaries — prefer LLM, fallback to static
  const summaryEn = (llmAnalysis?.summaryEn) || generateEnglishSummary(event, relevance, diaspora);
  const summaryMl = (llmAnalysis?.summaryMl) || generateMalayalamSummary(event, relevance, diaspora);

  // WhatToDo actions
  const whatToDo = template?.defaultWhatToDo || getDefaultWhatToDo(event.eventType);

  // Exchange rate context
  const exchangeRateContext = diaspora && exchangeRates
    ? { currency: diaspora.currencyCode, rate: exchangeRates.rates[diaspora.currencyCode] || FALLBACK_RATES[diaspora.currencyCode] || 0 }
    : diaspora
    ? { currency: diaspora.currencyCode, rate: FALLBACK_RATES[diaspora.currencyCode] || 0 }
    : undefined;

  // Sources
  const sources = [
    { name: getSourceDisplayName(event.source), url: event.sourceUrl },
    ...(diaspora ? [{ name: 'Kerala Migration Survey 2023' }, { name: 'NORKA-ROOTS' }] : []),
    ...(exchangeRateContext ? [{ name: 'Exchange Rate API' }] : []),
    ...(llmAnalysis ? [{ name: 'AI Deep Analysis Engine' }] : []),
  ];

  const now = new Date().toISOString();

  return {
    id: `report-${event.id}`,
    eventId: event.id,
    event,
    summaryEn,
    summaryMl,
    impactChain: chain,
    affectedDistricts: relevance.affectedDistricts,
    severity: relevance.severity,
    impactType: relevance.impactType,
    whatToDo,
    sources,
    historicalSimilar,
    exchangeRateContext,
    diasporaContext: diaspora || undefined,
    affectedGroups,
    dimensions,
    hiddenConnections,
    createdAt: now,
    updatedAt: now,
  };
}

function generateChain(
  event: GlobalEvent,
  relevance: RelevanceResult,
  diaspora: ReturnType<typeof getDiasporaByCountryCode>,
  templateChain?: string[]
): ImpactChainStep[] {
  const chain: ImpactChainStep[] = [];
  const districts = relevance.affectedDistricts.slice(0, 3).join(', ');
  const workerCount = diaspora?.totalWorkers?.toLocaleString() || relevance.workerCount?.toLocaleString() || 'thousands of';
  const sectors = diaspora?.topSectors?.slice(0, 3).join(', ') || relevance.topSectors?.join(', ') || 'various sectors';
  const remittance = diaspora?.avgMonthlyRemittance_INR?.toLocaleString() || '25,000';
  const country = event.country || 'the affected region';
  const currency = diaspora?.currency || 'local currency';

  if (templateChain && templateChain.length > 0) {
    const levels = ['global', 'region', 'india', 'kerala', 'district', 'you', 'community', 'family'];

    for (let i = 0; i < templateChain.length; i++) {
      const text = templateChain[i]
        .replace(/\{country\}/g, country)
        .replace(/\{workerCount\}/g, workerCount)
        .replace(/\{sectors\}/g, sectors)
        .replace(/\{remittance\}/g, remittance)
        .replace(/\{districts\}/g, districts)
        .replace(/\{district\}/g, relevance.affectedDistricts[0] || 'Kerala')
        .replace(/\{currency\}/g, currency)
        .replace(/\{familyCount\}/g, diaspora ? Math.round(diaspora.totalWorkers * 1.5).toLocaleString() : '38 lakh')
        .replace(/\{changeAmount\}/g, '2,000-5,000')
        .replace(/\{disasterType\}/g, event.title)
        .replace(/\{eventDetail\}/g, event.description || event.title)
        .replace(/\{region\}/g, country)
        .replace(/\{cause\}/g, event.title)
        .replace(/\{commodity\}/g, 'essential goods');

      const levelIndex = Math.min(i, levels.length - 1);
      let level = levels[levelIndex];
      if (i === 0) level = 'global';
      else if (i === templateChain.length - 1) level = 'you';
      else if (i === templateChain.length - 2) level = 'kerala';
      else if (i === 1) level = 'region';
      else if (i === 2) level = 'india';
      else level = 'kerala';

      chain.push({
        level,
        headline: text,
        explanation: generateExplanation(level, event, diaspora, relevance),
        stat: generateStat(level, event, diaspora, relevance),
      });
    }
  } else {
    chain.push({
      level: 'global',
      headline: event.title,
      explanation: event.description || `A significant ${event.eventType.replace(/_/g, ' ')} event has occurred in ${country}.`,
      stat: `Severity: ${event.severity}/5`,
    });

    chain.push({
      level: 'india',
      headline: `Impact reaches India through ${relevance.impactType.replace(/_/g, ' ')} connection`,
      explanation: relevance.reason,
      stat: diaspora ? `${workerCount} Kerala workers in ${country}` : 'Indirect economic connection',
    });

    chain.push({
      level: 'kerala',
      headline: `Kerala families in ${districts || 'multiple districts'} affected`,
      explanation: `${relevance.reason} Families dependent on remittances and trade connections face uncertainty.`,
      stat: `Districts affected: ${relevance.affectedDistricts.length}`,
    });

    chain.push({
      level: 'you',
      headline: 'How this affects your daily life',
      explanation: generateYouExplanation(event, relevance, diaspora),
      stat: generateYouStat(relevance, diaspora),
    });
  }

  return chain;
}

function generateExplanation(level: string, event: GlobalEvent, diaspora: ReturnType<typeof getDiasporaByCountryCode>, relevance: RelevanceResult): string {
  switch (level) {
    case 'global':
      return event.description || `A ${event.eventType.replace(/_/g, ' ')} event has been reported in ${event.country}.`;
    case 'region':
      return diaspora
        ? `${event.country} is home to approximately ${diaspora.totalWorkers.toLocaleString()} Kerala workers, primarily in ${diaspora.topSectors.slice(0, 3).join(', ')}. ${diaspora.indirectConnection}`
        : `This region has significant economic connections to Kerala through trade, energy, or migration pathways.`;
    case 'india':
      return `India's ${relevance.impactType === 'direct' ? 'direct' : 'economic'} connection to this event means ripple effects across the economy. ${relevance.reason}`;
    case 'kerala':
      return `Kerala's unique position — high migration, remittance dependency (20% of GSDP), and import dependency (80% vegetables) — makes it especially vulnerable to this type of event.`;
    case 'you':
      return generateYouExplanation(event, relevance, diaspora);
    default:
      return relevance.reason;
  }
}

function generateStat(level: string, event: GlobalEvent, diaspora: ReturnType<typeof getDiasporaByCountryCode>, relevance: RelevanceResult): string {
  switch (level) {
    case 'global': return `Severity: ${event.severity}/5`;
    case 'region': return diaspora ? `${diaspora.totalWorkers.toLocaleString()} Kerala workers` : 'Indirect connection';
    case 'india': return diaspora ? `₹${diaspora.avgMonthlyRemittance_INR.toLocaleString()} avg monthly remittance` : 'Economic ripple effect';
    case 'kerala': return `${relevance.affectedDistricts.length} district(s) affected`;
    case 'you': return generateYouStat(relevance, diaspora);
    default: return '';
  }
}

function generateYouExplanation(event: GlobalEvent, relevance: RelevanceResult, diaspora: ReturnType<typeof getDiasporaByCountryCode>): string {
  if (relevance.impactType === 'direct' && diaspora) {
    return `If your family member works in ${diaspora.country}, they may face ${event.eventType === 'conflict' ? 'safety risks and salary delays' : event.eventType === 'natural_disaster' ? 'communication disruption and evacuation needs' : 'job uncertainty and income changes'}. Monthly remittance of ₹${diaspora.avgMonthlyRemittance_INR.toLocaleString()} could be delayed or reduced.`;
  }
  if (relevance.impactType === 'economic_indirect') {
    return 'This event will likely affect prices of essential goods, fuel costs, or job market conditions that touch your daily budget. Monitor local prices and plan expenses.';
  }
  if (relevance.impactType === 'currency_indirect') {
    return 'If your family receives money from abroad, the exchange rate change means you may get more or less rupees. Check current rates before major financial decisions.';
  }
  if (relevance.impactType === 'trade_indirect') {
    return 'Shipping disruptions can increase the cost of imported goods reaching Kerala. Expect possible price increases in medicines, electronics, and imported foods.';
  }
  return 'Monitor the situation and follow official government advisories for your district.';
}

function generateYouStat(relevance: RelevanceResult, diaspora: ReturnType<typeof getDiasporaByCountryCode>): string {
  if (diaspora) {
    return `${Math.round(diaspora.totalWorkers * 1.5).toLocaleString()} families potentially affected`;
  }
  return `Affects residents in ${relevance.affectedDistricts.slice(0, 3).join(', ')}`;
}

function generateEnglishSummary(event: GlobalEvent, relevance: RelevanceResult, diaspora: ReturnType<typeof getDiasporaByCountryCode>): string {
  const parts: string[] = [`${event.title}.`];
  if (diaspora) {
    parts.push(`This directly affects approximately ${diaspora.totalWorkers.toLocaleString()} Kerala workers in ${diaspora.country}.`);
    parts.push(`Key districts affected: ${relevance.affectedDistricts.slice(0, 5).join(', ')}.`);
  } else {
    parts.push(relevance.reason);
  }
  if (relevance.affectedGroups.length > 0) {
    parts.push(`${relevance.affectedGroups.length} Kerala groups are affected by this event.`);
  }
  return parts.join(' ');
}

function generateMalayalamSummary(event: GlobalEvent, relevance: RelevanceResult, diaspora: ReturnType<typeof getDiasporaByCountryCode>): string {
  if (diaspora) {
    return `${event.country}-ൽ ${event.eventType.replace(/_/g, ' ')} സംഭവം. ${diaspora.totalWorkers.toLocaleString()} കേരളീയ തൊഴിലാളികളെ ബാധിക്കാം. ${relevance.affectedGroups.length} കേരള ഗ്രൂപ്പുകൾ ബാധിക്കപ്പെടുന്നു.`;
  }
  return `${relevance.reasonMl} തീവ്രത: ${relevance.severity}/5.`;
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function getDefaultWhatToDo(_eventType: string): WhatToDo[] {
  return [
    { action: 'Stay informed through official government channels', actionMl: 'ഔദ്യോഗിക ചാനലുകളിലൂടെ വിവരങ്ങൾ ലഭിക്കുക', icon: '📱' },
    { action: 'Call NORKA-ROOTS helpline: 1800-425-3939', actionMl: 'NORKA-ROOTS ഹെൽപ്‌ലൈൻ: 1800-425-3939', contact: '1800-425-3939', icon: '📞' },
  ];
}

function getSourceDisplayName(source: string): string {
  const names: Record<string, string> = {
    gdelt: 'GDELT Project',
    gdacs: 'GDACS (UN)',
    usgs: 'USGS Earthquake Hazards',
    reliefweb: 'ReliefWeb (UN OCHA)',
    travel_advisory: 'Travel Advisory',
    exchange_rate: 'Exchange Rate API',
    oil_api: 'Oil Price API',
    manual: 'Nadu Nammude Research',
  };
  return names[source] || source;
}
