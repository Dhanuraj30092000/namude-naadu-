// ============================================
// Nadu Nammude v2 — Kerala Diaspora Database
// Source: NORKA, Kerala Migration Survey 2023,
// RBI Remittance Data, World Bank Migration
// ============================================

import { DiasporaEntry } from './types';

export const KERALA_DIASPORA: DiasporaEntry[] = [
  // ── GCC Countries (80% of Kerala migrants) ──────────────────────────────

  {
    country: 'United Arab Emirates',
    countryCode: 'AE',
    totalWorkers: 880000,
    topDistricts: ['Malappuram', 'Thrissur', 'Kannur', 'Kozhikode', 'Palakkad'],
    topSectors: ['Construction', 'Retail', 'Hospitality', 'Healthcare', 'IT'],
    avgMonthlyRemittance_INR: 30000,
    currency: 'UAE Dirham',
    currencyCode: 'AED',
    indirectConnection: 'Largest concentration of Keralites abroad. UAE economy heavily oil-dependent. Any oil price shock, Emiratization policy, or regional instability directly affects the single largest source of remittances to Kerala.',
    source: 'Kerala Migration Survey 2023, NORKA',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Saudi Arabia',
    countryCode: 'SA',
    totalWorkers: 650000,
    topDistricts: ['Malappuram', 'Thrissur', 'Palakkad', 'Kozhikode', 'Kannur'],
    topSectors: ['Construction', 'Healthcare', 'Engineering', 'Retail', 'Transport'],
    avgMonthlyRemittance_INR: 25000,
    currency: 'Saudi Riyal',
    currencyCode: 'SAR',
    indirectConnection: 'Second largest Kerala diaspora hub. Saudization policies increasingly restrict job categories for foreigners. Vision 2030 restructuring creates both opportunities and displacement for Kerala workers.',
    source: 'Kerala Migration Survey 2023, NORKA',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Qatar',
    countryCode: 'QA',
    totalWorkers: 280000,
    topDistricts: ['Malappuram', 'Kozhikode', 'Thrissur', 'Kannur', 'Pathanamthitta'],
    topSectors: ['Construction', 'Hospitality', 'Healthcare', 'IT', 'Retail'],
    avgMonthlyRemittance_INR: 28000,
    currency: 'Qatari Riyal',
    currencyCode: 'QAR',
    indirectConnection: 'Post-FIFA World Cup construction slowdown affecting Kerala workers. Qatar blockade history shows vulnerability to regional politics.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Kuwait',
    countryCode: 'KW',
    totalWorkers: 220000,
    topDistricts: ['Malappuram', 'Thrissur', 'Palakkad', 'Kozhikode', 'Ernakulam'],
    topSectors: ['Construction', 'Domestic work', 'Healthcare', 'Retail', 'Engineering'],
    avgMonthlyRemittance_INR: 22000,
    currency: 'Kuwaiti Dinar',
    currencyCode: 'KWD',
    indirectConnection: 'Kuwait has periodically proposed expat caps. Any quota system would disproportionately affect Kerala blue-collar workers.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Bahrain',
    countryCode: 'BH',
    totalWorkers: 120000,
    topDistricts: ['Thrissur', 'Malappuram', 'Ernakulam', 'Kozhikode', 'Kannur'],
    topSectors: ['Construction', 'Retail', 'Banking', 'Hospitality', 'IT'],
    avgMonthlyRemittance_INR: 24000,
    currency: 'Bahraini Dinar',
    currencyCode: 'BHD',
    indirectConnection: 'Small but significant Kerala community. Bahrain is a regional banking hub — financial disruptions here affect remittance channels across the Gulf.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Oman',
    countryCode: 'OM',
    totalWorkers: 200000,
    topDistricts: ['Malappuram', 'Kozhikode', 'Thrissur', 'Kannur', 'Kasaragod'],
    topSectors: ['Construction', 'Retail', 'Healthcare', 'Education', 'Fishing'],
    avgMonthlyRemittance_INR: 20000,
    currency: 'Omani Rial',
    currencyCode: 'OMR',
    indirectConnection: 'Aggressive Omanization policies have already displaced many Kerala workers. Oman\'s economy is highly oil-dependent with less diversification than UAE.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },

  // ── Western Countries ───────────────────────────────────────────────────

  {
    country: 'United States',
    countryCode: 'US',
    totalWorkers: 120000,
    topDistricts: ['Ernakulam', 'Thiruvananthapuram', 'Kottayam', 'Thrissur', 'Pathanamthitta'],
    topSectors: ['IT', 'Healthcare (Nursing)', 'Academia', 'Engineering', 'Finance'],
    avgMonthlyRemittance_INR: 85000,
    currency: 'US Dollar',
    currencyCode: 'USD',
    indirectConnection: 'US economic policy shapes global markets. Tech layoffs in Silicon Valley directly hit Kerala IT professionals. H-1B visa policy changes affect thousands of Kerala families.',
    source: 'Kerala Migration Survey 2023, US Census estimates',
    lastUpdatedYear: 2023,
  },
  {
    country: 'United Kingdom',
    countryCode: 'GB',
    totalWorkers: 80000,
    topDistricts: ['Kottayam', 'Ernakulam', 'Thiruvananthapuram', 'Pathanamthitta', 'Thrissur'],
    topSectors: ['Healthcare (NHS)', 'IT', 'Hospitality', 'Education', 'Finance'],
    avgMonthlyRemittance_INR: 70000,
    currency: 'British Pound',
    currencyCode: 'GBP',
    indirectConnection: 'Large Kerala nurse community in NHS. Brexit-era immigration changes and UK health policy directly affect recruitment of Kerala healthcare workers.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Canada',
    countryCode: 'CA',
    totalWorkers: 60000,
    topDistricts: ['Ernakulam', 'Kottayam', 'Thiruvananthapuram', 'Thrissur', 'Kozhikode'],
    topSectors: ['IT', 'Healthcare', 'Education', 'Engineering', 'Retail'],
    avgMonthlyRemittance_INR: 75000,
    currency: 'Canadian Dollar',
    currencyCode: 'CAD',
    indirectConnection: 'Fastest-growing Kerala diaspora destination. Canadian immigration policy changes (Express Entry, LMIA) directly affect Kerala families planning migration.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Australia',
    countryCode: 'AU',
    totalWorkers: 45000,
    topDistricts: ['Ernakulam', 'Kottayam', 'Thiruvananthapuram', 'Thrissur', 'Idukki'],
    topSectors: ['IT', 'Healthcare', 'Education', 'Engineering', 'Hospitality'],
    avgMonthlyRemittance_INR: 80000,
    currency: 'Australian Dollar',
    currencyCode: 'AUD',
    indirectConnection: 'Growing Kerala community. Australian visa policy changes and economic conditions affect migration plans of educated Kerala youth.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Germany',
    countryCode: 'DE',
    totalWorkers: 25000,
    topDistricts: ['Ernakulam', 'Thiruvananthapuram', 'Kottayam', 'Thrissur', 'Palakkad'],
    topSectors: ['Healthcare (Nursing)', 'IT', 'Engineering', 'Research', 'Manufacturing'],
    avgMonthlyRemittance_INR: 65000,
    currency: 'Euro',
    currencyCode: 'EUR',
    indirectConnection: 'Germany actively recruits Kerala nurses through bilateral agreements. EU economic policy and Eurozone stability affect remittance value.',
    source: 'Kerala Migration Survey 2023, NORKA',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Italy',
    countryCode: 'IT',
    totalWorkers: 18000,
    topDistricts: ['Kottayam', 'Pathanamthitta', 'Ernakulam', 'Thrissur', 'Idukki'],
    topSectors: ['Healthcare', 'Hospitality', 'Agriculture', 'Retail', 'Domestic work'],
    avgMonthlyRemittance_INR: 50000,
    currency: 'Euro',
    currencyCode: 'EUR',
    indirectConnection: 'Kerala community in healthcare sector. Italian immigration policy and EU regulations affect work permits and family reunification.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },

  // ── Asian Countries ─────────────────────────────────────────────────────

  {
    country: 'Singapore',
    countryCode: 'SG',
    totalWorkers: 40000,
    topDistricts: ['Ernakulam', 'Thiruvananthapuram', 'Kottayam', 'Thrissur', 'Kozhikode'],
    topSectors: ['IT', 'Banking', 'Healthcare', 'Engineering', 'Shipping'],
    avgMonthlyRemittance_INR: 90000,
    currency: 'Singapore Dollar',
    currencyCode: 'SGD',
    indirectConnection: 'High-skill Kerala professionals in finance and tech. Singapore is also a major shipping hub — disruptions affect Kerala trade routes.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Malaysia',
    countryCode: 'MY',
    totalWorkers: 35000,
    topDistricts: ['Malappuram', 'Kozhikode', 'Thrissur', 'Ernakulam', 'Palakkad'],
    topSectors: ['IT', 'Healthcare', 'Retail', 'Manufacturing', 'Education'],
    avgMonthlyRemittance_INR: 35000,
    currency: 'Malaysian Ringgit',
    currencyCode: 'MYR',
    indirectConnection: 'Historical Kerala-Malaysia connection through trade. Malacca Strait shipping disruptions would affect Kerala imports.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Sri Lanka',
    countryCode: 'LK',
    totalWorkers: 5000,
    topDistricts: ['Thiruvananthapuram', 'Kollam', 'Ernakulam', 'Kottayam', 'Thrissur'],
    topSectors: ['Trade', 'Healthcare', 'Education', 'Fishing', 'IT'],
    avgMonthlyRemittance_INR: 15000,
    currency: 'Sri Lankan Rupee',
    currencyCode: 'LKR',
    indirectConnection: 'Closest foreign neighbor across Palk Strait. Sri Lankan economic crisis directly affects Kerala fishing communities and cross-border trade. Refugee movement impacts Kerala coastal districts.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
  {
    country: 'Maldives',
    countryCode: 'MV',
    totalWorkers: 8000,
    topDistricts: ['Thiruvananthapuram', 'Kollam', 'Ernakulam', 'Malappuram', 'Kozhikode'],
    topSectors: ['Healthcare', 'Education', 'Hospitality', 'Construction', 'IT'],
    avgMonthlyRemittance_INR: 20000,
    currency: 'Maldivian Rufiyaa',
    currencyCode: 'MVR',
    indirectConnection: 'Kerala is the nearest healthcare hub for Maldivians. Maldives political instability and climate change (sea level rise) affect Kerala medical tourism and trade. Undersea cable routes near Maldives affect Kerala internet connectivity.',
    source: 'Kerala Migration Survey 2023',
    lastUpdatedYear: 2023,
  },
];

// ── Lookup helpers ─────────────────────────────────────────────────────────

export function getDiasporaByCountryCode(code: string): DiasporaEntry | undefined {
  return KERALA_DIASPORA.find(d => d.countryCode === code.toUpperCase());
}

export function getDiasporaByCountryName(name: string): DiasporaEntry | undefined {
  return KERALA_DIASPORA.find(
    d => d.country.toLowerCase() === name.toLowerCase()
  );
}

export function getAllDiasporaCountryCodes(): string[] {
  return KERALA_DIASPORA.map(d => d.countryCode);
}

export function getTotalWorkersAbroad(): number {
  return KERALA_DIASPORA.reduce((sum, d) => sum + d.totalWorkers, 0);
}

// Countries that indirectly affect Kerala through oil, shipping, economy
export const INDIRECT_IMPACT_COUNTRIES: Record<string, string> = {
  IR: 'Iran — Strait of Hormuz oil route, affects Kerala fuel & Gulf economy',
  IQ: 'Iraq — Oil producer, conflict affects global oil prices and Gulf stability',
  RU: 'Russia — Major oil/gas producer, sanctions affect global energy markets',
  UA: 'Ukraine — Conflict affects global food and energy prices',
  CN: 'China — Major trading partner, supply chain disruptions affect Kerala imports',
  EG: 'Egypt — Suez Canal route, shipping disruptions affect Kerala trade',
  YE: 'Yemen — Houthi attacks on Red Sea shipping affect Kerala import costs',
  PA: 'Panama — Panama Canal disruptions affect global shipping routes',
  ID: 'Indonesia — Palm oil prices affect Kerala cooking oil costs',
  BR: 'Brazil — Agricultural commodity prices affect Kerala food imports',
  NG: 'Nigeria — Oil producer, affects global crude prices',
  VE: 'Venezuela — Oil production changes affect global prices',
};

// ── Kerala Domestic Groups (non-diaspora) ─────────────────────────────────────

export interface KeralaDomesticGroup {
  groupName: string;
  groupNameMl: string;
  icon: string;
  estimatedCount: string;
  location: string;
  topRisks: string[];
  triggerKeywords: string[];
}

export const KERALA_DOMESTIC_GROUPS: KeralaDomesticGroup[] = [
  {
    groupName: 'Kerala Fishermen',
    groupNameMl: 'കേരള മത്സ്യത്തൊഴിലാളികൾ',
    icon: '🎣',
    estimatedCount: '3 lakh families',
    location: 'Thiruvananthapuram, Kollam, Alappuzha, Ernakulam, Kozhikode, Kannur, Kasaragod',
    topRisks: ['Cyclones', 'Arabian Sea tensions', 'Diesel price hikes', 'Sea temperature rise', 'Oil spills', 'Fishing bans'],
    triggerKeywords: ['cyclone', 'arabian sea', 'fishing', 'maritime', 'diesel', 'sea temperature', 'oil spill', 'trawling ban', 'coast guard', 'navy', 'lakshadweep'],
  },
  {
    groupName: 'Kerala Farmers (Rubber, Coconut, Spices)',
    groupNameMl: 'കേരള കർഷകർ (റബ്ബർ, തേങ്ങ, സുഗന്ധവ്യഞ്ജനം)',
    icon: '🌴',
    estimatedCount: '28 lakh households',
    location: 'Wayanad, Idukki, Kottayam, Palakkad, Thrissur',
    topRisks: ['Global commodity price drops', 'Climate change', 'Fertilizer cost hikes', 'Erratic monsoon', 'Import competition'],
    triggerKeywords: ['rubber price', 'coconut', 'spice', 'pepper', 'cardamom', 'coffee', 'fertilizer', 'monsoon', 'crop', 'agriculture', 'farming', 'plantation', 'palm oil', 'cooking oil'],
  },
  {
    groupName: 'Kerala IT Workers (Technopark/Infopark)',
    groupNameMl: 'കേരള ഐടി തൊഴിലാളികൾ',
    icon: '💻',
    estimatedCount: '1.5 lakh',
    location: 'Thiruvananthapuram (Technopark), Ernakulam (Infopark), Kozhikode (Cyberpark)',
    topRisks: ['Global tech layoffs', 'AI disruption', 'Client market slowdowns', 'Campus hiring freeze', 'Outsourcing shifts'],
    triggerKeywords: ['tech layoff', 'it sector', 'software', 'outsourcing', 'ai replace', 'hiring freeze', 'campus placement', 'infosys', 'tcs', 'wipro', 'tech recession', 'silicon valley'],
  },
  {
    groupName: 'Kerala Small Business Owners',
    groupNameMl: 'കേരള ചെറുകിട ബിസിനസ് ഉടമകൾ',
    icon: '🏪',
    estimatedCount: '12 lakh+',
    location: 'All districts',
    topRisks: ['Remittance slowdown reducing customer spending', 'GST changes', 'Raw material price hikes', 'Credit squeeze'],
    triggerKeywords: ['small business', 'bakery', 'hotel', 'restaurant', 'gold shop', 'textile', 'hardware', 'retail', 'gst', 'shopkeeper'],
  },
  {
    groupName: 'Kerala Construction Workers',
    groupNameMl: 'കേരള നിർമ്മാണ തൊഴിലാളികൾ',
    icon: '🏗️',
    estimatedCount: '8 lakh',
    location: 'Malappuram, Thrissur, Kozhikode, Ernakulam',
    topRisks: ['NRK money flow stoppage', 'Steel/cement price hikes', 'Sand mining restrictions', 'Gulf remittance drops'],
    triggerKeywords: ['construction', 'real estate', 'steel price', 'cement', 'sand', 'housing', 'building'],
  },
  {
    groupName: 'Remittance-Dependent Families',
    groupNameMl: 'റെമിറ്റൻസ് ആശ്രിത കുടുംബങ്ങൾ',
    icon: '👨‍👩‍👧‍👦',
    estimatedCount: '38 lakh families',
    location: 'Malappuram, Thrissur, Kannur, Kozhikode, Palakkad',
    topRisks: ['Remittance delays', 'Exchange rate drops', 'Gulf job losses', 'EMI defaults'],
    triggerKeywords: ['remittance', 'money transfer', 'family', 'emi', 'loan', 'debt'],
  },
  {
    groupName: 'Kerala Elderly (Parents Left Behind)',
    groupNameMl: 'കേരളത്തിലെ വയോജനങ്ങൾ',
    icon: '👴',
    estimatedCount: '15 lakh+',
    location: 'All districts, especially Gulf migration districts',
    topRisks: ['Remittance stops for medicine/food', 'No caregiver when child is abroad', 'Medical emergency costs'],
    triggerKeywords: ['elderly', 'pension', 'medicine', 'healthcare', 'old age', 'caregiver'],
  },
  {
    groupName: 'Kerala Women Managing Families Alone',
    groupNameMl: 'ഒറ്റയ്ക്ക് കുടുംബം നോക്കുന്ന സ്ത്രീകൾ',
    icon: '👩',
    estimatedCount: '20 lakh+',
    location: 'Malappuram, Thrissur, Kannur, Kozhikode',
    topRisks: ['Remittance stops', 'Single-parent burden', 'Financial decision pressure', 'Mental health'],
    triggerKeywords: ['women', 'wife', 'spouse', 'family', 'remittance'],
  },
  {
    groupName: 'Kerala Seafood Export Industry',
    groupNameMl: 'കേരള മത്സ്യ കയറ്റുമതി വ്യവസായം',
    icon: '🦐',
    estimatedCount: '₹8,000 crore annual',
    location: 'Ernakulam, Alappuzha, Kollam, Kozhikode',
    topRisks: ['Shipping route disruptions', 'EU food safety regulations', 'Red Sea attacks', 'Container shortages'],
    triggerKeywords: ['seafood', 'shrimp', 'fish export', 'container', 'shipping', 'red sea', 'suez'],
  },
];

// ── Kerala Students Abroad ────────────────────────────────────────────────────

export interface KeralaStudentGroup {
  country: string;
  countryCode: string;
  estimatedCount: string;
  avgLoanAmount_INR: number;
  topCourses: string[];
  icon: string;
}

export const KERALA_STUDENTS_ABROAD: KeralaStudentGroup[] = [
  { country: 'United States', countryCode: 'US', estimatedCount: '25,000+', avgLoanAmount_INR: 3000000, topCourses: ['MS CS', 'MBA', 'Engineering', 'Medicine'], icon: '🇺🇸' },
  { country: 'United Kingdom', countryCode: 'GB', estimatedCount: '15,000+', avgLoanAmount_INR: 2500000, topCourses: ['MSc', 'MBA', 'Nursing', 'Engineering'], icon: '🇬🇧' },
  { country: 'Germany', countryCode: 'DE', estimatedCount: '10,000+', avgLoanAmount_INR: 1500000, topCourses: ['Engineering', 'Research', 'Nursing', 'Automotive'], icon: '🇩🇪' },
  { country: 'Canada', countryCode: 'CA', estimatedCount: '20,000+', avgLoanAmount_INR: 2500000, topCourses: ['MS', 'MBA', 'IT', 'Healthcare'], icon: '🇨🇦' },
  { country: 'Australia', countryCode: 'AU', estimatedCount: '12,000+', avgLoanAmount_INR: 2000000, topCourses: ['Engineering', 'IT', 'Healthcare', 'Business'], icon: '🇦🇺' },
];

export function getStudentGroupByCountryCode(code: string): KeralaStudentGroup | undefined {
  return KERALA_STUDENTS_ABROAD.find(s => s.countryCode === code.toUpperCase());
}

// ── Kerala Supply Chain Dependencies ──────────────────────────────────────────

export const KERALA_SUPPLY_CHAINS = {
  criticalRoutes: [
    { name: 'Strait of Hormuz', keywords: ['hormuz', 'iran', 'persian gulf'], impact: 'Kerala oil, coal, fertilizer imports. 20% of world oil. Gulf economy stability.' },
    { name: 'Red Sea / Suez Canal', keywords: ['red sea', 'suez', 'houthi', 'bab el mandeb'], impact: 'Kerala seafood exports to EU. Medicine imports. Electronics. 30% global shipping.' },
    { name: 'Arabian Sea', keywords: ['arabian sea', 'lakshadweep'], impact: 'Kerala fishing economy. Undersea cables for internet. Shipping lanes to Kochi port.' },
    { name: 'Malacca Strait', keywords: ['malacca', 'singapore', 'south china sea'], impact: 'Electronics, palm oil imports. Kerala IT hardware.' },
  ],
  criticalImports: [
    { commodity: 'Crude Oil', keywords: ['crude oil', 'brent', 'wti', 'opec'], keralaImpact: 'Petrol/diesel prices. Fishing boat fuel. Transport costs. Fertilizer production.' },
    { commodity: 'Cooking Oil (Palm/Sunflower)', keywords: ['palm oil', 'sunflower oil', 'cooking oil', 'edible oil'], keralaImpact: 'Hotel/restaurant costs. Household budgets. Kerala imports 90% cooking oil.' },
    { commodity: 'Fertilizer', keywords: ['fertilizer', 'urea', 'potash', 'phosphate'], keralaImpact: 'Farming input costs. Rubber, coconut, spice production costs.' },
    { commodity: 'Gold', keywords: ['gold price', 'bullion', 'precious metal'], keralaImpact: 'Kerala is world\'s highest per-capita gold consumer. Jewellery industry. Family assets.' },
    { commodity: 'Steel & Cement', keywords: ['steel price', 'cement', 'iron ore'], keralaImpact: 'Construction costs. NRK house-building becomes expensive. Construction worker wages.' },
    { commodity: 'Medicines / Pharma Raw Materials', keywords: ['medicine', 'pharma', 'api', 'drug'], keralaImpact: 'Healthcare costs. Kerala has highest out-of-pocket health spending in South India.' },
    { commodity: 'Wheat & Rice', keywords: ['wheat', 'rice', 'grain', 'bread'], keralaImpact: 'food prices. Bakeries. Kerala imports most of its staple grains.' },
    { commodity: 'Electronics', keywords: ['electronics', 'semiconductor', 'chip', 'laptop', 'phone'], keralaImpact: 'Consumer goods prices. IT industry hardware.' },
  ],
  criticalExports: [
    { commodity: 'Seafood', keywords: ['seafood', 'shrimp', 'prawn', 'fish export'], keralaImpact: '₹8,000 crore annual. EU/US/Japan markets. 3 lakh fishing families.' },
    { commodity: 'Spices', keywords: ['spice export', 'pepper', 'cardamom', 'cinnamon'], keralaImpact: 'Global spice trade. Idukki, Wayanad farmer livelihoods.' },
    { commodity: 'Rubber', keywords: ['rubber', 'natural rubber'], keralaImpact: 'Global rubber price. Kottayam belt farmers. ₹4,000 crore industry.' },
    { commodity: 'Coir & Cashew', keywords: ['coir', 'cashew', 'cashew export'], keralaImpact: 'Alappuzha coir workers. Kollam cashew processing units.' },
    { commodity: 'IT Services', keywords: ['it service', 'software export', 'bpo'], keralaImpact: 'Technopark, Infopark exports. 1.5 lakh IT workers.' },
  ],
};

