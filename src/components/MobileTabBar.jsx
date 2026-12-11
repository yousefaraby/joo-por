import { motion } from 'framer-motion';
import { FiBriefcase, FiHome, FiMail, FiMoon, FiSun, FiUser } from 'react-icons/fi';
import { useTheme } from '../context/useTheme';
import { useContent, useLang } from '../context/useLang';
import { useActiveSection } from '../hooks/useActiveSection';
import { navLinks } from '../data/portfolio';
import './MobileTabBar.css';

const ids = navLinks.map((l) => l.id);
// Sections without their own tab light up the tab they belong with
const tabFor = { home: 'home', about: 'about', experience: 'about', skills: 'about', projects: 'projects', certifications: 'projects', contact: 'contact' };

// Phone navigation: a frosted-glass tab bar pinned to the bottom of the screen.
export default function MobileTabBar() {
  const active = tabFor[useActiveSection(ids)] ?? 'home';
  const { theme, toggleTheme } = useTheme();
  const { toggleLang } = useLang();
  const { ui } = useContent();
  const t = ui.tabs;

  const links = [
    { id: 'home', label: t.home, icon: FiHome },
    { id: 'about', label: t.about, icon: FiUser },
    { id: 'projects', label: t.work, icon: FiBriefcase },
    { id: 'contact', label: t.contact, icon: FiMail },
  ];

  return (
    <nav className="tabbar" aria-label={t.nav}>
      {links.map(({ id, label, icon: Icon }) => {
        const isActive = active === id;
        return (
          <a key={id} href={`#${id}`} className={`tab${isActive ? ' is-active' : ''}`} aria-current={isActive ? 'true' : undefined}>
            {isActive && (
              <motion.span layoutId="tab-active" className="tab-pill" transition={{ type: 'spring', stiffness: 420, damping: 36 }} />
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
    </nav>
  );
}
