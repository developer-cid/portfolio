import { education } from '../data/portfolio';
import Section from '../components/Section';
export default function Education() {
  return (
    <Section id="education" eyebrow="05 / Education" title="Education">
      <div className="panel education">
        <h3>{education.degree}</h3>
        <p>{education.school} · {education.period}</p>
      </div>
    </Section>
  );
}
