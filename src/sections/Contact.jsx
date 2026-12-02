import Section from '../components/Section';
import { Mail, Github, Linkedin } from 'lucide-react';
import { profile } from '../data/portfolio';
export default function Contact() {
  return (
    <Section id="contact" eyebrow="06 / Contact" title="Let's build something useful.">
      <p className="lead">Open to full-stack JavaScript development opportunities.</p>
      <div className="actions">
        <a className="primary" href={`mailto:${profile.email}`}>
          <Mail size={18} /> Email me
        </a>
        {profile.github && (
          <a className="secondary" href={profile.github}>
            <Github size={18} /> GitHub
          </a>
        )}
        {profile.linkedin && (
          <a className="secondary" href={profile.linkedin}>
            <Linkedin size={18} /> LinkedIn
          </a>
        )}
      </div>
    </Section>
  );
}
