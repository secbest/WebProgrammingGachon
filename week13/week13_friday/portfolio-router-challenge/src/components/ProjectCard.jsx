import { Link } from 'react-router-dom'

export default function ProjectCard({ project }) {
  return (
    <li className="card">
      <p className="meta">
        {project.category} · {project.year}
      </p>
      <h3>
        <Link to={`/projects/${project.id}`}>{project.title}</Link>
      </h3>
      <p>{project.summary}</p>
      <ul className="tags" aria-label="Technologies">
        {project.tags.map((t) => (
          <li key={t}>{t}</li>
        ))}
      </ul>
    </li>
  )
}
