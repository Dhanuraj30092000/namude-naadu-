'use client';

import { Topic, TOPIC_COLORS } from '@/lib/types';

interface TopicBadgeProps {
  topic: Topic;
  size?: 'sm' | 'md' | 'lg';
  showIcon?: boolean;
}

export default function TopicBadge({ topic, size = 'md', showIcon = true }: TopicBadgeProps) {
  const meta = TOPIC_COLORS[topic];
  
  const sizeClasses = {
    sm: 'text-[10px] px-2 py-0.5 gap-1',
    md: 'text-xs px-2.5 py-1 gap-1.5',
    lg: 'text-sm px-3 py-1.5 gap-2',
  };

  return (
    <span
      className={`
        inline-flex items-center font-semibold rounded-full border tracking-wide uppercase
        ${meta.bgClass} ${meta.textClass} ${meta.borderClass}
        ${sizeClasses[size]}
        transition-all duration-200 hover:scale-105
      `}
    >
      {showIcon && <span className="text-[1em]">{meta.icon}</span>}
      {meta.label}
    </span>
  );
}
