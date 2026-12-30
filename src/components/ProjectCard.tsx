import { ArrowUpRight, Github } from 'lucide-react'
import type { Project } from '../data/projects'

type ProjectCardProps = {
  project: Project
  index: number
  total: number
}

const BADGE_COLORS = ['pill-coral', 'pill-amber', 'pill-indigo', 'pill-emerald']

export function ProjectCard({ project, index, total }: ProjectCardProps) {
  const number = String(index + 1).padStart(2, '0')
  const badgeClass = BADGE_COLORS[index % BADGE_COLORS.length]

  if ('urlOnly' in project) {
    return (
      <article className="reel-project-card reveal">
        <div className="reel-project-top">
          <span className="reel-project-metric">Live</span>
          <span className={`micro-pill ${badgeClass}`}>Deployment</span>
        </div>
        <h3 className="reel-project-title">{project.domain}</h3>
        <p className="reel-project-desc">Live web deployment shipped and hosted in production.</p>
        <div className="reel-project-tags">
          <span>Web App</span>
          <span>Production</span>
          <span>{number} / {String(total).padStart(2, '0')}</span>
        </div>
        <div className="reel-project-actions">
          <a href={project.url} target="_blank" rel="noreferrer" className="reel-btn-primary">
            Open app <ArrowUpRight size={15} />
          </a>
        </div>
      </article>
    )
  }

  const categoryLabel =
    project.category === 'fullstack' ? 'Full-Stack' :
    project.category === 'games' ? '3D & Games' :
    'AI & Tools'

  return (
    <article className="reel-project-card reveal">
      <div className="reel-project-top">
        <span className="reel-project-metric">{number}</span>
        <span className={`micro-pill ${badgeClass}`}>{categoryLabel}</span>
      </div>
      <h3 className="reel-project-title">{project.name}</h3>
      <p className="reel-project-desc">{project.description}</p>
      <div className="reel-project-tags" aria-label={`${project.name} technologies`}>
        {project.tech.map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <div className="reel-project-actions">
        {project.live && (
          <a href={project.live} target="_blank" rel="noreferrer" className="reel-btn-primary">
            Try live demo <ArrowUpRight size={15} />
          </a>
        )}
        {project.repo && (
          <a href={project.repo} target="_blank" rel="noreferrer" className="reel-btn-ghost">
            <Github size={15} /> Source
          </a>
        )}
      </div>
    </article>
  )
}
