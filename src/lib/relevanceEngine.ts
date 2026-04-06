// ============================================
// Nadu Nammude v2 — Kerala Relevance Engine
// Multi-dimensional: checks people, money, supply
// chain, price, jobs, policy, safety, indirect
// ============================================

import { GlobalEvent, ImpactType, Severity, KeralaDistrict, KERALA_DISTRICTS, AffectedGroup, AnalysisDimension, AnalysisDimensionType, HiddenConnection, WhatToDo } from './types';
import { getDiasporaByCountryCode, INDIRECT_IMPACT_COUNTRIES, KERALA_DOMESTIC_GROUPS, KERALA_STUDENTS_ABROAD, KERALA_SUPPLY_CHAINS, getStudentGroupByCountryCode } from './keralaDiaspora';

export interface RelevanceResult {
  isRelevant: boolean;
  impactType: ImpactType;
  severity: Severity;
  affectedDistricts: string[];
  reason: string;
  reasonMl: string;
  workerCount?: number;
  topSectors?: string[];
  // Deep analysis fields
  affectedGroups: AffectedGroup[];
  dimensions: AnalysisDimension[];
  hiddenConnections: HiddenConnection[];
}

// ── Keyword sets ──────────────────────────────────────────────────────────────

const OIL_KEYWORDS = ['oil', 'crude', 'opec', 'petroleum', 'brent', 'wti', 'fuel', 'gas price', 'energy crisis', 'refinery'];
const SHIPPING_KEYWORDS = ['suez', 'hormuz', 'malacca', 'red sea', 'shipping', 'cargo', 'port', 'maritime', 'houthi', 'vessel', 'container'];
const CURRENCY_KEYWORDS = ['dollar', 'usd', 'exchange rate', 'forex', 'currency', 'depreciat', 'appreciat', 'rupee', 'dirham'];
const ECONOMY_KEYWORDS = ['recession', 'gdp', 'inflation', 'unemployment', 'layoff', 'job cut', 'economic crisis', 'market crash', 'stock', 'banking crisis'];
const FOOD_KEYWORDS = ['food price', 'wheat', 'rice', 'vegetable', 'onion', 'tomato', 'palm oil', 'cooking oil', 'commodity', 'famine', 'crop failure', 'sunflower'];
const CLIMATE_KERALA_KEYWORDS = ['kerala', 'arabian sea', 'lakshadweep sea', 'western ghats', 'malabar', 'kochi', 'trivandrum', 'thiruvananthapuram'];
const VISA_KEYWORDS = ['visa', 'immigration', 'deportation', 'work permit', 'residency', 'nationality', 'expat', 'saudization', 'emiratization', 'nitaqat', 'kafala'];
const SAFETY_KEYWORDS = ['evacuation', 'war', 'bomb', 'attack', 'hostage', 'missile', 'shelter', 'emergency', 'refugee', 'stranded'];
const GOLD_KEYWORDS = ['gold', 'bullion', 'precious metal', 'jewel'];
const CONSTRUCTION_KEYWORDS = ['steel', 'cement', 'construction', 'real estate', 'housing', 'building'];
const TECH_KEYWORDS = ['tech layoff', 'it sector', 'software', 'outsourcing', 'ai replace', 'hiring freeze', 'silicon valley', 'startup'];
const MEDICINE_KEYWORDS = ['medicine', 'pharma', 'drug price', 'healthcare cost', 'hospital'];
const STUDENT_KEYWORDS = ['student visa', 'university', 'tuition', 'education', 'scholarship', 'student', 'campus'];

// ── NORKA helpline action ─────────────────────────────────────────────────────

const NORKA_ACTION: WhatToDo = { action: 'Call NORKA-ROOTS helpline', actionMl: 'NORKA-ROOTS ഹെൽപ്‌ലൈൻ വിളിക്കുക', contact: '1800-425-3939', icon: '📞' };

// ── Main Function ─────────────────────────────────────────────────────────────

export function checkKeralaRelevance(event: GlobalEvent): RelevanceResult {
  const title = event.title.toLowerCase();
  const description = (event.description || '').toLowerCase();
  const fullText = `${title} ${description}`;
  const countryCode = event.countryCode?.toUpperCase();

  const affectedGroups: AffectedGroup[] = [];
  const dimensions: AnalysisDimension[] = [];
  const hiddenConnections: HiddenConnection[] = [];
  let highestSeverity: Severity = 1;
  let primaryImpactType: ImpactType = 'economic_indirect';
  let primaryReason = '';
  let primaryReasonMl = '';
  const allDistricts = new Set<string>();

  const diaspora = getDiasporaByCountryCode(countryCode);
  const students = getStudentGroupByCountryCode(countryCode);

  // ── DIMENSION 1: PEOPLE ─────────────────────────────────────────────────

  const peopleDim: AnalysisDimension = {
    dimension: 'people', label: 'People', labelMl: 'ആളുകൾ', icon: '👥',
    isRelevant: false, summary: '', summaryMl: '', connections: [],
  };

  // Workers abroad
  if (diaspora) {
    peopleDim.isRelevant = true;
    peopleDim.connections.push(`${diaspora.totalWorkers.toLocaleString()} Kerala workers in ${diaspora.country}`);
    peopleDim.summary = `${diaspora.totalWorkers.toLocaleString()} Kerala workers live in ${diaspora.country}, primarily in ${diaspora.topSectors.slice(0, 3).join(', ')}.`;
    peopleDim.summaryMl = `${diaspora.totalWorkers.toLocaleString()} കേരളീയ തൊഴിലാളികൾ ${diaspora.country}-ൽ ജീവിക്കുന്നു.`;

    const workerSev = Math.min(event.severity + 1, 5) as Severity;
    highestSeverity = Math.max(highestSeverity, workerSev) as Severity;
    primaryImpactType = 'direct';
    primaryReason = `${diaspora.totalWorkers.toLocaleString()} Kerala workers live in ${diaspora.country}.`;
    primaryReasonMl = `${diaspora.totalWorkers.toLocaleString()} കേരളീയ തൊഴിലാളികൾ ${diaspora.country}-ൽ.`;
    diaspora.topDistricts.forEach(d => allDistricts.add(d));

    affectedGroups.push({
      groupName: `Kerala Workers in ${diaspora.country}`,
      groupNameMl: `${diaspora.country}-ലെ കേരള തൊഴിലാളികൾ`,
      icon: '👷', estimatedCount: diaspora.totalWorkers.toLocaleString(),
      location: diaspora.country,
      impactDescription: `${diaspora.totalWorkers.toLocaleString()} workers in ${diaspora.topSectors.slice(0, 3).join(', ')} sectors are directly exposed. ${diaspora.indirectConnection}`,
      impactDescriptionMl: `${diaspora.topSectors.slice(0, 3).join(', ')} മേഖലകളിലെ ${diaspora.totalWorkers.toLocaleString()} തൊഴിലാളികൾ നേരിട്ട് ബാധിക്കപ്പെടുന്നു.`,
      severityForGroup: workerSev,
      specificActions: [NORKA_ACTION],
    });

    // Also add remittance families
    const familyCount = Math.round(diaspora.totalWorkers * 1.3);
    affectedGroups.push({
      groupName: 'Remittance-Dependent Families',
      groupNameMl: 'റെമിറ്റൻസ് ആശ്രിത കുടുംബങ്ങൾ',
      icon: '👨‍👩‍👧‍👦', estimatedCount: `${familyCount.toLocaleString()} families`,
      location: diaspora.topDistricts.slice(0, 3).join(', '),
      impactDescription: `Families receiving avg ₹${diaspora.avgMonthlyRemittance_INR.toLocaleString()}/month from ${diaspora.country} may face delays or reduction in income.`,
      impactDescriptionMl: `${diaspora.country}-ൽ നിന്ന് ശരാശരി ₹${diaspora.avgMonthlyRemittance_INR.toLocaleString()}/മാസം ലഭിക്കുന്ന കുടുംബങ്ങൾ വരുമാന തടസ്സം നേരിടാം.`,
      severityForGroup: Math.min(workerSev, 4) as Severity,
      specificActions: [{ action: 'Monitor remittance channels and exchange rates', actionMl: 'റെമിറ്റൻസ് ചാനലുകൾ നിരീക്ഷിക്കുക', icon: '💱' }],
    });
  }

  // Students abroad
  if (students && (matchesKeywords(fullText, STUDENT_KEYWORDS) || matchesKeywords(fullText, VISA_KEYWORDS) || diaspora)) {
    peopleDim.isRelevant = true;
    peopleDim.connections.push(`${students.estimatedCount} Kerala students in ${students.country}`);

    affectedGroups.push({
      groupName: `Kerala Students in ${students.country}`,
      groupNameMl: `${students.country}-ലെ കേരള വിദ്യാർത്ഥികൾ`,
      icon: '🎓', estimatedCount: students.estimatedCount,
      location: students.country,
      impactDescription: `Students on education loans (avg ₹${(students.avgLoanAmount_INR / 100000).toFixed(0)} lakh) face visa/fee/work uncertainty. Families who took loans back home share the risk.`,
      impactDescriptionMl: `വിദ്യാഭ്യാസ ലോൺ (ശരാശരി ₹${(students.avgLoanAmount_INR / 100000).toFixed(0)} ലക്ഷം) ഉള്ള വിദ്യാർത്ഥികൾ വിസ/ഫീസ് അനിശ്ചിതത്വം നേരിടുന്നു.`,
      severityForGroup: Math.min(event.severity, 3) as Severity,
      specificActions: [{ action: 'Check university and embassy for visa updates', actionMl: 'യൂണിവേഴ്‌സിറ്റി, എംബസി വിസ അപ്‌ഡേറ്റുകൾ പരിശോധിക്കുക', icon: '🎓' }],
    });
  }

  // India direct
  if (countryCode === 'IN') {
    peopleDim.isRelevant = true;
    peopleDim.connections.push('Direct event in India');
    primaryImpactType = 'direct';
    highestSeverity = Math.max(highestSeverity, event.severity) as Severity;
    primaryReason = 'Event in India directly affects Kerala.';
    primaryReasonMl = 'ഇന്ത്യയിലെ സംഭവം കേരളത്തെ നേരിട്ട് ബാധിക്കുന്നു.';
    const keralaDistricts = detectKeralaDistricts(fullText);
    keralaDistricts.forEach(d => allDistricts.add(d));
    if (keralaDistricts.length === 0) allDistricts.add('All districts');
  }

  dimensions.push(peopleDim);

  // ── DIMENSION 2: MONEY / REMITTANCE / CURRENCY ──────────────────────────

  const moneyDim: AnalysisDimension = {
    dimension: 'money', label: 'Money & Remittance', labelMl: 'പണവും റെമിറ്റൻസും', icon: '💰',
    isRelevant: false, summary: '', summaryMl: '', connections: [],
  };

  if (matchesKeywords(fullText, CURRENCY_KEYWORDS)) {
    moneyDim.isRelevant = true;
    moneyDim.connections.push('Exchange rate impact on remittances');
    moneyDim.summary = 'Currency changes affect the value of remittances received by 38 lakh Kerala families.';
    moneyDim.summaryMl = 'കറൻസി മാറ്റങ്ങൾ 38 ലക്ഷം കേരള കുടുംബങ്ങളുടെ റെമിറ്റൻസ് മൂല്യത്തെ ബാധിക്കുന്നു.';
    primaryImpactType = primaryImpactType === 'direct' ? primaryImpactType : 'currency_indirect';
    highestSeverity = Math.max(highestSeverity, Math.min(event.severity, 3)) as Severity;
    ['Malappuram', 'Thrissur', 'Kannur', 'Kozhikode', 'Palakkad'].forEach(d => allDistricts.add(d));

    if (primaryReason === '') {
      primaryReason = 'Currency changes affect remittances to 38 lakh Kerala families.';
      primaryReasonMl = 'കറൻസി മാറ്റങ്ങൾ 38 ലക്ഷം കേരള കുടുംബങ്ങളെ ബാധിക്കുന്നു.';
    }
  }

  if (diaspora || matchesKeywords(fullText, ['remittance', 'money transfer', 'hawala', 'bank transfer'])) {
    moneyDim.isRelevant = true;
    moneyDim.connections.push('Remittance flow to Kerala families');
  }

  dimensions.push(moneyDim);

  // ── DIMENSION 3: SUPPLY CHAIN ───────────────────────────────────────────

  const supplyDim: AnalysisDimension = {
    dimension: 'supply_chain', label: 'Supply Chain', labelMl: 'വിതരണ ശൃംഖല', icon: '🚢',
    isRelevant: false, summary: '', summaryMl: '', connections: [],
  };

  // Check critical routes
  for (const route of KERALA_SUPPLY_CHAINS.criticalRoutes) {
    if (matchesKeywords(fullText, route.keywords)) {
      supplyDim.isRelevant = true;
      supplyDim.connections.push(`${route.name}: ${route.impact}`);
      supplyDim.summary = `${route.name} disruption affects Kerala: ${route.impact}`;
      supplyDim.summaryMl = `${route.name} തടസ്സം കേരളത്തെ ബാധിക്കുന്നു.`;
      primaryImpactType = primaryImpactType === 'direct' ? primaryImpactType : 'trade_indirect';
      highestSeverity = Math.max(highestSeverity, Math.min(event.severity, 4)) as Severity;
      ['Ernakulam', 'Thiruvananthapuram', 'Kozhikode'].forEach(d => allDistricts.add(d));

      // Hidden connection: shipping → import costs → Kerala prices
      hiddenConnections.push({
        chain: [`${route.name} disruption`, 'Shipping costs rise 30-50%', 'Import prices at Kochi Port increase', 'Consumer goods costlier in Kerala', 'Household budgets squeezed'],
        explanation: `Disruption at ${route.name} forces ships to reroute, increasing delivery time and costs for goods Kerala imports.`,
        explanationMl: `${route.name} തടസ്സം കപ്പലുകളെ വഴിമാറ്റി, കേരളം ഇറക്കുമതി ചെയ്യുന്ന സാധനങ്ങളുടെ ചെലവ് ഉയർത്തുന്നു.`,
      });
    }
  }

  // Check critical imports
  for (const imp of KERALA_SUPPLY_CHAINS.criticalImports) {
    if (matchesKeywords(fullText, imp.keywords)) {
      supplyDim.isRelevant = true;
      supplyDim.connections.push(`${imp.commodity}: ${imp.keralaImpact}`);
    }
  }

  // Check critical exports
  for (const exp of KERALA_SUPPLY_CHAINS.criticalExports) {
    if (matchesKeywords(fullText, exp.keywords)) {
      supplyDim.isRelevant = true;
      supplyDim.connections.push(`Export impact: ${exp.commodity} — ${exp.keralaImpact}`);
    }
  }

  dimensions.push(supplyDim);

  // ── DIMENSION 4: PRICE IMPACT ───────────────────────────────────────────

  const priceDim: AnalysisDimension = {
    dimension: 'price', label: 'Price Impact', labelMl: 'വില ആഘാതം', icon: '📈',
    isRelevant: false, summary: '', summaryMl: '', connections: [],
  };

  if (matchesKeywords(fullText, OIL_KEYWORDS)) {
    priceDim.isRelevant = true;
    priceDim.connections.push('Oil/fuel prices affect Kerala transport, fishing, goods');
    priceDim.summary = 'Oil price changes affect Kerala fuel costs AND Gulf economy where 24 lakh Keralites work.';
    priceDim.summaryMl = 'എണ്ണ വില മാറ്റങ്ങൾ കേരളത്തിലെ ഇന്ധന ചെലവിനെയും ഗൾഫ് സമ്പദ്‌വ്യവസ്ഥയെയും ബാധിക്കുന്നു.';
    primaryImpactType = primaryImpactType === 'direct' ? primaryImpactType : 'economic_indirect';
    highestSeverity = Math.max(highestSeverity, Math.min(event.severity, 4)) as Severity;
    allDistricts.add('All districts');

    if (primaryReason === '') {
      primaryReason = 'Oil price changes affect Kerala fuel costs AND Gulf economy.';
      primaryReasonMl = 'എണ്ണ വില മാറ്റങ്ങൾ കേരളത്തെ ബാധിക്കുന്നു.';
    }

    // Add fishermen group
    affectedGroups.push({
      groupName: 'Kerala Fishermen',
      groupNameMl: 'കേരള മത്സ്യത്തൊഴിലാളികൾ',
      icon: '🎣', estimatedCount: '3 lakh families',
      location: 'Coastal Kerala',
      impactDescription: 'Diesel price changes directly affect fishing trip costs. Higher fuel = less profit per trip.',
      impactDescriptionMl: 'ഡീസൽ വില മാറ്റങ്ങൾ മത്സ്യബന്ധന യാത്രാ ചെലവുകളെ നേരിട്ട് ബാധിക്കുന്നു.',
      severityForGroup: Math.min(event.severity, 3) as Severity,
      specificActions: [{ action: 'Monitor diesel price updates', actionMl: 'ഡീസൽ വില അപ്‌ഡേറ്റുകൾ നിരീക്ഷിക്കുക', icon: '⛽' }],
    });

    // Hidden connection for oil
    hiddenConnections.push({
      chain: ['Oil price shift', 'Gulf economy budgets adjust', 'Construction projects delayed/accelerated', 'Kerala worker contracts affected', 'Remittance flow changes', 'Kerala family spending shifts', 'Local businesses affected'],
      explanation: 'Oil price is the invisible string connecting Gulf economies to Kerala kitchen tables. When oil moves, the entire chain vibrates.',
      explanationMl: 'എണ്ണ വില ഗൾഫ് സമ്പദ്‌വ്യവസ്ഥയെ കേരള അടുക്കളയുമായി ബന്ധിപ്പിക്കുന്ന അദൃശ്യ ചരടാണ്.',
    });
  }

  if (matchesKeywords(fullText, FOOD_KEYWORDS)) {
    priceDim.isRelevant = true;
    priceDim.connections.push('Food prices — Kerala imports 80% vegetables');
    allDistricts.add('All districts');

    affectedGroups.push({
      groupName: 'Kerala Small Business Owners (Hotels/Bakeries)',
      groupNameMl: 'കേരള ചെറുകിട ബിസിനസ് ഉടമകൾ',
      icon: '🏪', estimatedCount: '12 lakh+',
      location: 'All districts',
      impactDescription: 'Food commodity price changes directly affect restaurant costs and bakery margins. Small operators feel it first.',
      impactDescriptionMl: 'ഭക്ഷ്യ ചരക്ക് വില മാറ്റങ്ങൾ ഹോട്ടൽ, ബേക്കറി ലാഭത്തെ നേരിട്ട് ബാധിക്കുന്നു.',
      severityForGroup: Math.min(event.severity, 3) as Severity,
      specificActions: [{ action: 'Check Supplyco/HORTICORP for subsidized essentials', actionMl: 'സബ്‌സിഡി സാധനങ്ങൾക്ക് സപ്ലൈകോ പരിശോധിക്കുക', icon: '🏪' }],
    });

    if (primaryReason === '') {
      primaryReason = 'Kerala imports 80% of its vegetables. Food price changes hit kitchen budgets.';
      primaryReasonMl = 'കേരളം 80% പച്ചക്കറികളും ഇറക്കുമതി ചെയ്യുന്നു.';
    }
  }

  if (matchesKeywords(fullText, GOLD_KEYWORDS)) {
    priceDim.isRelevant = true;
    priceDim.connections.push('Gold price — Kerala is world\'s highest per-capita gold consumer');
  }

  if (matchesKeywords(fullText, CONSTRUCTION_KEYWORDS)) {
    priceDim.isRelevant = true;
    priceDim.connections.push('Construction material costs — NRK house building');

    affectedGroups.push({
      groupName: 'Kerala Construction Workers',
      groupNameMl: 'കേരള നിർമ്മാണ തൊഴിലാളികൾ',
      icon: '🏗️', estimatedCount: '8 lakh',
      location: 'Malappuram, Thrissur, Kozhikode, Ernakulam',
      impactDescription: 'Construction costs affect NRK house-building demand. When Gulf money stops, their wages stop.',
      impactDescriptionMl: 'നിർമ്മാണ ചെലവ് NRK വീട് നിർമ്മാണ ഡിമാൻഡിനെ ബാധിക്കുന്നു.',
      severityForGroup: Math.min(event.severity, 3) as Severity,
      specificActions: [],
    });
  }

  if (matchesKeywords(fullText, MEDICINE_KEYWORDS)) {
    priceDim.isRelevant = true;
    priceDim.connections.push('Medicine/healthcare costs — Kerala has highest out-of-pocket health spending');
  }

  dimensions.push(priceDim);

  // ── DIMENSION 5: JOBS & SECTORS ─────────────────────────────────────────

  const jobsDim: AnalysisDimension = {
    dimension: 'jobs', label: 'Jobs & Sectors', labelMl: 'ജോലികളും മേഖലകളും', icon: '💼',
    isRelevant: false, summary: '', summaryMl: '', connections: [],
  };

  if (matchesKeywords(fullText, ECONOMY_KEYWORDS)) {
    jobsDim.isRelevant = true;
    jobsDim.connections.push('Economic downturn affects Kerala worker employment');
    const indirectInfo = INDIRECT_IMPACT_COUNTRIES[countryCode];
    if (indirectInfo) {
      jobsDim.connections.push(indirectInfo);
    }
    primaryImpactType = primaryImpactType === 'direct' ? primaryImpactType : 'economic_indirect';
    highestSeverity = Math.max(highestSeverity, Math.min(event.severity, 3)) as Severity;
    allDistricts.add('All districts');

    if (primaryReason === '') {
      primaryReason = indirectInfo || 'Global economic changes affect Kerala\'s remittance-dependent economy.';
      primaryReasonMl = 'ആഗോള സാമ്പത്തിക മാറ്റങ്ങൾ കേരളത്തിന്റെ റെമിറ്റൻസ് ആശ്രിത സമ്പദ്‌വ്യവസ്ഥയെ ബാധിക്കുന്നു.';
    }
  }

  if (matchesKeywords(fullText, TECH_KEYWORDS)) {
    jobsDim.isRelevant = true;
    jobsDim.connections.push('Tech sector changes affect 1.5 lakh Kerala IT workers');

    affectedGroups.push({
      groupName: 'Kerala IT Workers',
      groupNameMl: 'കേരള ഐടി തൊഴിലാളികൾ',
      icon: '💻', estimatedCount: '1.5 lakh',
      location: 'Technopark, Infopark, Cyberpark',
      impactDescription: 'Tech industry slowdowns and AI disruption reduce hiring and project volumes in Kerala IT parks.',
      impactDescriptionMl: 'ടെക് മേഖലയിലെ മാന്ദ്യം കേരള ഐടി പാർക്കുകളിലെ നിയമനവും പ്രോജക്ട് അളവും കുറയ്ക്കുന്നു.',
      severityForGroup: Math.min(event.severity, 3) as Severity,
      specificActions: [{ action: 'Update skills, explore freelance and remote opportunities', actionMl: 'കഴിവുകൾ അപ്‌ഡേറ്റ് ചെയ്യുക, ഫ്രീലാൻസ് അവസരങ്ങൾ തേടുക', icon: '💻' }],
    });
  }

  dimensions.push(jobsDim);

  // ── DIMENSION 6: POLICY & LAW ───────────────────────────────────────────

  const policyDim: AnalysisDimension = {
    dimension: 'policy', label: 'Policy & Law', labelMl: 'നയവും നിയമവും', icon: '⚖️',
    isRelevant: false, summary: '', summaryMl: '', connections: [],
  };

  if (matchesKeywords(fullText, VISA_KEYWORDS)) {
    policyDim.isRelevant = true;
    policyDim.connections.push('Visa/immigration policy changes affect Kerala workers and students');
    policyDim.summary = 'Policy changes may affect work permits, residency status, and deportation risk for Kerala workers.';
    policyDim.summaryMl = 'നയ മാറ്റങ്ങൾ കേരള തൊഴിലാളികളുടെ വർക്ക് പെർമിറ്റുകളെ ബാധിച്ചേക്കാം.';
  }

  dimensions.push(policyDim);

  // ── DIMENSION 7: SAFETY & EVACUATION ────────────────────────────────────

  const safetyDim: AnalysisDimension = {
    dimension: 'safety', label: 'Safety', labelMl: 'സുരക്ഷ', icon: '🚨',
    isRelevant: false, summary: '', summaryMl: '', connections: [],
  };

  if (matchesKeywords(fullText, SAFETY_KEYWORDS) && diaspora) {
    safetyDim.isRelevant = true;
    safetyDim.connections.push(`Physical safety risk for ${diaspora.totalWorkers.toLocaleString()} Kerala workers`);
    safetyDim.summary = `Physical danger to Kerala workers in ${diaspora.country}. Embassy assistance may be needed.`;
    safetyDim.summaryMl = `${diaspora.country}-ലെ കേരള തൊഴിലാളികൾക്ക് ശാരീരിക അപകട സാധ്യത.`;
    highestSeverity = Math.max(highestSeverity, Math.min(event.severity + 1, 5)) as Severity;
  }

  dimensions.push(safetyDim);

  // ── DIMENSION 8: INDIRECT & HIDDEN CONNECTIONS ──────────────────────────

  const indirectDim: AnalysisDimension = {
    dimension: 'indirect', label: 'Hidden Connections', labelMl: 'മറഞ്ഞിരിക്കുന്ന ബന്ധങ്ങൾ', icon: '🔗',
    isRelevant: false, summary: '', summaryMl: '', connections: [],
  };

  const indirectInfo = INDIRECT_IMPACT_COUNTRIES[countryCode];
  if (indirectInfo && !diaspora) {
    indirectDim.isRelevant = true;
    indirectDim.connections.push(indirectInfo);
    indirectDim.summary = indirectInfo;
    indirectDim.summaryMl = 'ഈ രാജ്യത്തെ സംഭവങ്ങൾ കേരളത്തെ പരോക്ഷമായി ബാധിക്കുന്നു.';
    highestSeverity = Math.max(highestSeverity, Math.min(event.severity, 3)) as Severity;
    allDistricts.add('All districts');
    if (primaryReason === '') {
      primaryReason = indirectInfo;
      primaryReasonMl = 'ഈ രാജ്യത്തെ സംഭവങ്ങൾ കേരളത്തെ പരോക്ഷമായി ബാധിക്കുന്നു.';
    }
  }

  // Check domestic groups via keyword triggers
  for (const group of KERALA_DOMESTIC_GROUPS) {
    if (matchesKeywords(fullText, group.triggerKeywords)) {
      const alreadyAdded = affectedGroups.some(g => g.groupName === group.groupName);
      if (!alreadyAdded) {
        indirectDim.isRelevant = true;
        indirectDim.connections.push(`${group.groupName} (${group.estimatedCount}) triggered by keyword match`);

        affectedGroups.push({
          groupName: group.groupName,
          groupNameMl: group.groupNameMl,
          icon: group.icon,
          estimatedCount: group.estimatedCount,
          location: group.location,
          impactDescription: `${group.groupName} face risks: ${group.topRisks.slice(0, 3).join(', ')}.`,
          impactDescriptionMl: `${group.groupNameMl} അപകട സാധ്യതകൾ: ${group.topRisks.slice(0, 3).join(', ')}.`,
          severityForGroup: Math.min(event.severity, 3) as Severity,
          specificActions: [],
        });
      }
    }
  }

  // Climate events hitting Kerala directly
  if (matchesKeywords(fullText, CLIMATE_KERALA_KEYWORDS) &&
      (event.eventType === 'climate_event' || event.eventType === 'natural_disaster')) {
    indirectDim.isRelevant = true;
    indirectDim.connections.push('Climate event directly affecting Kerala region');
    primaryImpactType = 'climate_direct';
    highestSeverity = Math.max(highestSeverity, event.severity) as Severity;
    const keralaDistricts = detectKeralaDistricts(fullText);
    keralaDistricts.forEach(d => allDistricts.add(d));
    if (keralaDistricts.length === 0) allDistricts.add('Coastal and highland districts');
  }

  dimensions.push(indirectDim);

  // ── DETERMINE RELEVANCE ─────────────────────────────────────────────────

  const relevantDimensions = dimensions.filter(d => d.isRelevant);
  const isRelevant = relevantDimensions.length > 0 || affectedGroups.length > 0;

  if (!isRelevant) {
    return {
      isRelevant: false,
      impactType: 'economic_indirect',
      severity: 1,
      affectedDistricts: [],
      reason: 'No significant Kerala connection detected.',
      reasonMl: 'കേരള ബന്ധം കണ്ടെത്തിയില്ല.',
      affectedGroups: [],
      dimensions,
      hiddenConnections: [],
    };
  }

  const districtArray = Array.from(allDistricts);
  if (districtArray.length === 0) districtArray.push('All districts');

  return {
    isRelevant: true,
    impactType: primaryImpactType,
    severity: highestSeverity,
    affectedDistricts: districtArray,
    reason: primaryReason || `Event connected to Kerala through ${relevantDimensions.length} dimension(s): ${relevantDimensions.map(d => d.label).join(', ')}.`,
    reasonMl: primaryReasonMl || `${relevantDimensions.length} മാനം(ങ്ങൾ) വഴി കേരളവുമായി ബന്ധം.`,
    workerCount: diaspora?.totalWorkers,
    topSectors: diaspora?.topSectors,
    affectedGroups,
    dimensions,
    hiddenConnections,
  };
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function matchesKeywords(text: string, keywords: string[]): boolean {
  return keywords.some(kw => text.includes(kw));
}

function detectKeralaDistricts(text: string): string[] {
  const found: string[] = [];
  for (const district of KERALA_DISTRICTS) {
    if (text.toLowerCase().includes(district.toLowerCase())) {
      found.push(district);
    }
  }
  const altNames: Record<string, KeralaDistrict> = {
    'trivandrum': 'Thiruvananthapuram',
    'tvm': 'Thiruvananthapuram',
    'kochi': 'Ernakulam',
    'cochin': 'Ernakulam',
    'calicut': 'Kozhikode',
    'trichur': 'Thrissur',
    'palghat': 'Palakkad',
    'cannanore': 'Kannur',
    'alleppey': 'Alappuzha',
    'quilon': 'Kollam',
  };
  for (const [alt, district] of Object.entries(altNames)) {
    if (text.toLowerCase().includes(alt) && !found.includes(district)) {
      found.push(district);
    }
  }
  return found;
}
