import { Link, useNavigate, useParams } from 'react-router-dom'
import { ErrorMessage, LanguageBar, Spinner } from '../components/Ui.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { usePageTitle } from '../usePageTitle.js'
import { commitsUrl, languagesUrl, repoUrl, shortDate, timeAgo } from '../github.js'

// /projects/:name: three requests with the same hook. The second and third only start once the repo itself loaded,
// because `useFetch(null)` does nothing (no commits for a repo that does not exist).
export default function ProjectDetail() {
  const { name } = useParams()
  const navigate = useNavigate()
  const repo = useFetch(repoUrl(name))
  const commits = useFetch(repo.data ? commitsUrl(name, 5) : null) // last 5 commits, as in the brief
  const languages = useFetch(repo.data ? languagesUrl(name) : null)
  usePageTitle(repo.data ? repo.data.name : 'Repository')

  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate('/projects'))

  if (repo.loading) return <Spinner label="Loading repository…" />

  if (repo.error?.status === 404) {
    return (
      <>
        <h1>Repository not found</h1>
        <p>There is no public repository called "{name}".</p>
        <p>
          <Link to="/projects">Back to all projects</Link>
        </p>
      </>
    )
  }
  if (repo.error) {
    return (
      <>
        <ErrorMessage message={repo.error.message} onRetry={repo.refetch} />
        <p>
          <Link to="/projects">Back to all projects</Link>
        </p>
      </>
    )
  }

  const r = repo.data
  const langEntries = languages.data ? Object.entries(languages.data).sort((a, b) => b[1] - a[1]) : []

  return (
    <article>
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link> / <Link to="/projects">Projects</Link> / <span aria-current="page">{r.name}</span>
      </nav>
      <h1>{r.name}</h1>
      <p className="lead">{r.description || 'This repository has no description yet.'}</p>

      <dl className="facts">
        <div>
          <dt>Stars</dt>
          <dd>{r.stargazers_count}</dd>
        </div>
        <div>
          <dt>Forks</dt>
          <dd>{r.forks_count}</dd>
        </div>
        <div>
          <dt>Open issues</dt>
          <dd>{r.open_issues_count}</dd>
        </div>
        <div>
          <dt>Created</dt>
          <dd>{shortDate(r.created_at)}</dd>
        </div>
        <div>
          <dt>Updated</dt>
          <dd>{timeAgo(r.updated_at)}</dd>
        </div>
      </dl>

      {r.topics?.length > 0 && (
        <ul className="tags big-tags" aria-label="Topics">
          {r.topics.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      )}

      <h2>Languages</h2>
      {languages.loading && <Spinner label="Loading languages…" />}
      {languages.error && <ErrorMessage message={languages.error.message} onRetry={languages.refetch} />}
      {languages.data && (langEntries.length > 0 ? <LanguageBar entries={langEntries} /> : <p className="meta">No code detected.</p>)}

      <h2>Last 5 commits</h2>
      {commits.loading && <Spinner label="Loading commits…" />}
      {commits.error && <ErrorMessage message={commits.error.message} onRetry={commits.refetch} />}
      {commits.data && (
        <ol className="commits">
          {commits.data.map((c) => (
            <li key={c.sha}>
              <a href={c.html_url} target="_blank" rel="noopener noreferrer">
                <code>{c.sha.slice(0, 7)}</code>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>{' '}
              {c.commit.message.split('\n')[0]}
              <br />
              <span className="meta">
                {c.commit.author?.name ?? 'Unknown author'} · {shortDate(c.commit.author?.date)}
              </span>
            </li>
          ))}
        </ol>
      )}

      <p className="actions">
        <button type="button" className="btn ghost" onClick={goBack}>
          ← Back
        </button>
        <a className="btn" href={r.html_url} target="_blank" rel="noopener noreferrer">
          View on GitHub<span className="sr-only"> (opens in a new tab)</span>
        </a>
        {r.homepage && (
          <a className="btn ghost" href={r.homepage} target="_blank" rel="noopener noreferrer">
            Live demo<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </p>
    </article>
  )
}
