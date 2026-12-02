import { ArrowDownRight, ArrowUpRight, Download } from 'lucide-react';

import { profile } from '../data/portfolio';
import { asset } from '../utils/asset';

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="eyebrow">
          {profile.title} · {profile.location}
        </p>

        <h1>
          Hi, I'm <span>{profile.name}.</span>
        </h1>

        <p className="intro">{profile.summary}</p>

        <div className="actions">
          <a className="primary" href="#projects">
            View projects
            <ArrowDownRight size={18} />
          </a>

          {profile.resume && (
            <a className="secondary" href={asset(profile.resume)} download>
              Download CV
              <Download size={18} />
            </a>
          )}

          <a className="secondary" href="#contact">
            Contact me
            <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="availability">
          <span className="availability-dot" aria-hidden="true" />

          <span>Open to new opportunities</span>
        </div>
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
