import { fullDate, timeAgo } from '../github.js'

// 4. repo card: name, description, stars, language, last updated.
// 6. the whole card is one link: clicking it opens the repository on GitHub (html_url) in a new tab.
export default function RepoCard({ repo }) {
  return (
    <li className="card">
      <a className="card-link" href={repo.html_url} target="_blank" rel="noopener noreferrer">
        <h3>
          {repo.name}
          <span className="sr-only"> (opens on GitHub in a new tab)</span>
        </h3>
        <p className={repo.description ? undefined : 'muted'}>{repo.description || 'No description yet.'}</p>
        <p className="counts">
          <span>
            <span aria-hidden="true">⭐</span> {repo.stargazers_count}
            <span className="sr-only"> stars</span>
          </span>
          {repo.language ? <span className="lang">{repo.language}</span> : <span className="muted">No language</span>}
        </p>
        <p className="muted small" title={fullDate(repo.updated_at)}>
          Updated {timeAgo(repo.updated_at)}
        </p>
      </a>
    </li>
  )
}
