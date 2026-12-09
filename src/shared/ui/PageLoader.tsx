import React from 'react';
import { useOptionalSharedLanguage } from '../LanguageContext';
import { SyncSpinner, SyncSpinnerSize } from './SyncSpinner';

export type PageLoaderVariant = 'section' | 'fullscreen' | 'inline';

export interface PageLoaderProps {
  variant?: PageLoaderVariant;
  size?: SyncSpinnerSize;
  label?: string;
  sublabel?: string;
  className?: string;
}

export const PageLoader: React.FC<PageLoaderProps> = ({
  variant = 'section',
  size,
  label,
  sublabel,
  className = '',
}) => {
  const langCtx = useOptionalSharedLanguage();
  const translate = (key: string) => (langCtx ? langCtx.t(key) : undefined);

  if (variant === 'inline') {
    return (
      <SyncSpinner
        size={size ?? 'sm'}
        label={label ?? translate('ui.shared_loading.loading')}
        sublabel={sublabel}
        layout="inline"
        className={className}
      />
    );
  }

  if (variant === 'fullscreen') {
    return (
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center bg-[var(--bg-paper)]/95 backdrop-blur-xs atelier-grain p-6 ${className}`}
      >
        <div className="atelier-card rounded-2xl px-8 py-7 flex flex-col items-center text-center max-w-xs w-full shadow-lg">
          <SyncSpinner
            size={size ?? 'xl'}
            label={label ?? translate('ui.shared_loading.preparing_workspace')}
            sublabel={sublabel ?? translate('ui.shared_loading.please_wait')}
            layout="stacked"
          />
          <div className="w-full h-1.5 rounded-full bg-[var(--surface-subtle)] overflow-hidden mt-5">
            <div className="h-full w-1/2 rounded-full bg-[#EE6C37] animate-[pulse_1.4s_ease-in-out_infinite]" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`flex-1 min-h-[240px] flex items-center justify-center p-8 ${className}`}
    >
      <SyncSpinner
        size={size ?? 'lg'}
        label={label ?? translate('ui.shared_loading.loading')}
        sublabel={sublabel}
        layout="stacked"
      />
    </div>
  );
};

export const FullPageLoader: React.FC<Omit<PageLoaderProps, 'variant'>> = (
  props
) => <PageLoader variant="fullscreen" {...props} />;

export const InlineLoader: React.FC<Omit<PageLoaderProps, 'variant'>> = (
  props
) => <PageLoader variant="inline" {...props} />;

interface LoadingOverlayProps {
  visible: boolean;
  label?: string;
  sublabel?: string;
  className?: string;
}

export const LoadingOverlay: React.FC<LoadingOverlayProps> = ({
  visible,
  label,
  sublabel,
  className = '',
}) => {
  const langCtx = useOptionalSharedLanguage();
  if (!visible) return null;

  return (
    <div
      className={`absolute inset-0 z-20 flex items-center justify-center rounded-inherit bg-[var(--surface-card)]/80 backdrop-blur-[2px] p-4 ${className}`}
    >
      <div className="rounded-xl border border-[var(--border-soft)] bg-[var(--surface-card)] px-4 py-3 shadow-sm">
        <SyncSpinner
          size="md"
          label={label ?? (langCtx ? langCtx.t('ui.shared_loading.syncing') : undefined)}
          sublabel={sublabel}
          layout="inline"
        />
      </div>
    </div>
  );
};
