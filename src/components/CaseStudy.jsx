import {
  FiArrowLeft, FiArrowUpRight, FiCalendar, FiCheck, FiDatabase, FiEye, FiFlag, FiImage,
  FiLinkedin, FiMail, FiMessageCircle, FiSliders, FiUser,
} from 'react-icons/fi';
import { useContent, useLang } from '../context/useLang';
import { pathFor, readPath } from '../data/pages';
import { caseStudies, common } from '../data/caseStudies';
import Reveal from './motion/Reveal';
import { LangToggle, ThemeToggle } from './Toggles';
import './Navbar.css';
import './CaseStudy.css';

const icons = {
  admin: FiSliders,
  calendar: FiCalendar,
  chat: FiMessageCircle,
  database: FiDatabase,
  eye: FiEye,
  flag: FiFlag,
  image: FiImage,
  mail: FiMail,
  user: FiUser,
};
const { path } = readPath(window.location.pathname).page;

// Three columns joined by lines: what goes in, the part in the middle, and where it ends up
function CaseMap({ map }) {
  return (
    <section>
      <h2>{map.title}</h2>
      <p className="case-text">{map.text}</p>
      <Reveal className="case-map">
        <ul>{map.sources.map((s) => <li key={s} className="card">{s}</li>)}</ul>
        <span className="case-link" aria-hidden="true" />
        <div className="case-api">
          <h3>{map.hub[0]}</h3>
          <p>{map.hub[1]}</p>
          <ul>{map.hubParts.map((p) => <li key={p}><FiCheck aria-hidden="true" /> {p}</li>)}</ul>
        </div>
        <span className="case-link" aria-hidden="true" />
        <ul>
          {map.targets.map(([icon, s]) => {
            const Icon = icons[icon];
            return <li key={s} className="card"><Icon aria-hidden="true" /> {s}</li>;
          })}
        </ul>
      </Reveal>
      {map.note && <p className="case-text case-map-note">{map.note}</p>}
    </section>
  );
}

export default function CaseStudy() {
  const { lang } = useLang();
  const { projects, ui } = useContent();
  const project = projects.find((p) => p.caseStudy === path);
  const t = { ...common[lang], ...caseStudies[path][lang] };
  const home = pathFor('/', lang);

  return (
    <div className="case container">
      <header className="case-bar">
        <a href={`${home}#projects`} className="case-back"><FiArrowLeft aria-hidden="true" /> {t.back}</a>
        <div className="case-toggles">
          <LangToggle />
          <ThemeToggle />
        </div>
      </header>

      <main>
        <section className="case-hero">
          <div>
            <p className="case-eyebrow">{t.eyebrow}</p>
            <h1><span className="gradient-text">{t.title}</span></h1>
            <p className="case-lead">{t.lead}</p>
            <a href={project.demo} className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              {t.visit} <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <img src={project.image} alt={t.shotAlt} width="1280" height="659" />
        </section>

        <dl className="case-facts card">
          {t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>

        {t.sides && (
          <section>
            <h2>{t.sidesTitle}</h2>
            <p className="case-text">{t.sidesText}</p>
            <div className="case-sides">
              {t.sides.map((side) => {
                const Icon = icons[side.icon];
                return (
                  <Reveal key={side.name} className="case-side">
                    <Icon className="case-side-icon" aria-hidden="true" />
                    <h3>{side.name}</h3>
                    <p>{side.text}</p>
                    <ul>{side.items.map((item) => <li key={item}><FiCheck aria-hidden="true" /> {item}</li>)}</ul>
                  </Reveal>
                );
              })}
            </div>
          </section>
        )}

        <section>
          <h2>{t.needTitle}</h2>
          <ol className="case-needs" style={{ '--steps': t.needs.length }}>
            {t.needs.map(([name, text]) => (
              <Reveal as="li" key={name}><h3>{name}</h3><p>{text}</p></Reveal>
            ))}
          </ol>
        </section>

        {t.maps.map((map) => <CaseMap key={map.title} map={map} />)}

        <section>
          <h2>{t.builtTitle}</h2>
          <dl className="case-built">
            {t.built.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
        </section>

        <section>
          <h2>{t.screensTitle}</h2>
          <div className="case-screens">
            {t.screens.map((s) => (
              <figure key={s.image}>
                <img src={s.image} alt={s.alt} width="1518" height="782" loading="lazy" decoding="async" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="case-text">{t.screensNote}</p>
          {project.team && (
            <ul className="case-team" aria-label={ui.projects.team}>
              {project.team.map((m) => (
                <li key={m.url}>
                  <a href={m.url} className="card" target="_blank" rel="noopener noreferrer">
                    <FiLinkedin aria-hidden="true" /> <bdi>{m.name}</bdi> <small>{m.role}</small>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="case-cta card">
          <h2>{t.ctaTitle}</h2>
          <a href={`${home}#contact`} className="btn btn-primary">{t.cta} <FiArrowUpRight aria-hidden="true" /></a>
        </section>
      </main>
    </div>
  );
}
