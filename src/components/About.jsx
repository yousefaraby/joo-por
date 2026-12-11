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
                I’m Yousef, a developer from Egypt who <span className="gradient-text">builds web systems for real clients</span> through Tricore Web Solutions.
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="about-text">
                Most of my work is on the backend: designing the database, writing the API, and handling auth and file uploads so the people running a business can manage it from one dashboard. I also build the React frontends that sit on top.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="about-text">
                Outside client work, I’ve taught Python fundamentals to beginners at DSC Akhbar El-youm Academy, completed NVIDIA DLI’s Generative AI program at ITI, and use n8n to automate everyday workflows.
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
