import React from 'react';

interface SkeletonProps {
  className?: string;
}

export const Skeleton: React.FC<SkeletonProps> = ({ className = '' }) => (
  <div
    aria-hidden="true"
    className={`animate-pulse rounded-lg bg-[var(--surface-subtle)] ${className}`}
  />
);

export const SkeletonText: React.FC<{ lines?: number; className?: string }> = ({
  lines = 3,
  className = '',
}) => (
  <div className={`space-y-2 ${className}`} aria-hidden="true">
    {Array.from({ length: lines }).map((_, idx) => (
      <Skeleton
        key={idx}
        className={`h-3.5 ${idx === lines - 1 ? 'w-2/3' : 'w-full'}`}
      />
    ))}
  </div>
);

export const SkeletonCard: React.FC<{ className?: string }> = ({
  className = '',
}) => (
  <div
    aria-hidden="true"
    className={`rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] p-4 space-y-3 ${className}`}
  >
    <div className="flex items-center justify-between gap-3">
      <Skeleton className="h-5 w-20 rounded-md" />
      <Skeleton className="h-5 w-14 rounded-full" />
    </div>
    <Skeleton className="h-4 w-3/4" />
    <SkeletonText lines={2} />
    <div className="pt-2 flex items-center justify-between border-t border-[var(--border-soft)]">
      <Skeleton className="h-3.5 w-24" />
      <Skeleton className="h-7 w-20 rounded-lg" />
    </div>
  </div>
);

export const SkeletonCourseGrid: React.FC<{ count?: number }> = ({
  count = 6,
}) => (
  <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
    {Array.from({ length: count }).map((_, idx) => (
      <SkeletonCard key={idx} />
    ))}
  </div>
);

export const SkeletonTable: React.FC<{ rows?: number; cols?: number }> = ({
  rows = 5,
  cols = 4,
}) => (
  <div
    aria-hidden="true"
    className="rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] overflow-hidden"
  >
    <div className="grid gap-3 px-4 py-3 border-b border-[var(--border-soft)] bg-[var(--surface-subtle)]/50"
      style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
    >
      {Array.from({ length: cols }).map((_, i) => (
        <Skeleton key={i} className="h-3.5 w-20" />
      ))}
    </div>
    <div className="divide-y divide-[var(--border-soft)]">
      {Array.from({ length: rows }).map((_, r) => (
        <div
          key={r}
          className="grid gap-3 px-4 py-3"
          style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}
        >
          {Array.from({ length: cols }).map((_, c) => (
            <Skeleton key={c} className={`h-3.5 ${c === 0 ? 'w-4/5' : 'w-2/3'}`} />
          ))}
        </div>
      ))}
    </div>
  </div>
);

