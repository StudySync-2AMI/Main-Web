import React from 'react';
import { Link } from 'react-router-dom';
import { Menu, Users } from 'lucide-react';
import { useTranslation } from '../context/LanguageContext';
import { LanguageSwitcher } from './common/LanguageSwitcher';
import { NotificationBell } from './common/NotificationBell';
import { useRole } from '../../shared/RoleContext';

interface PortalSwitcherProps {
  onToggleSidebar?: () => void;
}

export const PortalSwitcher: React.FC<PortalSwitcherProps> = ({ onToggleSidebar }) => {
  const { t, language } = useTranslation();
  const { role, setRole } = useRole();
  const isAr = language === 'ar';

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
        <span
          className={`hidden sm:inline-flex text-[11px] font-semibold px-2 py-0.5 rounded-md border truncate ${
            role === 'ta'
              ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
              : 'bg-violet-50 text-violet-700 border-violet-200'
          }`}
        >
          {role === 'ta'
            ? (isAr ? 'بوابة المعيد (TA)' : 'Teaching Assistant')
            : t('common.portalName')}
        </span>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        <div className="hidden md:flex items-center bg-slate-100 p-0.5 rounded-lg border border-slate-200 text-[11px] font-semibold">
          <button
            type="button"
            onClick={() => setRole('professor')}
            className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
              role === 'professor' ? 'bg-white text-blue-700 shadow-2xs' : 'text-slate-600'
            }`}
          >
            {isAr ? 'دكتور' : 'Professor'}
          </button>
          <button
            type="button"
            onClick={() => setRole('ta')}
            className={`px-2 py-1 rounded-md cursor-pointer transition-colors ${
              role === 'ta' ? 'bg-white text-emerald-700 shadow-2xs' : 'text-slate-600'
            }`}
          >
            {isAr ? 'معيد' : 'TA'}
          </button>
        </div>

        <NotificationBell />
        <LanguageSwitcher />

        <Link
          to="/"
          className="inline-flex items-center gap-1 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors"
          title={isAr ? 'تغيير الدور' : 'Switch Role'}
        >
          <Users className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">{isAr ? 'تغيير الدور' : 'Switch Role'}</span>
        </Link>
      </div>
    </header>
  );
};
