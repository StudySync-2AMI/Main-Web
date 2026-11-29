import React from 'react';
import { Link } from 'react-router-dom';
import { MessageSquare, ArrowUpRight, Menu, Users } from 'lucide-react';
import { useTranslation } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';
import { NotificationBell } from '../common/NotificationBell';

interface PortalSwitcherProps {
  onToggleSidebar?: () => void;
}

export const PortalSwitcher: React.FC<PortalSwitcherProps> = ({ onToggleSidebar }) => {
  const { t, language } = useTranslation();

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
            {t('common.appName')}
          </span>
        </Link>
        <span className="hidden sm:inline-flex text-[11px] font-semibold bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded-md truncate">
          {t('common.portalName')}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <span className="hidden md:inline-flex text-[11px] font-medium text-slate-500 px-2">
          {t('common.currentTerm')}
        </span>

        <NotificationBell />
        <LanguageSwitcher />

        <Link
          to="/student/campus"
          className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 px-2.5 sm:px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors"
        >
          <MessageSquare className="w-3.5 h-3.5 text-blue-600 shrink-0" />
          <span className="hidden sm:inline">{t('common.switchToCampus')}</span>
          <span className="sm:hidden">Campus Hub</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-70 rtl:rotate-270 shrink-0" />
        </Link>

        <Link
          to="/"
          className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors"
          title={language === 'ar' ? 'تغيير الدور' : 'Switch Role'}
        >
          <Users className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{language === 'ar' ? 'تغيير الدور' : 'Role'}</span>
        </Link>
      </div>
    </header>
  );
};
