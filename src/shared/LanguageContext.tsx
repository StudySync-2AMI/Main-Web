import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PageLoader } from './ui/PageLoader';

export type AppLanguage = 'en' | 'ar';
export type PortalScope = 'campus' | 'sis' | 'faculty';

const LOCALE_CACHE: Partial<Record<AppLanguage, Record<string, any>>> = {};

async function loadLocale(lang: AppLanguage): Promise<Record<string, any>> {
  if (!import.meta.env.DEV && LOCALE_CACHE[lang]) return LOCALE_CACHE[lang]!;
  const mod =
    lang === 'ar'
      ? await import('./locales/ar.json')
      : await import('./locales/en.json');
  LOCALE_CACHE[lang] = mod.default;
  return mod.default;
}

function resolvePath(obj: any, keys: string[]): string | undefined {
  let current = obj;
  for (const key of keys) {
    if (current && typeof current === 'object' && key in current) {
      current = current[key];
    } else {
      return undefined;
    }
  }
  return typeof current === 'string' ? current : undefined;
}

interface LanguageContextValue {
  language: AppLanguage;
  dir: 'ltr' | 'rtl';
  setLanguage: (lang: AppLanguage) => void;
  t: (path: string, fallbackOrVars?: string | Record<string, string | number>) => string;
}

const SharedLanguageContext = createContext<LanguageContextValue | undefined>(undefined);

export const SharedLanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<AppLanguage>(() => {
    const saved = localStorage.getItem('studysync_lang');
    return saved === 'ar' || saved === 'en' ? saved : 'en';
  });
  const [dict, setDict] = useState<Record<string, any> | null>(
    () => LOCALE_CACHE[language] ?? null
  );

  const dir: 'ltr' | 'rtl' = language === 'ar' ? 'rtl' : 'ltr';

  useEffect(() => {
    let cancelled = false;
    loadLocale(language).then((loaded) => {
      if (!cancelled) setDict(loaded);
    });

    if (import.meta.hot) {
      import.meta.hot.accept(['./locales/en.json', './locales/ar.json'], (mods) => {
        const [enMod, arMod] = mods || [];
        if (enMod?.default) LOCALE_CACHE.en = enMod.default;
        if (arMod?.default) LOCALE_CACHE.ar = arMod.default;
        if (LOCALE_CACHE[language]) {
          setDict({ ...LOCALE_CACHE[language]! });
        }
      });
    }

    return () => {
      cancelled = true;
    };
  }, [language]);

  const setLanguage = useCallback((next: AppLanguage) => {
    loadLocale(next).then((loaded) => {
      LOCALE_CACHE[next] = loaded;
      setDict(loaded);
      setLanguageState(next);
    });
  }, []);

  useEffect(() => {
    localStorage.setItem('studysync_lang', language);
    document.documentElement.lang = language;
    document.documentElement.dir = dir;
    if (dir === 'rtl') {
      document.body.classList.add('font-arabic');
      document.body.classList.remove('font-sans');
    } else {
      document.body.classList.add('font-sans');
      document.body.classList.remove('font-arabic');
    }
  }, [language, dir]);

  const interpolate = (
    val: string,
    fallbackOrVars?: string | Record<string, string | number>
  ) => {
    if (fallbackOrVars && typeof fallbackOrVars === 'object') {
      let out = val;
      for (const [k, v] of Object.entries(fallbackOrVars)) {
        out = out.replace(new RegExp(`\\{\\{${k}\\}\\}`, 'g'), String(v));
      }
      return out;
    }
    return val;
  };

  const t = useCallback(
    (path: string, fallbackOrVars?: string | Record<string, string | number>): string => {
      const keys = path.split('.');
      const val =
        resolvePath(dict, keys) ??
        resolvePath(LOCALE_CACHE.en, keys) ??
        (typeof fallbackOrVars === 'string' ? fallbackOrVars : path);
      return interpolate(val, fallbackOrVars);
    },
    [dict]
  );

  if (!dict) return <PageLoader />;

  return (
    <SharedLanguageContext.Provider value={{ language, dir, setLanguage, t }}>
      {children}
    </SharedLanguageContext.Provider>
  );
};

export const useOptionalSharedLanguage = () => useContext(SharedLanguageContext);

export const useSharedLanguage = () => {
  const ctx = useContext(SharedLanguageContext);
  if (!ctx) throw new Error('useSharedLanguage must be used within SharedLanguageProvider');
  return ctx;
};

export const useTranslation = (scope?: PortalScope) => {
  const { language, dir, setLanguage, t: baseT } = useSharedLanguage();

  const t = (
    path: string,
    fallbackOrVars?: string | Record<string, string | number>
  ): string => {
    if (scope) {
      const activeDict = LOCALE_CACHE[language];
      const keys = path.split('.');
      const scopedMatch =
        resolvePath(activeDict?.[scope], keys) ??
        resolvePath(LOCALE_CACHE.en?.[scope], keys);
      if (scopedMatch !== undefined) {
        if (fallbackOrVars && typeof fallbackOrVars === 'object') {
          let out = scopedMatch;
          for (const [k, v] of Object.entries(fallbackOrVars)) {
            out = out.replace(new RegExp(`\\{\\{${k}\\}\\}`, 'g'), String(v));
          }
          return out;
        }
        return scopedMatch;
      }
    }
    return baseT(path, fallbackOrVars);
  };

  return { language, dir, setLanguage, t };
};
