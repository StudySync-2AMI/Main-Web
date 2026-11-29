import React from 'react';
import { ShieldCheck, UserCheck, Calendar } from 'lucide-react';
import { mockStudentProfile } from '../../data/sisData';
import { useTranslation } from '../../context/LanguageContext';
import { LanguageSwitcher } from '../common/LanguageSwitcher';

interface HeaderProps {
  title?: string;
  subtitle?: string;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  const { t, language } = useTranslation();

  const advisorName = language === 'ar' ? mockStudentProfile.academicAdvisor.nameAr : mockStudentProfile.academicAdvisor.name;

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-6 flex items-center justify-between shrink-0 shadow-xs">
      <div>
        <h2 className="text-lg font-bold text-slate-800 leading-none">
          {title || t('common.portalName')}
        </h2>
        {subtitle && <p className="text-xs text-slate-500 mt-1">{subtitle}</p>}
      </div>

      <div className="flex items-center gap-3">
        {/* Academic Standing Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-semibold">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
          <span>{t('common.academicStanding')}</span>
        </div>

        {/* Advisor Badge */}
        <div className="hidden md:flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-700 border border-slate-200 rounded-full text-xs">
          <UserCheck className="w-3.5 h-3.5 text-slate-500" />
          <span>{t('common.advisor')}: {advisorName}</span>
        </div>

        {/* Language Switcher */}
        <LanguageSwitcher />

        {/* Current Term */}
        <div className="hidden lg:flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 bg-blue-50 text-blue-700 border border-blue-200 rounded-md">
          <Calendar className="w-3.5 h-3.5" />
          <span>{t('common.currentTerm')}</span>
        </div>
      </div>
    </header>
  );
};
