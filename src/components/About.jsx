import { motion } from 'framer-motion';
import { LuGraduationCap } from 'react-icons/lu';
import portrait from '../assets/yousef-about.webp';
import { useContent } from '../context/useLang';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';
import TiltCard from './motion/TiltCard';
import './About.css';

export default function About() {
  const { featuredStack, profile, ui } = useContent();
  const t = ui.about;
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow={t.eyebrow}
          title={t.title}
          highlight={t.highlight}
        />
        <div className="about-grid">
          <Reveal direction="right" className="about-photo-wrap">
            <TiltCard className="about-photo">
              <img src={portrait} alt={`${profile.firstName} ${profile.lastName}`} loading="lazy" width="960" height="1280" />
            </TiltCard>
            <motion.div
              className="photo-deco"
              aria-hidden="true"
              animate={{ rotate: 360 }}
              transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
            />
          </Reveal>
          <div className="about-copy">
            <Reveal>
              <p className="about-lead">
                {t.leadStart}<span className="gradient-text">{t.leadHighlight}</span>
              </p>
            </Reveal>
            {t.paragraphs.map((text, i) => (
              <Reveal key={i} delay={0.1 + i * 0.05}>
                <p className="about-text">{text}</p>
              </Reveal>
            ))}
            <Reveal delay={0.15} className="about-edu card">
              <span className="about-edu-icon" aria-hidden="true"><LuGraduationCap /></span>
              <div>
                <p className="about-edu-label">{t.education.label}</p>
                <h3>{t.education.degree}</h3>
                <p>{t.education.school}</p>
              </div>
              <p className="about-edu-when">
                <strong>{t.education.period}</strong>
                <span>{t.education.status}</span>
              </p>
              <dl className="about-langs">
                <dt>{t.languages.label}</dt>
                {t.languages.items.map(([name, level]) => (
                  <dd key={name}>{name} <small>{level}</small></dd>
                ))}
              </dl>
            </Reveal>
            <div className="about-highlights">
              {featuredStack.map(({ icon: Icon, name, color, desc }, index) => (
                <Reveal key={name} delay={0.15 + index * 0.1} className="about-highlight card">
                  <Icon style={{ color }} aria-hidden="true" />
                  <h3>{name}</h3>
                  <p>{desc}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
