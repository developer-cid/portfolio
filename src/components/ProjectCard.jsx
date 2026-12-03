import { ArrowRight, ChevronDown } from 'lucide-react';
export default function ProjectCard({ project }) {
  return (
    <article className="project panel">
      <div className="project-art">
        <div className="diagram">
          {project.flow.map((step, i) => (
            <div className="diagram-step" key={step}>
              <span>{step}</span>
              {i < project.flow.length - 1 && <ArrowRight size={16} aria-hidden="true" />}
            </div>
          ))}
        </div>
        <small>Conceptual workflow · not a production screenshot</small>
      </div>
      <div className="project-body">
        <p className="eyebrow">{project.category}</p>
        <h3>{project.title}</h3>
        <p>{project.subtitle}</p>
        <div className="tags">
          {project.stack.map((item) => (
            <span key={item}>{item}</span>
          ))}
        </div>
        <details>
          <summary>
            View project details
            <ChevronDown size={18} />
          </summary>
          <div className="case-content">
            <h4>Problem</h4>
            <p>{project.problem}</p>
            <h4>My contribution</h4>
            <p>{project.contribution}</p>
          </div>
        </details>
      </div>
    </article>
  );
}
