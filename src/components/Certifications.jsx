import { useRef, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { FiArrowUpRight, FiLinkedin, FiMaximize2 } from 'react-icons/fi';
import SectionHeading from './motion/SectionHeading';
import CertLightbox from './CertLightbox';
import { useContent } from '../context/useLang';
import './Certifications.css';


function CertCardItem({ cert, side, onOpenLightbox, galleryIndex }) {
  const Icon = cert.icon;
  const [mediaView, setMediaView] = useState('image');
  const t = useContent().ui.certs;

  return (
    <li className={`timeline-item ${side}`}>
      <motion.span
        className="timeline-node"
        style={{ '--cert-color': cert.color }}
        initial={{ scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, margin: '-30% 0px -30% 0px' }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        aria-hidden="true"
      />
      <motion.article
        className="cert-card card"
        initial={{ opacity: 0, x: side === 'left' ? -50 : 50, rotate: side === 'left' ? -2 : 2 }}
        whileInView={{ opacity: 1, x: 0, rotate: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        whileHover={{ y: -6 }}
      >
        {cert.embedUrl && cert.image && (
          <div className="cert-media-switcher">
            <button
              type="button"
              className={`cert-media-tab ${mediaView === 'image' ? 'is-active' : ''}`}
              onClick={() => setMediaView('image')}
            >
              {t.imageTab}
            </button>
            <button
              type="button"
              className={`cert-media-tab ${mediaView === 'embed' ? 'is-active' : ''}`}
              onClick={() => setMediaView('embed')}
            >
              <FiLinkedin /> {t.embedTab}
            </button>
          </div>
        )}

        {cert.embedUrl && mediaView === 'embed' ? (
          <div className="cert-embed-wrap">
            <iframe
              src={cert.embedUrl}
              height="630"
              width="504"
              frameBorder="0"
              allowFullScreen=""
              title={t.postTitle(cert.title)}
              className="cert-embed-iframe"
            />
          </div>
        ) : (
          cert.image && (
            <button
              type="button"
              className="cert-thumb"
              onClick={() => onOpenLightbox(galleryIndex)}
              aria-label={t.viewAria(cert.title)}
            >
              <img src={cert.image} alt="" loading="lazy" decoding="async" />
              <span className="cert-thumb-overlay" aria-hidden="true">
                <span className="cert-thumb-pill">
                  <FiMaximize2 /> {t.viewFull}
                </span>
              </span>
            </button>
          )
        )}

        <div className="cert-top">
          <span className="cert-icon" style={{ background: cert.color }}>
            <Icon />
          </span>
          <div className="cert-meta">
            <span className="cert-issuer">{cert.issuer}</span>
            {cert.date ? (
              <time className="cert-date">{cert.date}</time>
            ) : (
              <span className="cert-date">{cert.role}</span>
            )}
          </div>
        </div>
        <h3 className="cert-title">{cert.title}</h3>
        {cert.description && <p className="cert-desc">{cert.description}</p>}
        <ul className="cert-skills">
          {cert.skills.map((s) => (
            <li key={s}>{s}</li>
          ))}
        </ul>
        <div className="cert-actions">
          {cert.image && (
            <button type="button" className="cert-link" onClick={() => onOpenLightbox(galleryIndex)}>
              {t.viewCert} <FiArrowUpRight />
            </button>
          )}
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
      </motion.article>
    </li>
  );
}

export default function Certifications() {
  const { certifications, ui } = useContent();
  const t = ui.certs;
  // certificates that have an image can be browsed in the viewer
  const gallery = certifications.filter((c) => c.image);
  const listRef = useRef(null);
  const [viewing, setViewing] = useState(null);
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 75%', 'end 60%'] });
  const lineScale = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <section id="certifications" className="section certs">
      <div className="container">
        <SectionHeading
          index="05"
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
          subtitle={t.subtitle}
          align="center"
        />

        <div className="timeline" ref={listRef}>
          <div className="timeline-track" aria-hidden="true">
            <motion.div className="timeline-fill" style={{ scaleY: lineScale }} />
          </div>

          <ol className="timeline-list">
            {certifications.map((cert, i) => {
              const side = i % 2 === 0 ? 'left' : 'right';
              return (
                <CertCardItem
                  key={cert.image ?? i}
                  cert={cert}
                  side={side}
                  onOpenLightbox={setViewing}
                  galleryIndex={gallery.indexOf(cert)}
                />
              );
            })}
          </ol>
        </div>
      </div>

      <CertLightbox items={gallery} index={viewing} onChange={setViewing} onClose={() => setViewing(null)} />
    </section>
  );
}
