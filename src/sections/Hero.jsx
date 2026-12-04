import { Link } from 'react-router-dom';
import PortfolioLink from '../components/PortfolioLink';
import { ArrowDownRight, ArrowUpRight, FileText } from 'lucide-react';
import { profile } from '../data/portfolio';
import { asset } from '../utils/asset';
import useTyping from '../hooks/useTyping';

export default function Hero() {
  const fullName = `${profile.name}.`;
  const typedName = useTyping(fullName);

  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="eyebrow">
          {profile.title} · {profile.location}
        </p>
        <h1 aria-label={`Hi, I'm ${fullName}`}>
          <span className="hero-greeting" aria-hidden="true">
            Hi, I'm{' '}
          </span>
          <span className="typing-name" aria-hidden="true">
            <span className="typing-placeholder">{fullName}</span>
            <span className="typing-text">
              {typedName}
              {typedName !== fullName && <span className="typing-cursor" />}
            </span>
          </span>
        </h1>
        <p className="intro">{profile.summary}</p>
        <div className="actions">
          <PortfolioLink className="primary" section="projects">
            View projects <ArrowDownRight size={18} />
          </PortfolioLink>
          <Link className="secondary" to="/resume">
            View Résumé <FileText size={18} />
          </Link>
          <PortfolioLink className="secondary" section="contact">
            Contact me <ArrowUpRight size={18} />
          </PortfolioLink>
        </div>
        <p className="availability">
          <span className="availability-dot" aria-hidden="true" />
          Open to new opportunities
        </p>
      </div>
      <div className="portrait">
        {profile.photo ? (
          <img src={asset(profile.photo)} alt={profile.name} />
        ) : (
          <span aria-label={`${profile.name} initials`}>ET.</span>
        )}
      </div>
    </section>
  );
}
