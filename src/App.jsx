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

export default function App() {
  const [dark, setDark] = useTheme();

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <Navbar dark={dark} setDark={setDark} />

      <main id="main">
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
