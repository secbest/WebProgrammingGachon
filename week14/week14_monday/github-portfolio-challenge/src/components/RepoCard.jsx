import { Link } from 'react-router-dom'
import { languageColor, timeAgo } from '../github.js'

// ProjectCard from the brief: name, description, language badge, stars, forks, GitHub link, live demo link, topics.
export default function RepoCard({ repo }) {
  return (
    <li className="card">
      <p className="meta">
        {repo.language ? (
          <span className="lang-badge">
            <span className="dot" style={{ background: languageColor(repo.language) }} aria-hidden="true" />
            {repo.language}
          </span>
        ) : (
          <span>No language detected</span>
        )}
        {repo.fork && <span className="lang-badge">Fork</span>}
      </p>
      <h3>
        <Link to={`/projects/${repo.name}`}>{repo.name}</Link>
      </h3>
      <p className={repo.description ? undefined : 'meta'}>{repo.description || 'No description yet.'}</p>
      <p className="counts">
        <span>
          <span aria-hidden="true">★</span> {repo.stargazers_count}
          <span className="sr-only"> stars</span>
        </span>
        <span>
          <span aria-hidden="true">⑂</span> {repo.forks_count}
          <span className="sr-only"> forks</span>
        </span>
        <span className="meta">Updated {timeAgo(repo.updated_at)}</span>
      </p>
      {repo.topics?.length > 0 && (
        <ul className="tags" aria-label="Topics">
          {repo.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}
      <p className="card-links">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer">
          GitHub<span className="sr-only"> repository {repo.name} (opens in a new tab)</span>
        </a>
        {repo.homepage && (
          <a href={repo.homepage} target="_blank" rel="noopener noreferrer">
            Live demo<span className="sr-only"> of {repo.name} (opens in a new tab)</span>
          </a>
        )}
      </p>
    </li>
  )
}
