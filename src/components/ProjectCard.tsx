import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '../data/projects'
import { ProjectVisual } from './ProjectVisual'

type ProjectCardProps = {
  project: Project
  index: number
  total: number
}

export function ProjectCard({ project, index, total }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')
  const totalLabel = String(total).padStart(2, '0')

  if ('urlOnly' in project) {
    return (
      <article className={`project-card url-only-card reveal url-only-${index % 3}`}>
        <a className="url-only-link" href={project.url} target="_blank" rel="noreferrer" aria-label={project.url}>
          <span className="url-only-art" aria-hidden="true">
            <span className="url-only-index">PROJECT {number}</span>
            <ArrowUpRight size={30} />
          </span>
          <span className="url-only-address">
            <span>{project.url}</span>
            <ArrowUpRight size={18} />
          </span>
        </a>
      </article>
    )
  }

  return (
    <article className={`project-card reveal${index === 0 ? ' project-card-featured' : ''}${index === 1 ? ' project-card-wide' : ''}`}>
      <div className={`project-art art-${project.art}`} aria-hidden="true">
        <div className="art-topline"><span>{project.artLabel}</span><span>GK / {number}</span></div>
        <ProjectVisual art={project.art} />
        <div className="art-bottomline"><span>PROJECT STUDY</span><span>{number} / {totalLabel}</span></div>
      </div>
      <div className="project-card-content">
        <div className="project-top">
          <span className="project-number">PROJECT <b>{number}</b></span>
          <div className="project-links">
            {project.live && (
              <a href={project.live} target="_blank" rel="noreferrer" aria-label={`View ${project.name} live`} className="project-link-live">
                <ArrowUpRight size={18} />
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" aria-label={`View ${project.name} source`}>
                <Github size={18} />
              </a>
            )}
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
