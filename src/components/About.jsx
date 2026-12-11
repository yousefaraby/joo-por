import { motion } from 'framer-motion';
import portrait from '../assets/yousef-about.webp';
import { featuredStack } from '../data/portfolio';
import SectionHeading from './motion/SectionHeading';
import Reveal from './motion/Reveal';
import TiltCard from './motion/TiltCard';
import './About.css';

export default function About() {
  return (
    <section id="about" className="section about">
      <div className="container">
        <SectionHeading
          index="01"
          eyebrow="About me"
          title="Building systems that help businesses scale"
          highlight="scale"
        />
        <div className="about-grid">
          <Reveal direction="right" className="about-photo-wrap">
            <TiltCard className="about-photo">
              <img src={portrait} alt="Yousef Elaraby" loading="lazy" width="960" height="1280" />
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
                I build websites and systems designed to <span className="gradient-text">help businesses scale, streamline operations, and manage with ease.</span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="about-text">
                Technology should solve real business challenges. I specialize in developing end-to-end web applications and robust backend architectures that simplify day-to-day management, connect administrative dashboards, and eliminate operational bottlenecks.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="about-text">
                From relational database engineering in PostgreSQL to secure API routing, workflow automation with n8n, and integrating smart AI models, I focus on delivering clean, dependable software that empowers companies to grow smoothly.
              </p>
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
