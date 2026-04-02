'use client';

interface ImpactDotsProps {
  score: 1 | 2 | 3;
  size?: 'sm' | 'md';
}

export default function ImpactDots({ score, size = 'md' }: ImpactDotsProps) {
  const dotSize = size === 'sm' ? 'w-2 h-2' : 'w-2.5 h-2.5';
  
  const labels = ['Low impact', 'Medium impact', 'High impact'];

  return (
    <div className="flex items-center gap-2" title={labels[score - 1]}>
      <div className="flex items-center gap-1">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className={`
              ${dotSize} rounded-full transition-all duration-500
              ${dot <= score
                ? score === 3
                  ? 'bg-red-400 shadow-[0_0_6px_rgba(248,113,113,0.6)]'
                  : score === 2
                    ? 'bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.4)]'
                    : 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.4)]'
                : 'bg-white/10'
              }
            `}
            style={{
              animationDelay: `${dot * 150}ms`,
            }}
          />
        ))}
      </div>
      <span className={`
        ${size === 'sm' ? 'text-[10px]' : 'text-xs'}
        font-medium
        ${score === 3 ? 'text-red-400/70' : score === 2 ? 'text-amber-400/70' : 'text-emerald-400/70'}
      `}>
        {labels[score - 1]}
      </span>
    </div>
  );
}
