import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '../data/projects'

type ProjectCardProps = {
  project: Project
}

export function ProjectCard({ project }: ProjectCardProps) {
  if ('urlOnly' in project) {
    return (
      <article className="project-card url-only-card reveal">
        <a className="url-only-link" href={project.url} target="_blank" rel="noreferrer" aria-label={project.url}>
          <span className="url-only-art" aria-hidden="true">
            <span className="project-orbit project-orbit-one" />
            <span className="project-orbit project-orbit-two" />
            <ArrowUpRight size={36} />
          </span>
          <span className="url-only-address">{project.url}</span>
        </a>
      </article>
    )
  }

  return (
    <article className="project-card reveal">
      <div className={`project-art art-${project.art}`} aria-hidden="true">
        <span className="project-art-label">{project.artLabel}</span>
        <span className="project-mark">{project.mark}</span>
        <span className="project-orbit project-orbit-one" />
        <span className="project-orbit project-orbit-two" />
      </div>
      <div className="project-card-content">
        <div className="project-top">
          <span>PROJECT {project.number}</span>
          <div className="project-links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" aria-label={`View ${project.name} live`}>
                <ArrowUpRight size={18} />
              </a>
            )}
            <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source`}>
              <Github size={18} />
            </a>
          </div>
        </div>
        <h3>{project.name}</h3>
        <p>{project.description}</p>
        <ul aria-label={`${project.name} technologies`}>
          {project.tech.map((item) => <li key={item}>{item}</li>)}
        </ul>
      </div>
    </article>
  )
}
