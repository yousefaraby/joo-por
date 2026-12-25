import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiBriefcase, FiChevronDown, FiHome, FiMail, FiMoon, FiSun, FiUser } from 'react-icons/fi';
import { useTheme } from '../context/useTheme';
import { useContent, useLang } from '../context/useLang';
import { useActiveSection } from '../hooks/useActiveSection';
import { navLinks as baseLinks } from '../data/portfolio';
import './MobileTabBar.css';

const ids = baseLinks.map((l) => l.id);
// Sections without their own tab light up the tab they belong with
const tabFor = { home: 'home', about: 'about', experience: 'about', skills: 'about', projects: 'projects', events: 'projects', certifications: 'projects', contact: 'contact' };

const spring = { type: 'spring', stiffness: 380, damping: 34 };
const fade = { initial: { opacity: 0, filter: 'blur(4px)' }, animate: { opacity: 1, filter: 'blur(0px)' }, exit: { opacity: 0, filter: 'blur(4px)' }, transition: { duration: 0.18 } };

// Shrinks to a small pill while the page is scrolling and grows back once it settles.
function useScrollMinimize() {
  const [mini, setMini] = useState(false);
  const timer = useRef();

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      if (Math.abs(y - lastY) > 6 && y > 80) setMini(true);
      lastY = y;
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setMini(false), 900);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearTimeout(timer.current);
    };
  }, []);

  const expand = () => {
    clearTimeout(timer.current);
    setMini(false);
  };
  return [mini, expand];
}

// Phone navigation: a glass tab bar pinned to the bottom of the screen.
export default function MobileTabBar() {
  const section = useActiveSection(ids);
  const active = tabFor[section] ?? 'home';
  const [mini, expand] = useScrollMinimize();
  const { theme, toggleTheme } = useTheme();
  const { toggleLang } = useLang();
  const { ui, navLinks } = useContent();
  const t = ui.tabs;
  const sectionLabel = navLinks.find((l) => l.id === section)?.label ?? navLinks[0].label;

  const links = [
    { id: 'home', label: t.home, icon: FiHome },
    { id: 'about', label: t.about, icon: FiUser },
    { id: 'projects', label: t.work, icon: FiBriefcase },
    { id: 'contact', label: t.contact, icon: FiMail },
  ];

  return (
    <div className="tabbar-wrap">
      <motion.nav
        layout
        transition={spring}
        style={{ borderRadius: 999 }}
        className={`tabbar${mini ? ' is-mini' : ''}`}
        aria-label={t.nav}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {mini ? (
            <motion.button key="mini" type="button" className="tab-mini" onClick={expand} aria-label={t.nav} {...fade}>
              <span className="tab-mini-dot" aria-hidden="true" />
              <span className="tab-mini-label">{sectionLabel}</span>
              <FiChevronDown className="tab-mini-chevron" aria-hidden="true" />
            </motion.button>
          ) : (
            <motion.div key="full" className="tabbar-full" {...fade}>
              {links.map(({ id, label, icon: Icon }) => {
                const isActive = active === id;
                return (
                  <a key={id} href={`#${id}`} className={`tab${isActive ? ' is-active' : ''}`} aria-current={isActive ? 'true' : undefined}>
                    {isActive && (
                      <motion.span layoutId="tab-active" className="tab-pill" transition={spring} />
                    )}
                    <Icon className="tab-icon" aria-hidden="true" />
                    <span className="tab-label">{label}</span>
                  </a>
                );
              })}

              <button type="button" className="tab" onClick={toggleTheme} aria-label={theme === 'dark' ? ui.nav.toLight : ui.nav.toDark}>
                {theme === 'dark' ? <FiSun className="tab-icon" aria-hidden="true" /> : <FiMoon className="tab-icon" aria-hidden="true" />}
                <span className="tab-label">{theme === 'dark' ? t.light : t.dark}</span>
              </button>

              <button type="button" className="tab" onClick={toggleLang} aria-label={ui.nav.languageAria}>
                <span className="tab-icon tab-lang" aria-hidden="true">{ui.nav.language}</span>
                <span className="tab-label">{t.language}</span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </div>
  );
}
