import { useEffect, useState } from 'react';
import { LangContext } from './useLang';

const getInitialLang = () => {
  if (typeof document === 'undefined') return 'en';
  // index.html applies the saved language before paint; default is English
  return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
};

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    document.title = lang === 'ar' ? 'يوسف العربي | مطوّر Backend و Full-Stack' : 'Yousef Elaraby | Backend Developer';
    try {
      localStorage.setItem('lang', lang);
    } catch {
      /* storage unavailable */
    }
  }, [lang]);

  const toggleLang = () => setLang((prev) => (prev === 'ar' ? 'en' : 'ar'));

  return <LangContext.Provider value={{ lang, toggleLang }}>{children}</LangContext.Provider>;
};
