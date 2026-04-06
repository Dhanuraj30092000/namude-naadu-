'use client';

import { SEVERITY_META, Severity } from '@/lib/types';

interface SeverityBadgeProps {
  severity: Severity;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export default function SeverityBadge({ severity, size = 'md', showLabel = true }: SeverityBadgeProps) {
  const meta = SEVERITY_META[severity];

  const sizeClasses = {
    sm: 'text-[10px] px-1.5 py-0.5 gap-1',
    md: 'text-xs px-2 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1.5 gap-2',
  };

  const dotSizes = {
    sm: 'w-1.5 h-1.5',
    md: 'w-2 h-2',
    lg: 'w-2.5 h-2.5',
  };

  return (
    <span
      className={`inline-flex items-center rounded-full font-semibold border ${sizeClasses[size]} ${meta.bgClass} ${meta.textClass} ${meta.borderClass}`}
    >
      <span
        className={`${dotSizes[size]} rounded-full`}
        style={{ backgroundColor: meta.color }}
      />
      {showLabel && <span>{meta.label}</span>}
      {!showLabel && (
        <span className="font-mono">{severity}</span>
      )}
    </span>
  );
}

export function SeverityDots({ severity }: { severity: Severity }) {
  const meta = SEVERITY_META[severity];
  return (
    <div className="flex items-center gap-1">
      {[1, 2, 3, 4, 5].map((i) => (
        <div
          key={i}
          className={`w-2 h-2 rounded-full transition-all duration-300 ${
            i <= severity ? '' : 'opacity-20'
          }`}
          style={{ backgroundColor: i <= severity ? meta.color : 'rgba(255,255,255,0.1)' }}
        />
      ))}
    </div>
  );
}
