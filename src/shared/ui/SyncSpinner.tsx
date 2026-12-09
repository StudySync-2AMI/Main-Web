import React from 'react';

export type SyncSpinnerSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

const SIZE_MAP: Record<SyncSpinnerSize, number> = {
  xs: 16,
  sm: 20,
  md: 28,
  lg: 42,
  xl: 60,
};

const TEXT_SIZE_MAP: Record<SyncSpinnerSize, string> = {
  xs: 'text-[11px]',
  sm: 'text-xs',
  md: 'text-xs sm:text-sm',
  lg: 'text-sm',
  xl: 'text-base',
};

export interface SyncSpinnerProps {
  size?: SyncSpinnerSize;
  label?: string;
  sublabel?: string;
  layout?: 'inline' | 'stacked';
  monochrome?: boolean;
  speed?: 'normal' | 'slow';
  className?: string;
}

/**
 * StudySync signature loader modeled after the nav icon (BrandLogo):
 * two terracotta sync arcs orbiting a stationary graduation cap & book mark.
 */
export const SyncSpinner: React.FC<SyncSpinnerProps> = ({
  size = 'md',
  label,
  sublabel,
  layout = 'inline',
  monochrome = false,
  speed = 'normal',
  className = '',
}) => {
  const px = SIZE_MAP[size];
  const spinClass =
    speed === 'slow'
      ? 'animate-[spin_2.1s_linear_infinite]'
      : 'animate-[spin_1.25s_linear_infinite]';

  const icon = (
    <svg
      width={px}
      height={px}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className="shrink-0"
    >
      {/* Orbiting StudySync arcs */}
      <g className={`origin-center ${spinClass}`}>
        <path
          d="M14.2 19.5A22 22 0 0 1 52.8 33.8"
          stroke={monochrome ? 'currentColor' : '#EE6C37'}
          strokeWidth="5.2"
          strokeLinecap="round"
        />
        <path
          d="M49.8 44.5A22 22 0 0 1 11.2 30.2"
          stroke={monochrome ? 'currentColor' : '#EE6C37'}
          strokeWidth="5.2"
          strokeLinecap="round"
        />
      </g>

      {/* Stationary graduation cap + book mark */}
      <g className={monochrome ? 'text-current' : 'text-[#1B2B4B] dark:text-[#DCE7F8]'}>
        {/* Cap */}
        <path
          d="M32 19.5L47 26.2L32 32.9L17 26.2L32 19.5Z"
          fill="currentColor"
        />
        {/* Tassel */}
        <path
          d="M21 28.2V36.8"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <circle cx="21" cy="38.2" r="1.8" fill="currentColor" />
        {/* Book pages */}
        <path
          d="M20.5 39.2C24.4 37.6 28.6 38.2 32 40.6C35.4 38.2 39.6 37.6 43.5 39.2V43.8C39.6 42.2 35.4 42.8 32 45C28.6 42.8 24.4 42.2 20.5 43.8V39.2Z"
          fill="currentColor"
        />
      </g>
    </svg>
  );

  if (!label && !sublabel) {
    return (
      <span
        role="status"
        aria-live="polite"
        className={`inline-flex items-center justify-center shrink-0 ${className}`}
      >
        {icon}
      </span>
    );
  }

  return (
    <div
      role="status"
      aria-live="polite"
      className={`inline-flex ${
        layout === 'stacked'
          ? 'flex-col items-center text-center gap-2.5'
          : 'items-center gap-2.5'
      } ${className}`}
    >
      {icon}
      <div className="min-w-0">
        {label && (
          <p
            className={`font-semibold leading-tight text-[var(--ink-secondary)] ${TEXT_SIZE_MAP[size]}`}
          >
            {label}
          </p>
        )}
        {sublabel && (
          <p className="text-[11px] text-[var(--ink-muted)] mt-0.5 leading-snug">
            {sublabel}
          </p>
        )}
      </div>
    </div>
  );
};

