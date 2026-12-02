import { Sun, Moon } from 'lucide-react';
export default function Navbar({ dark, setDark }) {
  return (
    <header>
      <nav className="nav">
        <a className="brand" href="#home">
          ET
          <span>.</span>
        </a>
        <div className="nav-links">
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Work</a>
          <a href="#contact">Contact</a>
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
