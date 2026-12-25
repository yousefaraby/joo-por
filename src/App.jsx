import { lazy, Suspense, useEffect } from 'react';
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
import { readPath } from './data/pages';

const CaseStudy = lazy(() => import('./components/CaseStudy'));
const { page } = readPath(window.location.pathname);

function Home() {
  // links from other pages (/#projects) arrive before the sections exist, so jump once they do
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <>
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
      <MobileTabBar />
    </>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
      {/* Honour the OS "reduce motion" setting for every Framer Motion animation */}
      <MotionConfig reducedMotion="user">
        <Background />
        <ScrollProgress />
        {page.path === '/' ? <Home /> : <Suspense fallback={null}><CaseStudy /></Suspense>}
        <BackToTop />
      </MotionConfig>
      </LangProvider>
    </ThemeProvider>
  );
}
