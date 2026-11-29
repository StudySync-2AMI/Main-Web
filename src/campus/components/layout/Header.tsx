import React from 'react';
import { Search, Bell, Clock } from 'lucide-react';
import { useTranslation } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  const { t } = useTranslation();

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 shadow-xs">
      <div>
        <h2 className="text-lg font-bold text-slate-800 leading-none">
          {title || t('common.campusHub')}
        </h2>
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Global Search */}
        <div className="relative hidden md:block">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 rtl:right-3 rtl:left-auto top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder={t('common.search')}
            className="pl-9 rtl:pr-9 rtl:pl-4 pr-4 py-1.5 text-xs bg-slate-100 hover:bg-slate-200/70 focus:bg-white text-slate-800 rounded-lg border border-transparent focus:border-teal-500 focus:outline-none transition-all w-64"
          />
        </div>

        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* Notifications */}
        <button
          className="relative p-2 text-slate-500 hover:text-slate-800 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
          title="Notifications"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 rtl:left-1.5 rtl:right-auto w-2 h-2 bg-teal-500 rounded-full ring-2 ring-white"></span>
        </button>

        {/* Current Academic Term Badge */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-teal-50 text-teal-700 border border-teal-200 rounded-md">
          <Clock className="w-3.5 h-3.5" />
          <span>{t('common.currentTerm')}</span>
        </div>
      </div>
    </header>
  );
};
