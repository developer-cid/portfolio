import Section from '../components/Section';
import { projects } from '../data/portfolio';
import ProjectCard from '../components/ProjectCard';
export default function Projects() {
  return (
    <Section id="projects" eyebrow="04 / Selected work" title="Problems worth solving.">
      <p className="lead">
        Selected engineering contributions and a planned learning project. Workflow diagrams are
        illustrative; no confidential source code or customer data is included.
      </p>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
