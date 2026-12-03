import Section from '../components/Section';
import { projects } from '../data/portfolio';
import ProjectCard from '../components/ProjectCard';
export default function Projects() {
  return (
    <Section id="projects" eyebrow="04 / Projects" title="Projects & contributions">
      <p className="lead">Some of the features and projects I worked on at OnePropertee.</p>
      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <p className="project-note">
        Workflow diagrams are illustrative. Project descriptions exclude confidential information.
      </p>
    </Section>
  );
}
