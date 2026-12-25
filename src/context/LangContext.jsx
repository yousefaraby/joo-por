import { useEffect, useState } from 'react';
import { LangContext } from './useLang';
import { pathFor, readPath } from '../data/pages';

const getInitialLang = () => {
  if (typeof document === 'undefined') return 'en';
  // index.html applies the language (from the address or the saved choice) before paint; default is English
  return document.documentElement.getAttribute('lang') === 'ar' ? 'ar' : 'en';
};

export const LangProvider = ({ children }) => {
  const [lang, setLang] = useState(getInitialLang);

  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute('lang', lang);
    root.setAttribute('dir', lang === 'ar' ? 'rtl' : 'ltr');
    const { page, lang: addressLang } = readPath(window.location.pathname);
    document.title = page[lang].title;
    // keep the address in the language on screen, so a copied link opens the same page
    if (addressLang !== lang) {
      window.history.replaceState(null, '', pathFor(page.path, lang) + window.location.search + window.location.hash);
    }
  }, [lang]);

  const toggleLang = () => {
    const next = lang === 'ar' ? 'en' : 'ar';
    setLang(next);
    try {
      localStorage.setItem('lang', next);
    } catch {
      /* storage unavailable */
    }
  };

  return <LangContext.Provider value={{ lang, toggleLang }}>{children}</LangContext.Provider>;
};
