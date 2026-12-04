import { profile } from '../data/portfolio';
import Section from '../components/Section';

export default function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="About me">
      {profile.about.map((paragraph) => (
        <p className="lead" key={paragraph}>{paragraph}</p>
      ))}
    </Section>
  );
}
