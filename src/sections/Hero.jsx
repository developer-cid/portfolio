import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';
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
          <a className="primary" href="#projects">
            View projects <ArrowDownRight size={18} />
          </a>
          {profile.resume && (
            <a className="secondary" href={asset(profile.resume)} download>
              Download CV <Download size={18} />
            </a>
          )}
          <a className="secondary" href="#contact">
            Contact me <ArrowUpRight size={18} />
          </a>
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
