import { populateKeralaKnowledgeStatic, initChroma } from '../src/lib/chromaClient';

const knowledgeBase = [
    {
        id: "kerala_gulf_trade_1",
        text: "Gulf countries employ around 3 million Keralites, primarily concentrated in UAE structural trades, hospitality, and healthcare (especially nursing in Saudi Arabia and Kuwait).",
        metadata: { category: "diaspora", relevance: "high" }
    },
    {
        id: "kerala_agriculture_1",
        text: "Kerala's domestic economy relies heavily on cash crops like cardamom, black pepper, rubber, and coconut. The hilly districts like Wayanad and Idukki are highly vulnerable to climate hazards and landslide exposure.",
        metadata: { category: "agriculture", relevance: "high" }
    },
    {
        id: "kerala_remittance_economics",
        text: "Remittances account for roughly 20% of Kerala's gross domestic product. Geopolitical strife, oil price crashes, or new taxation policies targeting expat workers in the Middle East cause massive consumption slow-downs in Malappuram, Kozhikode, and Thrissur districts.",
        metadata: { category: "economics", relevance: "critical" }
    },
    {
        id: "kerala_import_dependency",
        text: "Kerala has a massive import dependency, bringing in nearly 80% of its daily consumable goods, including vegetables and meat, via border checkpoints from Tamil Nadu and Karnataka. Consequently, national diesel fuel price hikes cause disproportionately rapid inflation inside Kerala.",
        metadata: { category: "trade", relevance: "high" }
    },
    {
        id: "kerala_western_migration",
        text: "In recent years, youth migration from Kerala has heavily shifted towards students pursuing higher education in Western nations (Canada, UK, Germany, Australia) using substantial educational loans backed by local real estate. Global changes to visa policies directly trigger loan defaults back home.",
        metadata: { category: "diaspora_youth", relevance: "high" }
    }
];

async function run() {
    console.log("Connecting to Local ChromaDB Brain Server...");
    await initChroma();
    console.log("Vector Connection Established. Injecting Kerala state context bindings...");
    
    let success = 0;
    for (const engram of knowledgeBase) {
        try {
            await populateKeralaKnowledgeStatic(engram.id, engram.text, engram.metadata);
            console.log(`[+] Encodded Vector Engram: ${engram.id}`);
            success++;
        } catch (e) {
            console.error(`[-] Failed to inject vector chunk ${engram.id}:`, e);
        }
    }
    
    console.log(`\nOperation Complete. ${success}/${knowledgeBase.length} knowledge engrams safely stored in permanent memory.`);
    process.exit(0);
}

run();
