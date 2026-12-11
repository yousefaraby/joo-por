import { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FiArrowUpRight, FiDownload } from 'react-icons/fi';
import Magnetic from './motion/Magnetic';
import { useContent } from '../context/useLang';
import portrait from '../assets/yousef-cutout.webp';
import portraitSmall from '../assets/yousef-cutout-480.webp';
import blob from '../assets/hero-blob.webp';
import './Hero.css';

const ease = [0.22, 1, 0.36, 1];

function AnimatedName({ text, className, delay = 0 }) {
  // Arabic letters join, so animate the whole word instead of splitting it into characters
  if (/[\u0600-\u06FF]/.test(text)) {
    return (
      <span className={`name-line ${className ?? ''}`} aria-hidden="true">
        <span className="char-mask">
          <motion.span
            className="char word"
            initial={{ y: '115%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 0.9, delay, ease }}
          >
            {text}
          </motion.span>
        </span>
      </span>
    );
  }
  return (
    <span className={`name-line ${className ?? ''}`} aria-hidden="true">
      {text.split('').map((ch, i) => (
        <span className="char-mask" key={i}>
          <motion.span
            className="char"
            initial={{ y: '115%', rotate: 8 }}
            animate={{ y: '0%', rotate: 0 }}
            transition={{ duration: 0.9, delay: delay + i * 0.045, ease }}
          >
            {ch}
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function Hero() {
  const { featuredStack, profile, socials, ui } = useContent();
  const t = ui.hero;
  const sectionRef = useRef(null);

  // Normalised mouse position (-0.5 … 0.5) for parallax, + pixel position for spotlight
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const smx = useSpring(mx, { stiffness: 60, damping: 18 });
  const smy = useSpring(my, { stiffness: 60, damping: 18 });
  const px = useMotionValue(-1000);
  const py = useMotionValue(-1000);
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${px}px ${py}px, var(--blob-1), transparent 70%)`;

  // Portrait and shape drift apart a little with the mouse, for depth
  const portraitX = useTransform(smx, (v) => v * -14);
  const portraitY = useTransform(smy, (v) => v * -8);
  const blobX = useTransform(smx, (v) => v * 26);
  const blobY = useTransform(smy, (v) => v * 18);

  // Content fades as you scroll past the hero (no drift, so the buttons never slide under the next section)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ['start start', 'end start'] });
  const contentOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = sectionRef.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5);
    my.set((e.clientY - r.top) / r.height - 0.5);
    px.set(e.clientX - r.left);
    py.set(e.clientY - r.top);
  };

  return (
    <section id="home" className="hero" ref={sectionRef} onPointerMove={onPointerMove}>
      <motion.div className="hero-spotlight" style={{ background: spotlight }} aria-hidden="true" />
      <div className="hero-glow glow-left" aria-hidden="true" />
      <div className="hero-glow glow-right" aria-hidden="true" />

      <motion.div className="hero-stage container" style={{ opacity: contentOpacity }}>
        <motion.a
          className="hero-badge"
          href={profile.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={t.badgeAria}
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease }}
        >
          <span className="badge-status">
            <span className="pulse-dot" aria-hidden="true" />
            <span className="neon" dir="ltr">
              O<span className="neon-flicker">P</span>EN
            </span>
          </span>
          <span className="badge-text">
            {t.badge}
            <span className="badge-shine" aria-hidden="true" />
          </span>
          <span className="badge-go" aria-hidden="true"><FiArrowUpRight /></span>
        </motion.a>

        <div className="hero-layout">
          {/* Left: who I am */}
          <div className="hero-side hero-left">
            <motion.p
              className="hero-hello"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease }}
            >
              {t.hello}
            </motion.p>

            <h1 className="hero-title">
              <span className="sr-only">
                {profile.firstName} {profile.lastName}
              </span>
              <AnimatedName text={profile.firstName} delay={0.2} />
              <AnimatedName text={profile.lastName} delay={0.45} className="is-gradient" />
            </h1>

            <motion.p
              className="hero-role"
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.9, ease }}
            >
              {profile.role}
            </motion.p>
          </div>

          {/* Centre: portrait on the green shape */}
          <motion.div
            className="hero-visual"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease }}
          >
            <motion.img
              className="hero-blob"
              src={blob}
              alt=""
              aria-hidden="true"
              width="695"
              height="584"
              style={{ x: blobX, y: blobY }}
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2, delay: 0.35, ease }}
            />
            <motion.img
              className="hero-portrait"
              src={portrait}
              srcSet={`${portraitSmall} 480w, ${portrait} 686w`}
              sizes="(max-width: 960px) 80vw, 460px"
              alt={`${profile.firstName} ${profile.lastName}`}
              fetchPriority="high"
              width="686"
              height="1149"
              style={{ x: portraitX, y: portraitY }}
            />

            <motion.div
              className="hero-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.1, ease }}
            >
              <Magnetic>
                <a href="#projects" className="btn hero-btn-light">
                  {t.viewWork} <FiArrowUpRight />
                </a>
              </Magnetic>
              <Magnetic>
                <a href="#contact" className="btn hero-btn-dark">
                  {t.contactMe}
                </a>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Right: what I do */}
          <motion.div
            className="hero-side hero-right"
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.95, ease }}
          >
            <p className="hero-desc">{profile.intro}</p>

            <ul className="hero-stack">
              {featuredStack.map(({ name, icon: Icon, color }) => (
                <li key={name}>
                  <Icon style={{ color }} aria-hidden="true" />
                  {name}
                </li>
              ))}
            </ul>

            <div className="hero-meta">
              <div className="hero-socials">
                {socials.map(({ label, href, icon: Icon }) => (
                  <motion.a key={label} href={href} className="icon-btn" aria-label={label}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} whileHover={{ y: -4 }}>
                    <Icon />
                  </motion.a>
                ))}
              </div>
              <a href={profile.resume} className="hero-resume" download>
                {t.resume} <FiDownload aria-hidden="true" />
              </a>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
