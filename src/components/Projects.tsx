import Section from './Section'
import { projects, profile, type Project } from '../data'

function Card({ project }: { project: Project }) {
  const body = (
    <>
      <div className="card__top">
        <span className="card__icon" aria-hidden="true">
          {project.kind === 'product' ? 'Live product' : '</>'}
        </span>
        <span className="card__status">
          {project.wip && <span className="card__wip" title="Work in progress">WIP</span>}
          {project.href && <span className="card__arrow" aria-hidden="true">↗</span>}
        </span>
      </div>
      <h3>{project.name}</h3>
      <p>{project.description}</p>
      <ul className="card__tags">
        {project.tags.map((t) => <li key={t}>{t}</li>)}
      </ul>
    </>
  )

  return project.href ? (
    <a href={project.href} target="_blank" rel="noreferrer" className="card card--link">{body}</a>
  ) : (
    <div className="card">{body}</div>
  )
}

export default function Projects() {
  const github = profile.socials.find((s) => s.label === 'GitHub')

  return (
    <Section id="projects" label="03" title="Selected projects">
      <div className="projects">
        {projects.map((p) => <Card key={p.name} project={p} />)}
      </div>
      {github && (
        <p className="projects__more">
          More on <a href={github.href} target="_blank" rel="noreferrer">GitHub ↗</a>
        </p>
      )}
    </Section>
  )
}
