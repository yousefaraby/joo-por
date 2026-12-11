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
          eyebrow="About Me"
          title="From idea to production"
          highlight="production"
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
                I’m Yousef, a Computer Science student and <span className="gradient-text">backend developer who builds web systems for real clients.</span>
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="about-text">
                Right now I work as an Odoo developer at Integration Technology, building custom modules and business workflows with Python and PostgreSQL. With Tricore Web Solutions, I built the complete backend for El Zukhrof in Node.js and Express, and I build React frontends when a project needs one.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="about-text">
                I study Computer Science at Akhbar El Youm Academy, where I’ve also taught Python fundamentals to other students. Outside of that, I completed NVIDIA DLI’s Generative AI program at ITI and use n8n to automate everyday workflows.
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
