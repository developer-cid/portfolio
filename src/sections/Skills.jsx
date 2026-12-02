import Section from '../components/Section';
import { Code2, Server, Database, Wrench } from 'lucide-react';
import { skills } from '../data/portfolio';

const icons = { frontend: Code2, backend: Server, data: Database, tools: Wrench };

export default function Skills() {
  return (
    <Section id="skills" eyebrow="02 / Expertise" title="My technical toolkit.">
      <div className="skills-grid">
        {skills.map((skill) => {
          const Icon = icons[skill.icon];
          return (
            <article className="panel skill" key={skill.title}>
              <Icon size={28} />
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <div className="tags">
                {skill.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </Section>
  );
}
