import React, { createContext, useContext, useState, useEffect } from 'react';

export type AppLanguage = 'en' | 'ar';

interface LanguageContextValue {
  language: AppLanguage;
  dir: 'ltr' | 'rtl';
  setLanguage: (lang: AppLanguage) => void;
}

const SharedLanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const SharedLanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem('studysync_lang');
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  });

  const dir: 'ltr' | 'rtl' = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    localStorage.setItem('studysync_lang', language);
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
  }, [language, dir]);

  return (
    <SharedLanguageContext.Provider value={{ language, dir, setLanguage: setLanguageState }}>
      {children}
    </SharedLanguageContext.Provider>
  );
};

export const useSharedLanguage = () => {
  const ctx = useContext(SharedLanguageContext);
  if (!ctx) throw new Error('useSharedLanguage must be used within SharedLanguageProvider');
  return ctx;
};

