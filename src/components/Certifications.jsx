import { useState } from 'react';
import { FiArrowUpRight, FiChevronDown } from 'react-icons/fi';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';
import CertLightbox from './CertLightbox';
import { useContent } from '../context/useLang';
import './Certifications.css';

function CertCard({ cert, onOpen }) {
  const t = useContent().ui.certs;
  const Icon = cert.icon;
  return (
    <article className="cert-card card">
      {cert.image && (
        <button type="button" className="cert-thumb" onClick={onOpen} aria-label={t.viewAria(cert.title)}>
          <img src={cert.image} alt="" loading="lazy" decoding="async" />
        </button>
      )}
      <div className="cert-body">
        <p className="cert-issuer">
          <span className="cert-icon" style={{ background: cert.color }}><Icon aria-hidden="true" /></span>
          {cert.issuer}
        </p>
        <h3 className="cert-title">{cert.title}</h3>
        <p className="cert-role">{cert.role}</p>
        <div className="cert-actions">
          {cert.url && (
            <a href={cert.url} className="cert-link" target="_blank" rel="noopener noreferrer">
              {t.verify} <FiArrowUpRight />
            </a>
          )}
          {cert.linkedinUrl && (
            <a href={cert.linkedinUrl} className="cert-link" target="_blank" rel="noopener noreferrer">
              {t.linkedinPost} <FiArrowUpRight />
            </a>
          )}
          {cert.project && (
            <a href={cert.project.url} className="cert-link" target="_blank" rel="noopener noreferrer">
              {t.open(cert.project.name)} <FiArrowUpRight />
            </a>
          )}
        </div>
      </div>
      <details className="cert-details">
        <summary>{t.details} <FiChevronDown aria-hidden="true" /></summary>
        <p>{cert.description}</p>
        <ul className="cert-skills">
          {cert.skills.map((s) => <li key={s}>{s}</li>)}
        </ul>
      </details>
    </article>
  );
}

export default function Certifications() {
  const { certifications, ui } = useContent();
  const t = ui.certs;
  // certificates that have an image can be browsed in the viewer
  const gallery = certifications.filter((c) => c.image);
  const [viewing, setViewing] = useState(null);

  return (
    <section id="certifications" className="section certs">
      <div className="container">
        <SectionHeading index="06" eyebrow={t.eyebrow} title={t.title} highlight={t.highlight} subtitle={t.subtitle} />
        <div className="certs-grid">
          {certifications.map((cert, i) => (
            <Reveal key={cert.image ?? i} delay={(i % 2) * 0.1}>
              <CertCard cert={cert} onOpen={() => setViewing(gallery.indexOf(cert))} />
            </Reveal>
          ))}
        </div>
      </div>
      <CertLightbox items={gallery} index={viewing} onChange={setViewing} onClose={() => setViewing(null)} />
    </section>
  );
}
