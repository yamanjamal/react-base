import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';
import { languagesUtility } from 'utils/languages';
import { ar, ch, en } from './langs';

// the translations
const resources = { en, ar, ch };

export type Languages = keyof typeof resources

export const languageDetector: any = {
  type: 'languageDetector',
  async: true,
  init: () => { },
  detect: (changeLanguage: (lng: Languages) => void) => {
    const lng = languagesUtility.getLang() as Languages;
    changeLanguage(lng);
  },
  cacheUserLanguage: (language: Languages) => {
    languagesUtility.storeLang(language);
  },
};

i18next.use(languageDetector).use(initReactI18next).init({
  resources,
  fallbackLng: 'en',
});

export default i18next;
