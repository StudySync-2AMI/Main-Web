import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Users } from 'lucide-react';
import { LanguageSwitcher } from '../ui/LanguageSwitcher';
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
    <header className="h-12 bg-white border-b border-slate-200 px-3 sm:px-5 flex items-center justify-between gap-2 shrink-0 z-30">
      <div className="flex items-center gap-2.5 min-w-0">
        {onToggleSidebar && (
          <button
            type="button"
            onClick={onToggleSidebar}
            aria-label="Toggle navigation menu"
            className="lg:hidden p-1.5 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>
        )}

        <Link to="/" className="flex items-center gap-2 min-w-0 hover:opacity-85 transition-opacity">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 text-white font-extrabold text-xs flex items-center justify-center shrink-0 shadow-xs">
            SS
          </div>
          <span className="font-bold text-slate-900 text-sm tracking-tight truncate">
            {appName}
          </span>
        </Link>
        <span
          className={`hidden sm:inline-flex text-[11px] font-semibold border px-2 py-0.5 rounded-md truncate ${badgeClassName}`}
        >
          {badgeLabel}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {rightPrefix}

        <NotificationBell
          initialItems={notifications.items}
          titleKey={notifications.titleKey}
          ariaLabelKey={notifications.ariaLabelKey}
          markAllReadKey={notifications.markAllReadKey}
        />
        <LanguageSwitcher />

        {rightSuffix}

        <Link
          to="/"
          className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors"
          title={roleLinkTitle}
        >
          <Users className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{roleLinkLabel}</span>
        </Link>
      </div>
    </header>
  );
};

