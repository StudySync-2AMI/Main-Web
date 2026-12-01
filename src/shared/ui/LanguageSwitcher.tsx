import React, { useState, useRef, useEffect } from 'react';
import { AppLanguage, useSharedLanguage } from '../LanguageContext';
import { ChevronDown, Check } from 'lucide-react';

const LANGUAGES: { code: AppLanguage; labelKey: string; flag: string }[] = [
  { code: 'en', labelKey: 'ui.shared_ui_LanguageSwitcher.lang_en', flag: '🇬🇧' },
  { code: 'ar', labelKey: 'ui.shared_ui_LanguageSwitcher.lang_ar', flag: '🇪🇬' },
];

export const LanguageSwitcher: React.FC = () => {
  const { language, setLanguage, t } = useSharedLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const currentLang = LANGUAGES.find((l) => l.code === language) || LANGUAGES[0];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-bold transition-all border border-slate-200 cursor-pointer"
        title={t('ui.shared_ui_LanguageSwitcher.change_language')}
      >
        <span className="text-sm">{currentLang.flag}</span>
        <span>{t(currentLang.labelKey)}</span>
        <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
      </button>

      {isOpen && (
        <div className="absolute right-0 rtl:left-0 rtl:right-auto mt-2 w-40 bg-white border border-slate-200 rounded-2xl shadow-xl py-1.5 z-50">
          <div className="px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 mb-1">
            {t('ui.shared_ui_LanguageSwitcher.language_label')}
          </div>
          {LANGUAGES.map((lang) => (
            <button
              key={lang.code}
              type="button"
              onClick={() => {
                setLanguage(lang.code);
                setIsOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 text-xs font-semibold hover:bg-slate-50 transition-colors cursor-pointer ${
                language === lang.code ? 'text-blue-700 bg-blue-50/50' : 'text-slate-700'
              }`}
            >
              <span className="flex items-center gap-2">
                <span>{lang.flag}</span>
                <span>{t(lang.labelKey)}</span>
              </span>
              {language === lang.code && <Check className="w-3.5 h-3.5 text-blue-600" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

