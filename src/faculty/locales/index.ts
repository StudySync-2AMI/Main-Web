import en from './en.json';
import ar from './ar.json';

export type SupportedLanguage = 'en' | 'ar';

export const resources: Record<SupportedLanguage, typeof en> = {
  en,
  ar,
};

