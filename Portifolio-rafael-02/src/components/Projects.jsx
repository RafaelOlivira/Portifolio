import { projects } from '../data/portfolio.js';

function Project({ project, index }) {
  return (
    <article
      className={`project-entry project-entry-${project.id}${project.featured ? ' project-entry-featured' : ''}`}
      aria-labelledby={`project-${project.id}`}
    >
      {project.previousProject && (
        <p className="project-connection">
          Evolução de <a href={`#project-${project.previousProject.id}`}>{project.previousProject.name}</a>
          <span aria-hidden="true"> — do desktop à web</span>
        </p>
      )}
      <header className="project-heading">
        <p className="project-eyebrow">
          {String(index + 1).padStart(2, '0')}
          <span>{project.identification}</span>
        </p>
        <h3 id={`project-${project.id}`}>{project.name}</h3>
      </header>
      <div className="project-body">
        <dl className="project-summary">
          <div>
            <dt>Problema</dt>
            <dd>{project.problem}</dd>
          </div>
          <div>
            <dt>Solução</dt>
            <dd>
              {(project.solution ?? [project.description]).map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </dd>
          </div>
        </dl>
        <ul className="project-technologies" aria-label={`Tecnologias de ${project.name}`}>
          {project.technologies.map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-links">
          {project.links.map((link) => (
            <a
              className="text-link"
              key={link.url}
              href={link.url}
              aria-label={`${link.label === 'GitHub' ? 'Ver no GitHub' : ` ${link.label}`} — ${project.name} (abre em nova aba)`}
              target="_blank"
              rel="noopener noreferrer"
            >
              {link.label === 'GitHub' ? 'Ver no GitHub' : `${link.label}`}
              <span aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <div className="projects-list">
      {projects.map((project, index) => (
        <Project key={project.id} project={project} index={index} />
      ))}
    </div>
  );
}