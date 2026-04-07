// ============================================
// Nadu Nammude — ChromaDB Permanent Memory Engine
// ============================================

import { IntelligentAnalysis } from './intelligenceEngine';

// Custom embedding function bridging NVIDIA NIM Nemotron-1B-v2 (Native Malayalam/Arabic capable!)
export class NIMEmbeddingFunction {
    private apiKey: string;
    constructor(apiKey: string) {
        this.apiKey = apiKey;
    }
    
    public async generate(texts: string[]): Promise<number[][]> {
        try {
            const response = await fetch("https://integrate.api.nvidia.com/v1/embeddings", {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    input: texts,
                    model: "nvidia/llama-nemotron-embed-1b-v2",
                    input_type: "query",
                    encoding_format: "float",
                    truncate: "NONE"
                })
            });

            if (!response.ok) {
               console.error("[NIM Embed] HTTP Error:", response.status);
               // return zero vector fallback rather than completely crashing the RAG pipeline
               return texts.map(() => Array(1024).fill(0));
            }

            const data = await response.json();
            return data.data.map((d: any) => d.embedding);
        } catch (err) {
            console.error("[NIM Embed] Network Error:", err);
            return texts.map(() => Array(1024).fill(0));
        }
    }
}

// Global Collections
let chromaClient: any = null;
let collect_impact_reports: any = null;
let collect_kerala_knowledge: any = null;
let collect_world_connections: any = null;
let collect_event_outcomes: any = null;

let isChromaAvailable = false;
let isInitialized = false;

export async function initChroma() {
    if (isInitialized) return;
    try {
        const { ChromaClient } = await import('chromadb');
        chromaClient = new ChromaClient({ path: "http://localhost:8000" });
        
        // Test connection
        await chromaClient.heartbeat();

        const embedder = new NIMEmbeddingFunction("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");

        collect_impact_reports = await chromaClient.getOrCreateCollection({ name: "impact_reports", embeddingFunction: embedder });
        collect_kerala_knowledge = await chromaClient.getOrCreateCollection({ name: "kerala_knowledge", embeddingFunction: embedder });
        collect_world_connections = await chromaClient.getOrCreateCollection({ name: "world_connections", embeddingFunction: embedder });
        collect_event_outcomes = await chromaClient.getOrCreateCollection({ name: "event_outcomes", embeddingFunction: embedder });
        
        isChromaAvailable = true;
        console.log("✅ ChromaDB Connected with NIM Nemotron Embeddings");
    } catch (e) {
        // Will silently fall back if backend python server isn't spun up yet
        isChromaAvailable = false;
    } finally {
        isInitialized = true;
    }
}

// RAG Execution pipeline
export async function getBrainContext(title: string, country: string, eventType: string) {
  if (!isInitialized) await initChroma();
  if (!isChromaAvailable) return { similarImpacts: "", filteredImpacts: "", knowledge: "", connections: "" };

  const genericSearchStr = `${title} in ${country}`;
  
  try {
      // 1. Similarity search across generic impact reports
      const p1 = collect_impact_reports.query({
         queryTexts: [genericSearchStr], nResults: 2
      });
      
      // 2. Strict filtering constraints
      const p2 = collect_impact_reports.query({
         queryTexts: [genericSearchStr], 
         nResults: 2,
         where: { 
             "$and": [
                 { country: { "$eq": country } },
                 { event_type: { "$eq": eventType } }
             ]
         }
      });

      // 3. Relevant static structural facts about Kerala
      const p3 = collect_kerala_knowledge.query({
         queryTexts: [genericSearchStr], nResults: 3
      });

      // 4. Look up previously identified anomaly patterns
      const p4 = collect_world_connections.query({
         queryTexts: [genericSearchStr], nResults: 3
      });

      // We use catch for empty DB exceptions on first run
      const [r1, r2, r3, r4] = await Promise.all([
         p1.catch(() => ({documents: []})),
         p2.catch(() => ({documents: []})),
         p3.catch(() => ({documents: []})),
         p4.catch(() => ({documents: []}))
      ]);

      return {
        similarImpacts: r1.documents?.[0]?.join('\n----\n') || '',
        filteredImpacts: r2.documents?.[0]?.join('\n----\n') || '',
        knowledge: r3.documents?.[0]?.join('\n----\n') || '',
        connections: r4.documents?.[0]?.join('\n----\n') || '',
      }
  } catch (e) {
      console.error("ChromaDB Query Error:", e);
      return { similarImpacts: "", filteredImpacts: "", knowledge: "", connections: "" };
  }
}

// Retrieves a specifically identified past analysis report directly if it exists
export async function getStoredImpactReport(eventId: string): Promise<IntelligentAnalysis | null> {
    if (!isInitialized) await initChroma();
    if (!isChromaAvailable || !collect_impact_reports) return null;
    
    try {
        const result = await collect_impact_reports.get({
            ids: [eventId]
        });
        
        if (result && result.documents && result.documents.length > 0 && result.documents[0]) {
            return JSON.parse(result.documents[0] as string) as IntelligentAnalysis;
        }
    } catch (e) {
        console.error("Failed to retrieve stored memory from Chroma:", e);
    }
    return null;
}

// Submits newly reasoned discoveries back into the active Vector DB bounds
export async function storeImpactReportMemory(eventId: string, report: IntelligentAnalysis, eventArgs: { title: string, country: string, eventType: string, severity: number, timestamp: string }) {
   if (!isInitialized) await initChroma();
   if (!isChromaAvailable) return;
   
   try {
       await collect_impact_reports.upsert({
           ids: [eventId],
           documents: [JSON.stringify(report)],
           metadatas: [{
               event_type: eventArgs.eventType,
               country: eventArgs.country,
               affected_groups: report.affectedGroups.map(g => g.groupName).join(','),
               severity: eventArgs.severity,
               date: eventArgs.timestamp,
               resolved: "false"
           }]
       });

       for (let i = 0; i < report.hiddenConnections.length; i++) {
           const conn = report.hiddenConnections[i];
           const connId = `${eventId}-conn-${i}`;
           await collect_world_connections.upsert({
               ids: [connId],
               documents: [JSON.stringify(conn)],
               metadatas: [{
                   trigger_event_type: eventArgs.eventType,
                   country: eventArgs.country
               }]
           });
       }
   } catch (e) {
       console.error("Failed to store memories in Chroma:", e);
   }
}

// Deprecated fallback mock
export async function getSimilarHistoricalEvents(query: string, eventType: string, countryCode: string) {
    return [];
}

export async function populateKeralaKnowledgeStatic(id: string, text: string, metadata: any) {
    if (!isInitialized) await initChroma();
    if (!isChromaAvailable || !collect_kerala_knowledge) return;
    return collect_kerala_knowledge.upsert({
        ids: [id], documents: [text], metadatas: [metadata]
    });
}
