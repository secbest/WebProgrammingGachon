import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle.js'
import { projects } from '../data.js'

export default function ProjectDetail() {
  const { id } = useParams() // from path="projects/:id"
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  const index = projects.findIndex((p) => p.id === id)
  const project = projects[index]
  usePageTitle(project ? project.title : 'Project not found')

  // useNavigate(-1) is the browser Back button. Opened directly there is no previous page, so fall back to the list.
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/projects'))

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(window.location.href)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      /* clipboard blocked */
    }
  }

  if (!project) {
    return (
      <>
        <h1>Project not found</h1>
        <p>No project has the id "{id}".</p>
        <p>
          <Link to="/projects">Back to all projects</Link>
        </p>
      </>
    )
  }

  const previous = projects[index - 1]
  const next = projects[index + 1]

  return (
    <article>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / <span aria-current="page">{project.title}</span>
      </nav>
      <h1>{project.title}</h1>
      <p className="meta">
        {project.category} · {project.year}
      </p>
      <p className="lead">{project.description}</p>

      <ul className="tags big-tags" aria-label="Technologies">
        {project.tags.map((t) => (
          <li key={t}>
            <Link to={`/projects?tech=${encodeURIComponent(t)}`}>{t}</Link>
          </li>
        ))}
      </ul>

      <p className="actions">
        <button type="button" className="btn ghost" onClick={goBack}>
          ← Back
        </button>
        {project.href && (
          <a className="btn" href={project.href} target="_blank" rel="noopener noreferrer">
            Visit site<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
        <button type="button" className="btn ghost" onClick={copyLink}>
          {copied ? 'Link copied!' : 'Copy link'}
        </button>
      </p>

      <nav className="pager" aria-label="More projects">
        {previous ? <Link to={`/projects/${previous.id}`}>← {previous.title}</Link> : <span />}
        {next ? <Link to={`/projects/${next.id}`}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  )
}
