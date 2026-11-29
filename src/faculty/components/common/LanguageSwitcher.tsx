import React from 'react';
import { Globe } from 'lucide-react';
import { useTranslation } from '../../context/LanguageContext';

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage } = useTranslation();

  return (
    <button
      type="button"
      onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition-colors cursor-pointer"
      title={language === 'en' ? 'التبديل إلى العربية' : 'Switch to English'}
    >
      <Globe className="w-3.5 h-3.5 text-slate-500" />
      <span>{language === 'en' ? 'العربية' : 'EN'}</span>
    </button>
  );
};

