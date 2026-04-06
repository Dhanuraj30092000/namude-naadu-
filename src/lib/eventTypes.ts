// ============================================
// Nadu Nammude v2 — Event Type Templates
// Impact chain templates + default actions
// ============================================

import { ImpactChainTemplate, WhatToDo } from './types';

// ── Default helplines & contacts ──────────────────────────────────────────────

const NORKA_HELPLINE: WhatToDo = {
  action: 'Call NORKA-ROOTS helpline for assistance',
  actionMl: 'NORKA-ROOTS ഹെൽപ്‌ലൈൻ വിളിക്കുക',
  contact: '1800-425-3939 (Toll Free)',
  icon: '📞',
};

const EMBASSY_CONTACT: WhatToDo = {
  action: 'Contact the Indian Embassy in the affected country',
  actionMl: 'ബാധിത രാജ്യത്തെ ഇന്ത്യൻ എംബസിയുമായി ബന്ധപ്പെടുക',
  url: 'https://www.mea.gov.in/indian-missions-abroad.htm',
  icon: '🏛️',
};

const MEA_HELPLINE: WhatToDo = {
  action: 'Call MEA 24/7 helpline for Indians abroad',
  actionMl: 'വിദേശത്തെ ഇന്ത്യക്കാർക്കായി MEA ഹെൽപ്‌ലൈൻ',
  contact: '+91-11-23012113',
  icon: '🆘',
};

const MADAD_PORTAL: WhatToDo = {
  action: 'Register your concern on MADAD portal (MEA)',
  actionMl: 'MADAD പോർട്ടലിൽ പരാതി രജിസ്റ്റർ ചെയ്യുക',
  url: 'https://madad.gov.in',
  icon: '💻',
};

const NDPREM: WhatToDo = {
  action: 'Apply for NORKA NDPREM loan (up to ₹30 lakh for returnees)',
  actionMl: 'NORKA NDPREM ലോൺ അപേക്ഷിക്കുക (₹30 ലക്ഷം വരെ)',
  url: 'https://www.norkaroots.org',
  icon: '💰',
};

const EXCHANGE_MONITOR: WhatToDo = {
  action: 'Monitor exchange rates before sending/receiving remittance',
  actionMl: 'പണം അയയ്ക്കുന്നതിന് മുമ്പ് വിനിമയ നിരക്ക് പരിശോധിക്കുക',
  icon: '💱',
};

const SDMA_HELPLINE: WhatToDo = {
  action: 'Call Kerala SDMA disaster helpline',
  actionMl: 'കേരള SDMA ദുരന്ത ഹെൽപ്‌ലൈൻ വിളിക്കുക',
  contact: '1077',
  icon: '🚨',
};

const WHO_ALERT: WhatToDo = {
  action: 'Follow WHO guidelines for the outbreak region',
  actionMl: 'WHO മാർഗ്ഗനിർദ്ദേശങ്ങൾ പാലിക്കുക',
  url: 'https://www.who.int/emergencies',
  icon: '🏥',
};


// ── Event Type Templates ──────────────────────────────────────────────────────

export const EVENT_TYPE_TEMPLATES: ImpactChainTemplate[] = [
  {
    eventType: 'conflict',
    label: 'Armed Conflict',
    labelMl: 'സായുധ സംഘർഷം',
    icon: '⚔️',
    color: '#ef4444',
    defaultChain: [
      'Armed conflict or military tensions escalate in {country}',
      'Safety threat to {workerCount} Kerala workers in {country}, especially in {sectors}',
      'Movement restrictions and curfews limit workers\' ability to reach jobs',
      'Employers delay salary payments due to economic uncertainty',
      'Monthly remittance of ₹{remittance} from {country} to Kerala families disrupted',
      'Families in {districts} face income gap — EMIs, school fees, medical bills pile up',
      '{district} local economy slows as remittance-funded spending drops',
    ],
    defaultWhatToDo: [NORKA_HELPLINE, EMBASSY_CONTACT, MEA_HELPLINE, MADAD_PORTAL],
  },
  {
    eventType: 'economic_crisis',
    label: 'Economic Crisis',
    labelMl: 'സാമ്പത്തിക പ്രതിസന്ധി',
    icon: '📉',
    color: '#f97316',
    defaultChain: [
      'Economic downturn or recession signals in {country}',
      'Job cuts and salary reductions in {sectors} sector',
      'Kerala workers face contract non-renewals and layoffs',
      'Monthly remittance from {country} drops from ₹{remittance} average',
      'Family purchasing power in {districts} falls significantly',
      'Real estate, gold trade, and local businesses in {district} slow down',
    ],
    defaultWhatToDo: [NORKA_HELPLINE, NDPREM, EXCHANGE_MONITOR],
  },
  {
    eventType: 'oil_price',
    label: 'Oil Price Shock',
    labelMl: 'എണ്ണ വില ആഘാതം',
    icon: '🛢️',
    color: '#a855f7',
    defaultChain: [
      'Global crude oil prices shift significantly',
      'Gulf economies — which are oil-dependent — face budget pressures',
      'Construction projects in {country} face delays or cost overruns',
      'Worker contracts not renewed; hiring freeze in {sectors}',
      '{workerCount} Kerala workers in {country} at risk of forced return',
      'Simultaneously, fuel prices in Kerala rise, increasing transport & goods costs',
      'Double impact: less remittance income AND higher daily living costs in Kerala',
    ],
    defaultWhatToDo: [NORKA_HELPLINE, NDPREM, EXCHANGE_MONITOR],
  },
  {
    eventType: 'shipping_disruption',
    label: 'Shipping Disruption',
    labelMl: 'ഷിപ്പിംഗ് തടസ്സം',
    icon: '🚢',
    color: '#6366f1',
    defaultChain: [
      'Shipping route disrupted near {country} — cargo rerouted',
      'Shipping costs rise 30-50% on affected routes',
      'Import prices at Kochi Port increase for essential goods',
      'Consumer goods, medicines, and construction materials cost more in Kerala',
      'Household budgets squeezed — especially for low-income families in {districts}',
    ],
    defaultWhatToDo: [
      { action: 'Monitor Kochi Port updates for import delays', actionMl: 'ഇറക്കുമതി കാലതാമസത്തിന് കൊച്ചി തുറമുഖ അപ്‌ഡേറ്റുകൾ നിരീക്ഷിക്കുക', icon: '🚢' },
      { action: 'Check Supplyco and HORTICORP for subsidized essentials', actionMl: 'സബ്‌സിഡി സാധനങ്ങൾക്ക് സപ്ലൈകോ, ഹോർട്ടികോർപ്പ് പരിശോധിക്കുക', icon: '🏪' },
    ],
  },
  {
    eventType: 'currency_change',
    label: 'Currency Fluctuation',
    labelMl: 'കറൻസി ഏറ്റക്കുറച്ചിൽ',
    icon: '💱',
    color: '#14b8a6',
    defaultChain: [
      '{currency} strengthens/weakens against Indian Rupee',
      'Same remittance transfer from {country} now worth more/less in INR',
      'Direct impact on {familyCount} Kerala families receiving monthly remittances',
      'Monthly income change of ₹{changeAmount} per family in {districts}',
    ],
    defaultWhatToDo: [EXCHANGE_MONITOR, NORKA_HELPLINE],
  },
  {
    eventType: 'natural_disaster',
    label: 'Natural Disaster',
    labelMl: 'പ്രകൃതി ദുരന്തം',
    icon: '🌋',
    color: '#dc2626',
    defaultChain: [
      'Major natural disaster strikes {country} — {disasterType}',
      'Infrastructure damaged, communication lines cut in affected areas',
      '{workerCount} Kerala workers in {country} potentially in affected zones',
      'Families in {districts} unable to contact their relatives',
      'Evacuation and emergency assistance needed for stranded workers',
      'NORKA and Indian Embassy activate emergency response',
    ],
    defaultWhatToDo: [NORKA_HELPLINE, EMBASSY_CONTACT, MEA_HELPLINE, MADAD_PORTAL, SDMA_HELPLINE],
  },
  {
    eventType: 'disease_outbreak',
    label: 'Disease Outbreak',
    labelMl: 'രോഗ വ്യാപനം',
    icon: '🦠',
    color: '#e11d48',
    defaultChain: [
      'Disease outbreak reported in {country} — health alert issued',
      'Quarantine protocols activated in affected region',
      'Kerala workers in {sectors} face job suspension during quarantine',
      'Income stops for quarantined workers — no salary during suspension',
      'Family support needed in {districts} as remittance halts',
      'Kerala health department on alert for returning travelers',
    ],
    defaultWhatToDo: [WHO_ALERT, EMBASSY_CONTACT, NORKA_HELPLINE,
      { action: 'Call Kerala Health Department helpline', actionMl: 'കേരള ആരോഗ്യ വകുപ്പ് ഹെൽപ്‌ലൈൻ', contact: 'Disha: 1056', icon: '🏥' },
    ],
  },
  {
    eventType: 'visa_law_change',
    label: 'Visa / Law Change',
    labelMl: 'വിസ / നിയമ മാറ്റം',
    icon: '📋',
    color: '#0891b2',
    defaultChain: [
      '{country} announces changes to visa/immigration/labour laws',
      'Legal status of Kerala workers in {sectors} affected',
      'Uncertainty about permit renewals creates stress for {workerCount} workers',
      'Some workers may face forced return to Kerala',
      'Families in {districts} face disrupted plans — education loans, house construction, medical treatment',
    ],
    defaultWhatToDo: [EMBASSY_CONTACT, NORKA_HELPLINE, MADAD_PORTAL],
  },
  {
    eventType: 'climate_event',
    label: 'Climate Event',
    labelMl: 'കാലാവസ്ഥാ സംഭവം',
    icon: '🌪️',
    color: '#0d9488',
    defaultChain: [
      'Extreme weather event — {eventDetail} — affecting {region}',
      'Agricultural damage and infrastructure impact in the region',
      'If hitting Kerala directly: coastal erosion, flooding in {districts}',
      'Crop damage affects farmers in {district} — income loss for agricultural families',
      'If global: supply chain effects raise prices of imported goods in Kerala',
    ],
    defaultWhatToDo: [SDMA_HELPLINE,
      { action: 'Follow IMD weather alerts for your district', actionMl: 'നിങ്ങളുടെ ജില്ലയ്ക്കുള്ള IMD കാലാവസ്ഥ അലേർട്ടുകൾ ശ്രദ്ധിക്കുക', icon: '🌦️' },
    ],
  },
  {
    eventType: 'supply_chain',
    label: 'Supply Chain Disruption',
    labelMl: 'വിതരണ ശൃംഖല തടസ്സം',
    icon: '📦',
    color: '#8b5cf6',
    defaultChain: [
      'Global supply chain disruption affecting {commodity} supply',
      'Prices of {commodity} rise on international markets',
      'Indian importers face higher costs and delivery delays',
      'Kerala — which imports 80% of its vegetables and depends on imported medicine and materials — hit harder',
      'Consumer prices rise in {districts}, hitting daily wage workers and pensioners hardest',
    ],
    defaultWhatToDo: [
      { action: 'Use Supplyco outlets for subsidized essentials', actionMl: 'സബ്‌സിഡി സാധനങ്ങൾക്ക് സപ്ലൈകോ ഉപയോഗിക്കുക', icon: '🏪' },
    ],
  },
  {
    eventType: 'aviation_disruption',
    label: 'Aviation Disruption',
    labelMl: 'വ്യോമയാന തടസ്സം',
    icon: '✈️',
    color: '#2563eb',
    defaultChain: [
      'Aviation disruption — airport closures or flight cancellations affecting {country}',
      'Kerala workers unable to travel for job renewals or emergencies',
      'Families in {districts} unable to reunite during crises',
      'Air India Express and other Kerala-Gulf routes most affected',
    ],
    defaultWhatToDo: [EMBASSY_CONTACT, NORKA_HELPLINE,
      { action: 'Check Air India Express for alternative flight status', actionMl: 'ബദൽ ഫ്ലൈറ്റ് നിലയ്ക്ക് എയർ ഇന്ത്യ എക്സ്പ്രസ് പരിശോധിക്കുക', icon: '✈️' },
    ],
  },
  {
    eventType: 'internet_outage',
    label: 'Internet Outage',
    labelMl: 'ഇന്റർനെറ്റ് തടസ്സം',
    icon: '🔌',
    color: '#64748b',
    defaultChain: [
      'Undersea cable cut or internet outage affecting {country}',
      'Communication between Kerala families and workers abroad disrupted',
      'Online remittance services may be temporarily unavailable',
      'Kerala IT workers providing remote services to {country} face project delays',
    ],
    defaultWhatToDo: [
      { action: 'Use alternative communication channels (SMS, phone calls)', actionMl: 'ബദൽ ആശയവിനിമയ മാർഗങ്ങൾ ഉപയോഗിക്കുക', icon: '📱' },
    ],
  },
  {
    eventType: 'banking_disruption',
    label: 'Banking/Remittance Disruption',
    labelMl: 'ബാങ്കിംഗ്/റെമിറ്റൻസ് തടസ്സം',
    icon: '🏦',
    color: '#d97706',
    defaultChain: [
      'Banking system disruption or remittance channel blockage affecting {country}',
      'Money transfer from {country} to India delayed or blocked',
      '{familyCount} Kerala families miss expected monthly transfers',
      'EMI payments, school fees, and daily expenses in {districts} affected',
    ],
    defaultWhatToDo: [NORKA_HELPLINE, EXCHANGE_MONITOR,
      { action: 'Contact your bank about alternative remittance channels', actionMl: 'ബദൽ റെമിറ്റൻസ് മാർഗങ്ങളെക്കുറിച്ച് ബാങ്കുമായി ബന്ധപ്പെടുക', icon: '🏦' },
    ],
  },
  {
    eventType: 'sanctions',
    label: 'International Sanctions',
    labelMl: 'അന്താരാഷ്ട്ര ഉപരോധം',
    icon: '🚫',
    color: '#b91c1c',
    defaultChain: [
      'New international sanctions imposed on {country}',
      'Trade and financial transactions with {country} restricted',
      'Kerala workers in {country} face banking and remittance difficulties',
      'Prices of goods traded with {country} may rise in Indian markets',
      'Kerala families in {districts} affected by disrupted money flow',
    ],
    defaultWhatToDo: [EMBASSY_CONTACT, NORKA_HELPLINE, MADAD_PORTAL],
  },
  {
    eventType: 'political_instability',
    label: 'Political Instability',
    labelMl: 'രാഷ്ട്രീയ അസ്ഥിരത',
    icon: '🏛️',
    color: '#7c3aed',
    defaultChain: [
      'Political crisis or instability in {country} — protests, coups, or government collapse',
      'Business operations disrupted, projects on hold',
      'Kerala workers face uncertain employment and safety risks',
      'Travel restrictions may prevent workers from leaving {country}',
      'Families in {districts} worry about safety of relatives',
    ],
    defaultWhatToDo: [EMBASSY_CONTACT, MEA_HELPLINE, NORKA_HELPLINE, MADAD_PORTAL],
  },
  {
    eventType: 'food_price_shock',
    label: 'Food Price Shock',
    labelMl: 'ഭക്ഷ്യ വില ആഘാതം',
    icon: '🌾',
    color: '#ca8a04',
    defaultChain: [
      'Global food/commodity prices spike due to {cause}',
      'India faces higher import costs for {commodity}',
      'Kerala — importing 80% of its vegetables — sees market prices rise sharply',
      'Monthly grocery bill for average Kerala family rises by ₹2,000-3,000',
      'Daily wage workers, auto drivers, and pensioners in {districts} hit hardest',
    ],
    defaultWhatToDo: [
      { action: 'Buy from Supplyco, HORTICORP, and Maveli stores for subsidized rates', actionMl: 'സബ്‌സിഡി നിരക്കിലുള്ള സാധനങ്ങൾക്ക് സപ്ലൈകോ, മാവേലി സ്‌റ്റോറുകൾ ഉപയോഗിക്കുക', icon: '🏪' },
      { action: 'Grow kitchen garden vegetables (Subhiksha Keralam scheme)', actionMl: 'അടുക്കളത്തോട്ടം നട്ടുവളർത്തുക (സുഭിക്ഷ കേരളം)', icon: '🌱' },
    ],
  },
];

export function getTemplateForEventType(eventType: string): ImpactChainTemplate | undefined {
  return EVENT_TYPE_TEMPLATES.find(t => t.eventType === eventType);
}
