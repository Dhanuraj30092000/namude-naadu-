'use client';

import { useState, useEffect } from 'react';

const LOADING_STEPS = [
  { text: "Initializing Nadu Nammude Intelligence Engine...", delay: 0 },
  { text: "Translating local event context to global metrics...", delay: 2000 },
  { text: "Evaluating 8 risk dimensions...", delay: 4000 },
  { text: "Cross-referencing NORKA diaspora worker data...", delay: 7000 },
  { text: "Analyzing remittance dependencies by district...", delay: 10000 },
  { text: "Identifying hidden connections to Kerala economy...", delay: 15000 },
  { text: "Drafting English & Malayalam comprehensive reports...", delay: 22000 },
  { text: "Deep reasoning in progress (this massive analysis can take up to 90s)...", delay: 30000 }
];

export default function AILoadingState() {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);

  useEffect(() => {
    const timeouts = LOADING_STEPS.map((step, index) => 
      setTimeout(() => {
        setCurrentStepIndex(index);
      }, step.delay)
    );

    return () => timeouts.forEach(clearTimeout);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 flex flex-col items-center justify-center min-h-[60vh] animate-fadeIn">
      {/* Dynamic Animated Core */}
      <div className="relative mb-8 pt-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-40 h-40 bg-teal-500/20 rounded-full blur-[40px] animate-pulse" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-sky-500/30 rounded-full blur-[30px] animate-pulse" style={{ animationDelay: '1s' }} />
        
        <div className="relative z-10 w-20 h-20 bg-black/40 border border-white/10 rounded-2xl shadow-xl flex items-center justify-center backdrop-blur-xl">
          <svg className="w-10 h-10 text-teal-400 animate-spin" style={{ animationDuration: '3s' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path strokeLinecap="round" strokeLinejoin="round" d="M14 10l-2 1m0 0l-2-1m2 1v2.5M20 7l-2 1m2-1l-2-1m2 1v2.5M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
          </svg>
        </div>
      </div>

      <h2 className="text-xl font-bold text-white/90 mb-6 tracking-wide drop-shadow-md">
        Generating Deep Impact Analysis
      </h2>

      {/* Terminal-like output */}
      <div className="w-full max-w-lg bg-black/60 border border-white/10 rounded-xl p-5 shadow-2xl backdrop-blur-md relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500/0 via-teal-500 to-teal-500/0 animate-shimmer" />
        
        <div className="space-y-3 font-mono text-xs">
          {LOADING_STEPS.slice(0, currentStepIndex + 1).map((step, i) => {
            const isLast = i === currentStepIndex;
            return (
              <div key={i} className={`flex items-start gap-3 transition-all duration-300 ${isLast ? 'text-teal-300 opacity-100 translate-x-0' : 'text-white/40 opacity-60 -translate-x-1'}`}>
                <span className="text-teal-500/50 flex-shrink-0 mt-0.5">{'>'}</span>
                <span className={`${isLast && 'animate-pulse'}`}>{step.text}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
