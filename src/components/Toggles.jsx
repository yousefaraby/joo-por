import { AnimatePresence, motion } from 'framer-motion';
import { FiMoon, FiSun } from 'react-icons/fi';
import { useTheme } from '../context/useTheme';
import { useContent, useLang } from '../context/useLang';

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const t = useContent().ui.nav;
  const label = theme === 'dark' ? t.toLight : t.toDark;
  return (
    <motion.button type="button" className="island-icon" onClick={toggleTheme} aria-label={label} title={label} whileTap={{ scale: 0.85 }}>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={theme}
          initial={{ rotate: -90, scale: 0, opacity: 0 }}
          animate={{ rotate: 0, scale: 1, opacity: 1 }}
          exit={{ rotate: 90, scale: 0, opacity: 0 }}
          transition={{ duration: 0.25 }}
          style={{ display: 'grid' }}
        >
          {theme === 'dark' ? <FiSun /> : <FiMoon />}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}

export function LangToggle() {
  const { lang, toggleLang } = useLang();
  const t = useContent().ui.nav;
  return (
    <motion.button
      type="button"
      className="island-icon lang-toggle"
      onClick={toggleLang}
      aria-label={t.languageAria}
      title={t.languageAria}
      lang={lang === 'ar' ? 'en' : 'ar'}
      whileTap={{ scale: 0.85 }}
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={lang}
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -10, opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          {t.language}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
