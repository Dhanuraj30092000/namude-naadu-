import OpenAI from 'openai';
import { GlobalEvent, ImpactChainStep, AffectedGroup, HiddenConnection } from './types';
import { RelevanceResult } from './relevanceEngine';
import { getDiasporaByCountryCode } from './keralaDiaspora';
import { KERALA_MACRO, GULF_NRI_DATA } from './keralaWorkerStats';
import { getBrainContext, storeImpactReportMemory, getStoredImpactReport } from './chromaClient';

let openai: OpenAI | null = null;
try {
  openai = new OpenAI({
    baseURL: "https://integrate.api.nvidia.com/v1",
    apiKey: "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",
  });
} catch {
  console.warn('[IntelligenceEngine] Failed to initialize OpenAI client');
}

// Cache to avoid duplicate API calls
const generationCache = new Map<string, Promise<IntelligentAnalysis | null>>();

export interface IntelligentAnalysis {
  impactChain: ImpactChainStep[];
  affectedGroups: AffectedGroup[];
  hiddenConnections: HiddenConnection[];
  summaryEn: string;
  summaryMl: string;
}

const SYSTEM_PROMPT = `You are Nadu Nammude's intelligence engine — an expert socio-economic analyst specializing in India's Kerala state and its global diaspora network.

THE PEOPLE YOU ANALYZE FOR:
- Gulf workers (UAE, Saudi, Qatar, Kuwait, Bahrain, Oman) — 35+ lakh people in construction, healthcare, hospitality, retail
- Western workers (USA, UK, Canada, Australia, Germany) — doctors, nurses, IT, engineers
- Southeast Asia workers (Malaysia, Singapore, Maldives)
- Kerala sailors on ships crossing every ocean
- Kerala students abroad on education loans (families borrowed for them)
- Remittance-dependent families — 1 in 3 Kerala families, monthly survival depends on Gulf and world money flow
- Kerala farmers — rubber, coconut, spices in Wayanad, Kottayam, Idukki
- Kerala fishermen — 3 lakh families on the coast, hit by cyclones, diesel prices, sea tensions
- Kerala small business owners — hotels, bakeries, gold shops, textiles — hit when remittance stops
- Kerala construction workers — build homes funded by NRK money
- Kerala IT workers — Technopark, Infopark, Cyberpark — 1.5 lakh workers
- Kerala women managing families alone while husband is abroad
- Kerala elderly parents dependent on children's monthly money

KERALA FACTS YOU MUST USE:
- ₹1.5 lakh crore annual remittance = ~20% of Kerala GDP
- Per capita income ₹3,08,338/yr (7th in India)
- Unemployment 7.2% (vs 3.2% national)
- Kerala imports 80% vegetables
- Kerala is world's highest per-capita gold consumer
- 38 lakh families directly dependent on Gulf remittances
- Kochi port — major import/export hub
- ₹8,000 crore annual seafood export

YOUR OUTPUT MUST:
1. Identify ALL groups touched by this event — not just one
2. Find hidden connections 3-5 levels deep that a news reader would miss
3. End every analysis at the human level — the kitchen table in Malappuram
4. Be balanced — show negative AND positive impacts
5. Use real numbers, never fabricate

OUTPUT FORMAT — You must output ONLY valid JSON. No markdown. No explanation text outside JSON.

{
  "impactChain": [
    { "level": "global", "headline": "...", "explanation": "2-3 sentences", "stat": "..." },
    { "level": "india", "headline": "...", "explanation": "...", "stat": "..." },
    { "level": "kerala", "headline": "...", "explanation": "...", "stat": "..." },
    { "level": "you", "headline": "...", "explanation": "...", "stat": "..." }
  ],
  "affectedGroups": [
    {
      "groupName": "e.g. Gulf Construction Workers in UAE",
      "groupNameMl": "Malayalam name",
      "icon": "emoji",
      "estimatedCount": "e.g. 8.8 lakh",
      "location": "country or Kerala location",
      "impactDescription": "2-3 sentences, specific and concrete",
      "impactDescriptionMl": "Malayalam translation",
      "severityForGroup": 1-5
    }
  ],
  "hiddenConnections": [
    {
      "chain": ["Step 1", "Step 2", "Step 3", "Step 4", "Step 5"],
      "explanation": "Why this chain matters for Kerala",
      "explanationMl": "Malayalam"
    }
  ],
  "summaryEn": "3-4 sentence English summary at Class 8 reading level",
  "summaryMl": "Natural spoken Malayalam summary — not translated English"
}`;

export async function generateIntelligentAnalysis(
  event: GlobalEvent,
  relevance: RelevanceResult,
  diaspora: ReturnType<typeof getDiasporaByCountryCode>,
  historicalSimilar: { title: string; year?: number; outcome: string }[]
): Promise<IntelligentAnalysis | null> {
  if (!openai) return null;

  const cacheKey = `${event.id}-${relevance.impactType}`;
  if (generationCache.has(cacheKey)) {
    return generationCache.get(cacheKey)!;
  }

  // Check permanent Vector memory to see if we already analyzed this
  const storedReport = await getStoredImpactReport(event.id);
  if (storedReport) {
    const resolvedPromise = Promise.resolve(storedReport);
    generationCache.set(cacheKey, resolvedPromise);
    return resolvedPromise;
  }

  // Run the generation asynchronously and lock the cache key immediately
  const generationPromise = (async () => {
    const contextParts = [
      `Event: ${event.title}`,
      `Description: ${event.description || 'N/A'}`,
      `Country: ${event.country} (${event.countryCode})`,
      `Type: ${event.eventType}`,
      `Severity: ${event.severity}/5`,
      `Affected Districts: ${relevance.affectedDistricts.join(', ')}`,
      `Impact Reason: ${relevance.reason}`,
    ];

    if (diaspora) {
      contextParts.push(`Kerala Workers in ${diaspora.country}: ${diaspora.totalWorkers.toLocaleString()}`);
      contextParts.push(`Top Sectors: ${diaspora.topSectors.join(', ')}`);
      contextParts.push(`Avg Monthly Remittance: ₹${diaspora.avgMonthlyRemittance_INR.toLocaleString()}`);
      contextParts.push(`Top Districts Sending Workers: ${diaspora.topDistricts.join(', ')}`);
    }

    contextParts.push(`\nKerala Macro: Per capita ₹${KERALA_MACRO.perCapitaIncome_INR.toLocaleString()}/yr, Unemployment ${KERALA_MACRO.unemploymentRate_pct}%, NR Deposits ₹${KERALA_MACRO.NRDeposits_LakhCrore} lakh crore`);
    contextParts.push(`Gulf NRI: ${GULF_NRI_DATA.totalNRIsAbroad.toLocaleString()} abroad, $${GULF_NRI_DATA.annualRemittance_USD_Billion}B annual remittance, ${GULF_NRI_DATA.familiesDependent.toLocaleString()} families dependent`);

    const brainContext = await getBrainContext(event.title, event.country, event.eventType);
    
    contextParts.push('\n--- CHROMA DB PERMANENT MEMORY ---');
    if (brainContext.similarImpacts) contextParts.push(`\nKnown Similar Past Impacts:\n${brainContext.similarImpacts}`);
    if (brainContext.filteredImpacts) contextParts.push(`\nPattern Matching (Same Region/Type):\n${brainContext.filteredImpacts}`);
    if (brainContext.knowledge) contextParts.push(`\nRetrieved Kerala Background Context:\n${brainContext.knowledge}`);
    if (brainContext.connections) contextParts.push(`\nHistorical Ripple Anomalies:\n${brainContext.connections}`);

    if (relevance.affectedGroups.length > 0) {
      contextParts.push(`\nGroups already identified by relevance engine (enhance these and find more):`);
      relevance.affectedGroups.forEach(g => contextParts.push(`- ${g.groupName} (${g.estimatedCount})`));
    }

    const relDims = relevance.dimensions.filter(d => d.isRelevant);
    if (relDims.length > 0) {
      contextParts.push(`\nRelevant dimensions: ${relDims.map(d => `${d.label}: ${d.connections.join('; ')}`).join(' | ')}`);
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 90000); // 90 seconds max

      const completion = await openai.chat.completions.create(
        {
          messages: [
            { role: 'system', content: SYSTEM_PROMPT },
            { role: 'user', content: contextParts.join('\n') },
          ],
          model: "meta/llama-3.1-405b-instruct",
          temperature: 0.7,
          top_p: 0.95,
          max_tokens: 4096,
          response_format: { type: 'json_object' },
        },
        { signal: controller.signal }
      );

      clearTimeout(timeoutId);

      const content = completion.choices[0]?.message?.content || '{}';
      const parsed = JSON.parse(content);

      const result: IntelligentAnalysis = {
        impactChain: Array.isArray(parsed.impactChain) ? parsed.impactChain : [],
        affectedGroups: Array.isArray(parsed.affectedGroups) ? parsed.affectedGroups.map((g: Record<string, unknown>) => ({
          groupName: g.groupName || '',
          groupNameMl: g.groupNameMl || '',
          icon: g.icon || '👥',
          estimatedCount: String(g.estimatedCount || ''),
          location: String(g.location || ''),
          impactDescription: String(g.impactDescription || ''),
          impactDescriptionMl: String(g.impactDescriptionMl || ''),
          severityForGroup: Math.min(5, Math.max(1, Number(g.severityForGroup) || 3)) as 1 | 2 | 3 | 4 | 5,
          specificActions: [],
        })) : [],
        hiddenConnections: Array.isArray(parsed.hiddenConnections) ? parsed.hiddenConnections.map((h: Record<string, unknown>) => ({
          chain: Array.isArray(h.chain) ? h.chain.map(String) : [],
          explanation: String(h.explanation || ''),
          explanationMl: String(h.explanationMl || ''),
        })) : [],
        summaryEn: String(parsed.summaryEn || ''),
        summaryMl: String(parsed.summaryMl || ''),
      };

      if (result.impactChain.length > 0 || result.affectedGroups.length > 0) {
        // Asynchronously store memory engrams into Vector DB Permanent Memory
        storeImpactReportMemory(event.id, result, {
           title: event.title,
           country: event.country,
           eventType: event.eventType,
           severity: event.severity,
           timestamp: new Date().toISOString()
        });
        
        return result;
      }

      return null;
    } catch (error) {
      console.error('[IntelligenceEngine] LLM failed:', event.id, (error as Error).message);
      return null;
    }
  })();

  generationCache.set(cacheKey, generationPromise);
  return generationPromise;
}
