import { lazy, Suspense, useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import PortfolioLink from './components/PortfolioLink';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Education from './sections/Education';
import Contact from './sections/Contact';
import useTheme from './hooks/useTheme';

const Resume = lazy(() => import('./sections/Resume'));

function Portfolio({ dark, setDark }) {
  const { hash, pathname, key } = useLocation();

  useEffect(() => {
    const target = document.getElementById(hash ? hash.slice(1) : pathname.slice(1));
    if (target) {
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  }, [hash, pathname, key]);

  return (
    <>
      <PortfolioLink className="skip" section="main">
        Skip to content
      </PortfolioLink>
      <Navbar dark={dark} setDark={setDark} />
      <main id="main" tabIndex={-1}>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default function App() {
  const [dark, setDark] = useTheme();

  return (
    <HashRouter>
      <Suspense fallback={<main role="status">Loading résumé…</main>}>
        <Routes>
          <Route path="/resume" element={<Resume />} />
          <Route path="*" element={<Portfolio dark={dark} setDark={setDark} />} />
        </Routes>
      </Suspense>
    </HashRouter>
  );
}
