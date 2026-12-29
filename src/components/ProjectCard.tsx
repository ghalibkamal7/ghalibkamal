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
      <article className={`project-card reveal private-project-card private-project-${index % 3}`}>
        <div className="project-art private-project-art" aria-hidden="true">
          <div className="art-topline"><span>Live demo</span><span>GK / {number}</span></div>
          <div className={`project-visual private-project-visual private-visual-${index % 3}`}>
            <span className="private-visual-orbit" />
            <span className="private-visual-panel private-panel-back"><i /><i /><i /></span>
            <span className="private-visual-panel private-panel-front"><i /><i /><i /></span>
            <span className="private-visual-spark private-spark-one" />
            <span className="private-visual-spark private-spark-two" />
          </div>
          <div className="art-bottomline"><span>Live experience</span><span>{number} / {totalLabel}</span></div>
        </div>
        <div className="project-card-content">
          <div className="project-top">
            <span className="project-number">PROJECT <b>{number}</b></span>
            <div className="project-links">
              <a href={project.url} target="_blank" rel="noreferrer" aria-label={`Visit live demo ${project.url}`} className="project-link-live">
                <ArrowUpRight size={18} />
              </a>
            </div>
          </div>
          <h3>{project.domain}</h3>
          <p className="private-project-url">Live deployment · {project.url}</p>
        </div>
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
