export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <div className="mb-12 animate-fadeIn">
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl">🌴</span>
          <h1 className="text-3xl font-bold text-white/90">About നാട് നമ്മുടെ</h1>
        </div>
        <p className="text-lg text-white/50 leading-relaxed max-w-2xl">
          We monitor every significant world event and show Kerala people exactly how it affects their life, their family, their money, and their safety.
        </p>
      </div>

      {/* What we are NOT */}
      <div className="mb-10 p-6 rounded-2xl border border-red-500/20 bg-red-500/[0.05]">
        <h2 className="text-lg font-bold text-red-400 mb-4">🚫 What We Are NOT</h2>
        <div className="space-y-2 text-sm text-white/60 leading-relaxed">
          <p>We are <strong className="text-white/80">not</strong> a news website.</p>
          <p>We do <strong className="text-white/80">not</strong> show news articles.</p>
          <p>We do <strong className="text-white/80">not</strong> have opinions.</p>
          <p>We do <strong className="text-white/80">not</strong> do TV-style reporting.</p>
          <p className="mt-4 text-white/50">
            We take raw world event data from free public APIs and translate each event into a{' '}
            <span className="text-amber-400 font-semibold">Kerala human impact report</span>.
          </p>
        </div>
      </div>

      {/* Core question */}
      <div className="mb-10 p-6 rounded-2xl border border-amber-500/20 bg-amber-500/[0.05]">
        <h2 className="text-lg font-bold text-amber-400 mb-4">🎯 The Core Question We Answer</h2>
        <p className="text-white/70 leading-relaxed">
          Does this event — directly or indirectly — affect a Kerala person anywhere?
          If yes: <strong className="text-white/90">who exactly, how many, from which district, in what way, and what should they do right now.</strong>
        </p>
      </div>

      {/* How it works */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white/80 mb-6 flex items-center gap-2">
          <span>⚙️</span> How It Works
        </h2>
        <div className="space-y-4">
          {[
            { step: '1', title: 'Scan Global Sources', desc: 'We poll GDELT, GDACS (UN), USGS, ReliefWeb, and other free APIs every 15–30 minutes for new events worldwide.', icon: '📡' },
            { step: '2', title: 'Kerala Relevance Check', desc: 'Each event is checked: Does the event country have Kerala workers? Does it affect oil, shipping, currency, or India\'s economy? If neither — discarded.', icon: '🔍' },
            { step: '3', title: 'Attach Kerala Context', desc: 'We match the event with our Kerala diaspora database — worker counts by country, districts they come from, sectors they work in, current exchange rates.', icon: '🔗' },
            { step: '4', title: 'Generate Impact Chain', desc: 'Using event-type templates, we build a step-by-step chain showing how the event travels from the world to a specific Kerala person.', icon: '⛓️' },
            { step: '5', title: 'Live on Website', desc: 'The event page goes live immediately — with impact chain, affected districts, what-to-do actions, sources cited, and historical context.', icon: '🌐' },
          ].map(item => (
            <div key={item.step} className="flex gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]">
              <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg flex-shrink-0">
                {item.icon}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-[10px] font-bold text-white/30 font-mono">STEP {item.step}</span>
                  <h3 className="text-sm font-semibold text-white/80">{item.title}</h3>
                </div>
                <p className="text-xs text-white/45 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Event types monitored */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white/80 mb-6 flex items-center gap-2">
          <span>📋</span> Types of Events We Monitor
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {[
            '⚔️ Wars & armed conflicts',
            '🏛️ Political instability & coups',
            '📉 Economic crashes & recessions',
            '🛢️ Oil price shocks',
            '🚢 Shipping route disruptions',
            '💱 Currency fluctuations',
            '🚫 International sanctions',
            '🌋 Earthquakes, floods, cyclones',
            '🦠 Disease & pandemic outbreaks',
            '🌪️ Climate events & extreme weather',
            '🌾 Food & commodity price shocks',
            '📋 Visa & immigration law changes',
            '✈️ Aviation disruptions',
            '🔌 Undersea cable cuts',
            '🏦 Banking & remittance disruptions',
            '📦 Supply chain disruptions',
          ].map(item => (
            <span key={item} className="text-xs px-3 py-2 rounded-lg bg-white/[0.03] border border-white/[0.06] text-white/50">
              {item}
            </span>
          ))}
        </div>
      </div>

      {/* Kerala connection */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white/80 mb-6 flex items-center gap-2">
          <span>🔗</span> How Events Reach Kerala People
        </h2>
        <div className="space-y-3">
          {[
            { type: '🎯 Direct', desc: 'Event happens in a country where Keralites live and work (UAE, Saudi, Qatar, USA, UK, etc.)' },
            { type: '💰 Economic Indirect', desc: 'Event raises prices of oil, food, medicine globally — reaches Kerala through higher costs' },
            { type: '🚢 Trade Indirect', desc: 'Event disrupts shipping routes — Kochi Port traffic affected, import prices rise' },
            { type: '💱 Currency Indirect', desc: 'Event changes AED/SAR/USD against INR — remittance value changes for families' },
            { type: '👷 Labour Indirect', desc: 'Event triggers job cuts in sectors employing Keralites — construction, healthcare, IT, retail' },
            { type: '🌊 Climate Direct', desc: 'Cyclone, flood, drought directly hitting Kerala coast, highlands, or farming districts' },
          ].map(item => (
            <div key={item.type} className="flex gap-3 p-3 rounded-xl border border-white/[0.06] bg-white/[0.02]">
              <span className="text-sm font-semibold text-white/70 whitespace-nowrap">{item.type}</span>
              <span className="text-xs text-white/45">{item.desc}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Data sources */}
      <div className="mb-10">
        <h2 className="text-xl font-bold text-white/80 mb-6 flex items-center gap-2">
          <span>📊</span> Our Data Sources
        </h2>
        <p className="text-sm text-white/40 mb-4">All free, all public, no payment required.</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
          {[
            { name: 'GDELT API', desc: 'Global events from 100+ languages every 15 minutes' },
            { name: 'GDACS (UN)', desc: 'Natural disasters — earthquakes, floods, cyclones globally' },
            { name: 'USGS Earthquake API', desc: 'Real-time earthquake data worldwide' },
            { name: 'ReliefWeb API', desc: 'UN humanitarian crisis data' },
            { name: 'ExchangeRate API', desc: 'Live currency rates (AED, SAR, USD, GBP → INR)' },
            { name: 'Travel Advisory API', desc: 'Country risk scores updated daily' },
            { name: 'Kerala Migration Survey 2023', desc: 'Worker counts, districts, sectors by country' },
            { name: 'NORKA-ROOTS', desc: 'Kerala NRI welfare and diaspora data' },
            { name: 'RBI', desc: 'Remittance data, NR deposits, economic indicators' },
            { name: 'Kerala State Planning Board', desc: 'GSDP, employment, inflation data' },
          ].map(s => (
            <div key={s.name} className="flex gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.04]">
              <div>
                <span className="text-xs font-semibold text-white/70">{s.name}</span>
                <p className="text-[10px] text-white/35 mt-0.5">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Commitment */}
      <div className="mb-8 p-6 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05]">
        <h2 className="text-lg font-bold text-emerald-400 mb-3">🤝 Our Commitment</h2>
        <ul className="space-y-2 text-sm text-white/60">
          <li>✅ We never give political opinions</li>
          <li>✅ We never blame any country or group</li>
          <li>✅ We only state verified facts from named sources</li>
          <li>✅ We always cite every source by name</li>
          <li>✅ We always include what the affected person can do right now</li>
          <li>✅ We provide content in both English and Malayalam</li>
          <li>✅ We are calm, factual, and helpful</li>
        </ul>
      </div>

      {/* Footer note */}
      <div className="text-center py-8">
        <p className="text-sm text-white/30">
          Built for Kerala. By Keralites. With love. 🌴
        </p>
      </div>
    </div>
  );
}
