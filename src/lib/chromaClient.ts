// A singleton instance of ChromaClient
let chromaClient: any = null;
let isChromaAvailable = true;
let isInitialized = false;

const COLLECTION_NAME = "historical_events";

// Initialize asynchronously
async function initChroma() {
  if (isInitialized) return;
  try {
    // const { ChromaClient } = await import('chromadb');
    // chromaClient = new ChromaClient({ path: "http://localhost:8000" });
    chromaClient = null;
    isChromaAvailable = false;
    isInitialized = true;
  } catch (e) {
    isChromaAvailable = false;
    isInitialized = true;
  }
}

export async function getSimilarHistoricalEvents(query: string, eventType: string, countryCode: string) {
  if (!isInitialized) {
    await initChroma();
  }
  if (!chromaClient || !isChromaAvailable) {
    return fallbackHistoricalEvents(eventType, countryCode);
  }

  try {
    let collection;
    try {
      collection = await chromaClient.getOrCreateCollection({ name: COLLECTION_NAME });
    } catch (err: any) {
      if (err.name === 'ChromaConnectionError' || err.message?.includes('Failed to connect')) {
        isChromaAvailable = false;
        return fallbackHistoricalEvents(eventType, countryCode);
      }
      throw err;
    }
    
    // We try to query
    const results = await collection.query({
      queryTexts: [query],
      nResults: 2,
    });

    if (!results.documents || results.documents.length === 0 || results.documents[0].length === 0) {
      return fallbackHistoricalEvents(eventType, countryCode);
    }

    // Format results to match the historical structure
    const retrieved = [];
    for (let i = 0; i < results.documents[0].length; i++) {
        const doc = results.documents[0][i];
        if (doc) {
           // We expect the document to contain the JSON serialized historical event
           try {
             retrieved.push(JSON.parse(doc as string));
           } catch {
             retrieved.push({ title: doc, outcome: 'Historical precedent based on semantic similarity.' });
           }
        }
    }
    
    return retrieved;
  } catch (err: any) {
    if (err.name !== 'ChromaConnectionError' && !err.message?.includes('Failed to connect')) {
      console.error("ChromaDB query failed, falling back to static historical data.", err);
    }
    isChromaAvailable = false;
    return fallbackHistoricalEvents(eventType, countryCode);
  }
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
function fallbackHistoricalEvents(eventType: string, _countryCode: string) {
  // We use the existing static mapping that was previously in impactChainGenerator
  const history: Record<string, { title: string; year: number; outcome: string }[]> = {
    conflict: [
      { title: 'Gulf War 1990 — Mass evacuation of Keralites', year: 1990, outcome: 'India evacuated 1.7 lakh Indians, majority Keralites, from Kuwait in 59 days. Many returned with nothing.' },
      { title: 'Iraq War 2003 — Kerala workers stranded', year: 2003, outcome: 'Thousands of Kerala workers in Gulf faced job losses as regional economy slowed. Remittances dipped 15% that year.' },
    ],
    natural_disaster: [
      { title: 'Kerala Floods 2018', year: 2018, outcome: 'Worst flooding in 100 years. 483 died, 14 lakh displaced. ₹40,000 crore economic damage. Gulf Keralites sent massive emergency remittances.' },
      { title: 'Kerala Floods 2019', year: 2019, outcome: 'Consecutive year flooding. Wayanad, Malappuram worst hit. Emergency protocols still inadequate.' },
      { title: 'Wayanad Landslides 2024', year: 2024, outcome: 'Massive landslides in Chooralmala and Mundakkai. Over 200 killed. Entire settlements buried.' },
    ],
    disease_outbreak: [
      { title: 'Nipah Virus 2018 — Kerala', year: 2018, outcome: 'Kerala contained Nipah with 17 deaths. Strict contact tracing. International flights monitored.' },
      { title: 'COVID-19 2020', year: 2020, outcome: '20 lakh+ Kerala NRIs returned. Gulf jobs lost. Remittances crashed. Kerala\'s ₹1 lakh crore remittance economy disrupted for 2 years.' },
    ],
    oil_price: [
      { title: 'Oil Price Crash 2014-15', year: 2014, outcome: 'Gulf construction projects stalled. 2 lakh Kerala workers returned. Malappuram and Thrissur real estate markets dropped 20%.' },
      { title: 'Oil Price Crash 2020', year: 2020, outcome: 'COVID + oil crash double blow. Gulf employers cut salaries 30-50%. Return migration spiked 38%.' },
    ],
    economic_crisis: [
      { title: 'Global Financial Crisis 2008', year: 2008, outcome: 'Dubai property crash. Kerala construction workers lost jobs in thousands. Remittance growth slowed for 3 years.' },
    ],
    currency_change: [
      { title: 'Rupee Depreciation 2022', year: 2022, outcome: 'INR fell to ₹83/USD. Gulf remittances temporarily worth more in rupees. Silver lining for Kerala families but short-lived.' },
    ],
    shipping_disruption: [
      { title: 'Houthi Red Sea Attacks 2024', year: 2024, outcome: 'Shipping rerouted around Africa. Kerala import costs rose 15-20%. Medicine and electronics prices increased.' },
    ],
  };

  const results: { title: string; year: number; outcome: string }[] = [];
  if (history[eventType]) {
    results.push(...history[eventType]);
  }
  return results.slice(0, 3);
}
