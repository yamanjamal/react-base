import { Languages } from "i18n/i18nextConfig";

export const languagesUtility = {
  storeLang: (lang: Languages) => {
    return localStorage.setItem('lang', lang);
  },

  getLang: () => {
    const lang = localStorage.getItem('lang');
    return lang;
  }
};
