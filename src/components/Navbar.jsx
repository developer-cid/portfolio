import PortfolioLink from './PortfolioLink';
import { Sun, Moon } from 'lucide-react';
export default function Navbar({ dark, setDark }) {
  return (
    <header>
      <nav className="nav">
        <PortfolioLink className="brand" section="home">
          ET
          <span>.</span>
        </PortfolioLink>
        <div className="nav-links">
          <PortfolioLink section="skills">Skills</PortfolioLink>
          <PortfolioLink section="experience">Experience</PortfolioLink>
          <PortfolioLink section="projects">Work</PortfolioLink>
          <PortfolioLink section="contact">Contact</PortfolioLink>
        </div>
        <button
          className="theme"
          onClick={() => setDark(!dark)}
          aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {dark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </nav>
    </header>
  );
}
