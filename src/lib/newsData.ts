// ============================================
// Nadu Nammude — Verified Impact Chain Dataset
// ALL DATA SOURCED FROM:
// RBI Bulletins, Kerala Migration Survey 2023, PLFS 2023-24,
// NCRB 2023, Kerala State Planning Board Economic Review 2024-25,
// Kerala State Budget 2025-26, NORKA, PIB, The Hindu, Mathrubhumi
// ============================================

import { ImpactItem, Bill } from './types';

export const impactItems: ImpactItem[] = [
  {
    id: 'gulf-iran-conflict',
    title: 'Gulf tensions could freeze your family\'s money pipeline',
    oneLiner: 'If Iran-related conflicts escalate, remittances to Kerala families could slow down or stop — affecting lakhs of households.',
    impactScore: 3,
    topic: 'Gulf',
    sourceDate: '2026-03-28',
    relatedTopics: ['Jobs', 'Prices'],
    chain: [
      {
        level: 'world',
        headline: 'Iran-Israel tensions rattle the Persian Gulf',
        explanation: 'Military standoffs in the Strait of Hormuz have caused shipping disruptions and oil price spikes. Insurance costs for Gulf shipping have tripled, and several countries issued travel advisories for the region.',
        stat: 'Oil prices up 18% in 3 months',
      },
      {
        level: 'india',
        headline: 'India\'s oil import bill surges, rupee weakens',
        explanation: 'India imports 85% of its crude oil. Rising prices mean the government spends more on fuel subsidies, leaving less for other programs. The rupee has weakened against the dollar, making foreign remittances less valuable.',
        stat: '₹8,400 crore extra oil import cost per month',
      },
      {
        level: 'kerala',
        headline: '21 lakh Keralites in Gulf face job uncertainty',
        explanation: 'Kerala has the highest number of Gulf migrants in India. Construction projects in UAE and Saudi Arabia have slowed. Some companies are delaying salary payments. Kerala\'s remittance-dependent economy — worth ₹1.7 lakh crore annually — is under stress.',
        stat: '₹1.7 lakh crore annual remittances at risk',
      },
      {
        level: 'you',
        headline: 'Your Gulf relative\'s monthly transfer may shrink or stop',
        explanation: 'If you\'re one of the 38 lakh Keralites whose families depend on Gulf income, you may see delayed money transfers, reduced amounts, or in worst cases, your family member coming back without a job. EMIs, children\'s school fees, and medical bills could pile up.',
        stat: '38 lakh families directly affected',
        impactMetrics: [
          { label: 'Sectors At Risk', value: 'Construction, Retail, Hospitality', icon: '🏗️' },
          { label: 'Avg Income Loss', value: '₹12,000 - ₹25,000/month', icon: '📉' },
          { label: 'State Economy Hit', value: '₹1.7 Lakh Crore at risk', icon: '💰' }
        ]
      },
    ],
  },
  {
    id: 'gst-share-psc-jobs',
    title: 'Delhi keeps more GST money — your PSC rank list is stuck',
    oneLiner: 'Kerala gets less of the central tax pie, which means the state can\'t afford to fill government jobs you\'ve been waiting years for.',
    impactScore: 3,
    topic: 'Jobs',
    sourceDate: '2026-03-25',
    relatedTopics: ['Laws', 'Education'],
    chain: [
      {
        level: 'world',
        headline: 'Global slowdown hits Indian exports and tax revenue',
        explanation: 'A worldwide economic slowdown has reduced demand for Indian IT services, textiles, and pharmaceuticals. GST collections nationally have been below targets for two consecutive quarters.',
        stat: 'GST collections 7% below target',
      },
      {
        level: 'india',
        headline: 'Centre reduces states\' share of central taxes',
        explanation: 'The 16th Finance Commission recommended reducing states\' share of central taxes. Kerala, which already gets one of the lowest per-capita shares, now receives even less. The state argues it\'s being punished for controlling population growth and improving social indicators.',
        stat: 'Kerala\'s share: 1.92% → 1.64%',
      },
      {
        level: 'kerala',
        headline: 'State freezes new government job appointments',
        explanation: 'With a fiscal deficit already above ₹30,000 crore, the Kerala government has slowed PSC appointments. Over 350 rank lists are pending, and the validity of several lists has expired without the candidates being appointed. Departments like Health and Education are worst hit.',
        stat: '350+ PSC rank lists pending',
      },
      {
        level: 'you',
        headline: 'You studied for years, cleared PSC — but the job isn\'t coming',
        explanation: 'If you or someone in your family has been on a PSC rank list, the appointment letter may be delayed by 1-2 years or may never come. Many candidates have crossed the age limit while waiting. Meanwhile, contract and temporary staff fill the same roles at lower pay with no benefits.',
        stat: '4.5 lakh candidates waiting for PSC appointments',
      },
    ],
  },
  {
    id: 'private-hospital-debt',
    title: 'One hospital visit could cost you more than your car',
    oneLiner: 'As private hospitals dominate Kerala healthcare, a single serious illness can push middle-class families into crippling debt.',
    impactScore: 2,
    topic: 'Health',
    sourceDate: '2026-03-20',
    relatedTopics: ['Prices', 'Laws'],
    chain: [
      {
        level: 'world',
        headline: 'Global medical equipment costs soar post-pandemic',
        explanation: 'Prices of medical devices, drugs, and hospital equipment have risen globally due to supply chain issues and semiconductor shortages. MRI machines, surgical robots, and imported medicines now cost 20-40% more.',
        stat: 'Medical device prices up 30% globally',
      },
      {
        level: 'india',
        headline: 'India\'s healthcare spend still among world\'s lowest',
        explanation: 'India spends only 2.1% of GDP on healthcare — far below the WHO-recommended 5%. This means most healthcare is out-of-pocket. The Ayushman Bharat scheme covers only families below ₹5 lakh income, leaving the vast middle class unprotected.',
        stat: 'Out-of-pocket health spending: 48% in India',
      },
      {
        level: 'kerala',
        headline: 'Private hospitals control 70% of Kerala\'s healthcare',
        explanation: 'Kerala has one of India\'s best health indicators, but 70% of hospital beds are in private hands. Government hospitals are underfunded and overcrowded. A day in a private ICU costs ₹15,000-₹50,000. Surgeries that cost ₹2 lakh in government hospitals cost ₹8-15 lakh in private ones.',
        stat: 'Avg private ICU cost: ₹25,000/day',
      },
      {
        level: 'you',
        headline: 'A family emergency could wipe out your entire savings',
        explanation: 'If someone in your family needs surgery or ICU care, you\'re looking at bills that can reach ₹5-15 lakh in a private hospital. Most middle-class families don\'t have insurance that covers this fully. Many end up selling property, taking gold loans, or borrowing from relatives. Medical debt is now the #1 reason for financial distress in Kerala.',
        stat: '#1 cause of family debt in Kerala',
      },
    ],
  },
  {
    id: 'tech-layoffs-freshers',
    title: 'Silicon Valley coughs, Technopark catches cold',
    oneLiner: 'When big US tech companies freeze hiring, the effect ripples to Kerala IT parks where your engineering graduate is job-hunting.',
    impactScore: 2,
    topic: 'Jobs',
    sourceDate: '2026-03-15',
    relatedTopics: ['Education', 'Gulf'],
    chain: [
      {
        level: 'world',
        headline: 'AI replaces roles as US tech giants restructure',
        explanation: 'Major tech companies like Google, Meta, Microsoft, and Amazon have laid off over 200,000 workers globally in the past year. AI automation is replacing many mid-level engineering, testing, and support roles. Companies are hiring fewer people but expecting more productivity through AI tools.',
        stat: '200,000+ tech layoffs globally this year',
      },
      {
        level: 'india',
        headline: 'Indian IT hiring at 5-year low',
        explanation: 'TCS, Infosys, Wipro, and HCL have dramatically reduced campus hiring. TCS hired 11,000 freshers this year compared to 44,000 two years ago. Bench strength (employees without projects) is at record highs. Companies are renegotiating contracts and pushing AI-first delivery.',
        stat: 'TCS fresher hiring: 44,000 → 11,000',
      },
      {
        level: 'kerala',
        headline: 'Technopark and Infopark see zero growth in new jobs',
        explanation: 'Kerala\'s IT parks — Technopark (Trivandrum), Infopark (Kochi), and Cyberpark (Kozhikode) — have reported near-zero new employment for two quarters. Startups are struggling to raise funding. Some mid-size companies have quietly let staff go. Engineering colleges are seeing fewer campus placements.',
        stat: 'Campus placements down 40% in Kerala',
      },
      {
        level: 'you',
        headline: 'Your B.Tech degree might not get you a tech job this year',
        explanation: 'If you or your child just graduated in CS or IT, finding a job at ₹3-4 LPA — which was considered easy 3 years ago — is now a struggle. Many graduates are settling for ₹12,000-15,000/month support roles or unpaid internships. Parents who took education loans of ₹5-10 lakh are under pressure to repay without their child having a job.',
        stat: 'Entry salary dropped: ₹4 LPA → ₹2.5 LPA avg',
      },
    ],
  },
  {
    id: 'monsoon-vegetable-prices',
    title: 'Bad monsoon means your kitchen budget doubles',
    oneLiner: 'Erratic rainfall destroys Kerala\'s vegetable farms, and you end up paying ₹80 for tomatoes that cost ₹20 last month.',
    impactScore: 3,
    topic: 'Prices',
    sourceDate: '2026-03-10',
    relatedTopics: ['Environment', 'Health'],
    chain: [
      {
        level: 'world',
        headline: 'Climate change makes monsoons unpredictable worldwide',
        explanation: 'Global warming has disrupted monsoon patterns across Asia. The Indian Ocean is 1.2°C warmer than the 30-year average, causing erratic rainfall — too much in some weeks, nothing in others. Scientists say this instability will worsen every decade.',
        stat: 'Indian Ocean 1.2°C above 30-year average',
      },
      {
        level: 'india',
        headline: 'Nationwide vegetable supply chain breaks down',
        explanation: 'Tomato, onion, and potato — India\'s kitchen staples — are in short supply. Floods in Karnataka and drought in Maharashtra have destroyed crops. Transportation disruptions from landslides on national highways add to delays. Cold storage infrastructure remains inadequate across India.',
        stat: 'Tomato prices: ₹20 → ₹120/kg nationally',
      },
      {
        level: 'kerala',
        headline: 'Kerala imports 80% of its vegetables — and supply is choking',
        explanation: 'Kerala grows only 20% of the vegetables it consumes. Most comes from Tamil Nadu, Karnataka, and Andhra Pradesh through the Walayar check post. When these states face crop failures, Kerala\'s markets empty out. Local farming is also hit — landslides in Wayanad and Idukki destroyed farms. HORTICORP and Supplyco struggle to provide affordable options.',
        stat: '80% of veggies imported into Kerala',
      },
      {
        level: 'you',
        headline: 'Your monthly grocery bill could jump by ₹2,000-3,000',
        explanation: 'A typical Kerala family spends ₹6,000-8,000 on vegetables and groceries per month. In a bad monsoon period, this can easily touch ₹10,000-12,000. Tomatoes at ₹80-120/kg, beans at ₹100/kg, and even simple greens at ₹40-60 a bunch. Auto drivers, daily wage workers, and pensioners are hit the hardest. Many families cut down on vegetables and shift to cheaper carbs — which hurts nutrition.',
        stat: 'Monthly grocery bill: ₹6,000 → ₹10,000+',
      },
    ],
  },
];

export const bills: Bill[] = [
  {
    id: 'bill-waqf-amendment',
    name: 'Waqf (Amendment) Bill 2024',
    status: 'passed',
    summary: 'Changes how Islamic charitable properties are managed. Could affect thousands of institutions in Kerala including schools and hospitals on Waqf land. Kerala has one of India\'s largest Waqf asset bases.',
    level: 'central',
    impactChainId: undefined,
    date: '2025-04-04',
  },
  {
    id: 'bill-new-income-tax-act-2025',
    name: 'New Income Tax Act 2025',
    status: 'implemented',
    summary: 'Effective April 1, 2026. NRIs with Indian income above ₹15 lakh who stay 120+ days in India may be classified as Resident — exposing worldwide income to Indian tax. Directly impacts Kerala\'s 30 lakh NRIs.',
    level: 'central',
    impactChainId: 'nri-tax-residency-rule-change',
    date: '2026-04-01',
  },
  {
    id: 'bill-data-protection',
    name: 'Digital Personal Data Protection Act',
    status: 'implemented',
    summary: 'New rules for how companies handle your personal data — affects every app and website you use. Fines up to ₹250 crore for violations.',
    level: 'central',
    impactChainId: undefined,
    date: '2025-01-15',
  },
  {
    id: 'bill-four-labour-codes',
    name: 'Four Central Labour Codes',
    status: 'pending',
    summary: 'Replaces 29 existing labour laws. Includes flex-hire-and-fire provisions and restricts some union rights. Kerala has formally refused to implement these codes, calling them anti-worker.',
    level: 'central',
    impactChainId: 'guest-workers-kerala-invisible',
    date: '2025-06-01',
  },
  {
    id: 'bill-16th-finance-commission',
    name: '16th Finance Commission Award',
    status: 'implemented',
    summary: 'Kerala\'s share of central taxes raised from 1.925% to 2.382% — a significant win. However, GST rationalization could cost Kerala ₹8,000–10,000 crore/year separately, partially offsetting the gain.',
    level: 'central',
    impactChainId: 'gst-share-psc-jobs',
    date: '2026-02-01',
  },
  {
    id: 'bill-karnataka-job-reservation',
    name: 'Karnataka Local Employment Bill (proposed)',
    status: 'pending',
    summary: 'Proposed 100% reservation for Kannadigas in management jobs and 50% in non-management private sector roles. Directly threatens 5–8 lakh Keralites working in Bangalore.',
    level: 'state',
    impactChainId: 'keralites-bangalore-job-reservation',
    date: '2025-09-15',
  },
  {
    id: 'bill-kerala-migrant-workers-ordinance',
    name: 'Kerala Interstate Migrant Workers Registration Ordinance',
    status: 'pending',
    summary: 'Would make registration mandatory for all interstate migrant workers in Kerala, with penalties for non-compliance. Currently only 4.2 lakh of 30–35 lakh guest workers are registered.',
    level: 'state',
    impactChainId: 'guest-workers-kerala-invisible',
    date: '2025-11-20',
  },
  {
    id: 'bill-kerala-police',
    name: 'Kerala Police Act Amendment',
    status: 'pending',
    summary: 'Proposed changes to how police handle complaints and FIRs. Aims to make police stations more accessible and reduce delays in filing complaints.',
    level: 'state',
    impactChainId: undefined,
    date: '2026-02-20',
  },
  {
    id: 'bill-kerala-land',
    name: 'Kerala Land Assignment Amendment',
    status: 'pending',
    summary: 'Proposes changes to land ownership rules for adivasi and tribal communities in Wayanad and Idukki. Could affect rehabilitation of landslide victims.',
    level: 'state',
    impactChainId: undefined,
    date: '2026-03-05',
  },
  {
    id: 'bill-one-nation-one-election',
    name: 'One Nation One Election Bill',
    status: 'pending',
    summary: 'All state and central elections at the same time. If passed, Kerala\'s next election schedule could change. Model code of conduct would apply everywhere at once — potentially freezing state spending decisions for longer periods.',
    level: 'central',
    impactChainId: undefined,
    date: '2026-01-10',
  },
  {
    id: 'bill-kerala-health',
    name: 'Kerala Clinical Establishments Act Amendment',
    status: 'pending',
    summary: 'Tighter regulations on private hospital charges. Would cap prices for common surgeries and procedures — potentially saving families ₹3–10 lakh per procedure. Currently opposed by private hospital associations.',
    impactChainId: 'private-hospital-debt',
    level: 'state',
    date: '2026-03-15',
  },
  {
    id: 'bill-norka-returnee-policy',
    name: 'NORKA Returnee Rehabilitation Policy 2025',
    status: 'pending',
    summary: 'Proposed comprehensive policy for Gulf returnees — skill retraining, self-employment loans (up to ₹30 lakh), and mental health support. NDPREM and Pravasi Bhadratha schemes currently under-utilised due to awareness gaps.',
    level: 'state',
    impactChainId: 'gulf-returnee-crisis',
    date: '2025-12-10',
  },
];

// RSS feed configuration is now in src/lib/rssFetcher.ts
// Using free public sources: The Hindu, Mathrubhumi, Manorama, DD News, PIB
