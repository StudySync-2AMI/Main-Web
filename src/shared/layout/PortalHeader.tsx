import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Users } from 'lucide-react';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
import { ThemeToggle } from '../ui/ThemeToggle';
import { NotificationBell, NotificationItem } from '../ui/NotificationBell';

interface PortalHeaderProps {
  appName: string;
  badgeLabel: string;
  badgeClassName?: string;
  onToggleSidebar?: () => void;
  rightPrefix?: React.ReactNode;
  rightSuffix?: React.ReactNode;
  notifications: {
    items: NotificationItem[];
    titleKey: string;
    ariaLabelKey: string;
    markAllReadKey: string;
  };
  roleLinkTitle: string;
  roleLinkLabel: string;
}

export const PortalHeader: React.FC<PortalHeaderProps> = ({
  appName,
  badgeLabel,
  badgeClassName = 'bg-slate-100 text-slate-700 border-slate-200',
  onToggleSidebar,
  rightPrefix,
  rightSuffix,
  notifications,
  roleLinkTitle,
  roleLinkLabel,
}) => {
  return (
    <header className="bg-[var(--bg-paper)] border-b-2 border-[var(--border-paper)] shrink-0 z-30">
      <div className="h-1 w-full bg-[var(--border-paper)]" />
      <div className="h-14 px-3 sm:px-5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          {onToggleSidebar && (
            <button
              type="button"
              onClick={onToggleSidebar}
              aria-label="Toggle navigation menu"
              className="lg:hidden p-2 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] hover:bg-[var(--surface-subtle)] rounded-lg border border-transparent hover:border-[var(--border-paper)] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
          )}

          <Link to="/" className="flex items-center gap-2 min-w-0 hover:opacity-85 transition-opacity">
            <div className="w-7 h-7 rounded-lg bg-[var(--accent-oxford)] border-2 border-[var(--border-paper)] text-[#FAF6EE] font-extrabold text-xs flex items-center justify-center shrink-0 shadow-[2px_2px_0px_var(--shadow-anchor)]">
              SS
            </div>
            <span className="atelier-serif font-black text-[var(--ink-primary)] text-sm sm:text-base tracking-tight truncate">
              {appName}
            </span>
          </Link>
          <span
            className={`hidden md:inline-flex text-[11px] font-bold border border-[var(--border-paper)] px-2 py-0.5 rounded-md truncate ${badgeClassName}`}
          >
            {badgeLabel}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {rightPrefix}

          <NotificationBell
            initialItems={notifications.items}
            titleKey={notifications.titleKey}
            ariaLabelKey={notifications.ariaLabelKey}
            markAllReadKey={notifications.markAllReadKey}
          />
          <ThemeToggle className="w-8 h-8 rounded-lg" />
          <LanguageSwitcher />

          {rightSuffix}

          <Link
            to="/"
            className="inline-flex items-center gap-1.5 bg-[var(--surface-card)] hover:bg-[var(--accent-yellow)] text-[var(--ink-primary)] border border-[var(--border-paper)] shadow-[2px_2px_0px_var(--shadow-anchor)] px-2.5 py-1.5 rounded-lg text-xs font-bold transition-all"
            title={roleLinkTitle}
          >
            <Users className="w-3.5 h-3.5 shrink-0" />
            <span className="hidden sm:inline">{roleLinkLabel}</span>
          </Link>
        </div>
      </div>
    </header>
  );
};

