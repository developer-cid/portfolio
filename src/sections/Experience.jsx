import Section from '../components/Section';
import { experience } from '../data/portfolio';
export default function Experience() {
  return (
    <Section id="experience" eyebrow="03 / Career" title="Experience that builds on itself.">
      <div className="timeline">
        {experience.map((job) => (
          <article key={job.company} className="job">
            <p className="period">{job.period}</p>
            <div>
              <h3>{job.role}</h3>
              <p className="company">{job.company}</p>
              <ul>
                {job.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>
    </Section>
  );
}
