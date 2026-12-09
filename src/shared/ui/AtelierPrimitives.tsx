import React from 'react';

interface DotGridBackgroundProps {
  children: React.ReactNode;
  className?: string;
}

export const DotGridBackground: React.FC<DotGridBackgroundProps> = ({
  children,
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden ${className}`}
      style={{
        backgroundImage:
          'radial-gradient(circle, rgba(148, 163, 184, 0.24) 1px, transparent 1px)',
        backgroundSize: '18px 18px',
      }}
    >
      {children}
    </div>
  );
};

interface ArchivalStampBadgeProps {
  label: string;
  tone?: 'oxford' | 'sage' | 'amber' | 'terracotta' | 'slate';
  className?: string;
}

const STAMP_TONES: Record<NonNullable<ArchivalStampBadgeProps['tone']>, string> = {
  oxford: 'text-blue-700 border-blue-400/70 bg-blue-50/70',
  sage: 'text-emerald-700 border-emerald-400/70 bg-emerald-50/70',
  amber: 'text-amber-800 border-amber-400/70 bg-amber-50/70',
  terracotta: 'text-rose-700 border-rose-400/70 bg-rose-50/70',
  slate: 'text-slate-700 border-slate-400/70 bg-slate-100/80',
};

export const ArchivalStampBadge: React.FC<ArchivalStampBadgeProps> = ({
  label,
  tone = 'oxford',
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded border border-dashed font-mono text-[10px] font-extrabold uppercase tracking-wider ${STAMP_TONES[tone]} ${className}`}
    >
      {label}
    </span>
  );
};

