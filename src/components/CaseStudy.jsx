import { FiArrowLeft, FiArrowUpRight, FiCheck, FiDatabase, FiImage } from 'react-icons/fi';
import { useLang } from '../context/useLang';
import { pathFor } from '../data/pages';
import { elzukhrof } from '../data/elzukhrof';
import Reveal from './motion/Reveal';
import { LangToggle, ThemeToggle } from './Toggles';
import './Navbar.css';
import './CaseStudy.css';

const storeIcons = [FiDatabase, FiImage];

export default function CaseStudy() {
  const { lang } = useLang();
  const t = elzukhrof[lang];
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
            <a href="https://elzukhrof.com/" className="btn btn-primary" target="_blank" rel="noopener noreferrer">
              {t.visit} <FiArrowUpRight aria-hidden="true" />
            </a>
          </div>
          <img src="/projects/elzukhrof.webp" alt={t.shotAlt} width="1280" height="659" />
        </section>

        <dl className="case-facts card">
          {t.facts.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>

        <section>
          <h2>{t.needTitle}</h2>
          <ol className="case-needs">
            {t.needs.map(([name, text]) => (
              <Reveal as="li" key={name}><h3>{name}</h3><p>{text}</p></Reveal>
            ))}
          </ol>
        </section>

        <section>
          <h2>{t.mapTitle}</h2>
          <p className="case-text">{t.mapText}</p>
          <Reveal className="case-map">
            <ul>{t.clients.map((c) => <li key={c} className="card">{c}</li>)}</ul>
            <span className="case-link" aria-hidden="true" />
            <div className="case-api">
              <h3>{t.api[0]}</h3>
              <p>{t.api[1]}</p>
              <ul>{t.apiParts.map((p) => <li key={p}><FiCheck aria-hidden="true" /> {p}</li>)}</ul>
            </div>
            <span className="case-link" aria-hidden="true" />
            <ul>
              {t.stores.map((s, i) => {
                const Icon = storeIcons[i];
                return <li key={s} className="card"><Icon aria-hidden="true" /> {s}</li>;
              })}
            </ul>
          </Reveal>
        </section>

        <section>
          <h2>{t.decisionsTitle}</h2>
          <dl className="case-built">
            {t.decisions.map(([name, text]) => <div key={name}><dt>{name}</dt><dd>{text}</dd></div>)}
          </dl>
        </section>

        <section>
          <h2>{t.screensTitle}</h2>
          <div className="case-screens">
            {t.screens.map((s) => (
              <figure key={s.image}>
                <img src={s.image} alt={s.alt} width="1524" height="782" loading="lazy" decoding="async" />
                <figcaption>{s.caption}</figcaption>
              </figure>
            ))}
          </div>
          <p className="case-text">{t.screensNote}</p>
        </section>

        <section className="case-cta card">
          <h2>{t.ctaTitle}</h2>
          <a href={`${home}#contact`} className="btn btn-primary">{t.cta} <FiArrowUpRight aria-hidden="true" /></a>
        </section>
      </main>
    </div>
  );
}
