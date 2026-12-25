import { MotionConfig } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { LangProvider } from './context/LangContext';
import Background from './components/Background';
import ScrollProgress from './components/ScrollProgress';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import TechMarquee from './components/TechMarquee';
import About from './components/About';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Events from './components/Events';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import MobileTabBar from './components/MobileTabBar';
import { certifications } from './data/portfolio';

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
      {/* Honour the OS "reduce motion" setting for every Framer Motion animation */}
      <MotionConfig reducedMotion="user">
        <Background />
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <TechMarquee />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Events />
          {certifications.length > 0 && <Certifications />}
          <Contact />
        </main>
        <Footer />
        <BackToTop />
        <MobileTabBar />
      </MotionConfig>
      </LangProvider>
    </ThemeProvider>
  );
}
