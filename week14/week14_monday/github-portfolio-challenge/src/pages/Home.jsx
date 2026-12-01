import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ErrorMessage, LanguageBar, Spinner } from '../components/Ui.jsx'
import RepoCard from '../components/RepoCard.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { usePageTitle } from '../usePageTitle.js'
import { PROFILE_NAME } from '../config.js'
import { reposUrl, userUrl } from '../github.js'

// Home: the GitHub profile, numbers worked out from the repo list, and the three most recently updated repos.
export default function Home() {
  usePageTitle('')
  const profile = useFetch(userUrl())
  const repos = useFetch(reposUrl())

  const summary = useMemo(() => {
    if (!repos.data) return null
    const counts = new Map()
    repos.data.forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1))
    return {
      languages: [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0])),
      stars: repos.data.reduce((sum, r) => sum + r.stargazers_count, 0),
    }
  }, [repos.data])

  const user = profile.data

  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        {profile.loading && <Spinner label="Loading profile…" />}
        {profile.error && <ErrorMessage message={profile.error.message} onRetry={profile.refetch} />}
        {user && (
          <>
            <img className="avatar-img" src={user.avatar_url} width="120" height="120" alt={`GitHub avatar of ${user.login}`} />
            <div>
              <p className="meta">@{user.login}</p>
              <h1 id="hero-title">{user.name ?? PROFILE_NAME}</h1>
              <p className="lead">{user.bio || 'Student developer. Every project below is fetched live from my GitHub account.'}</p>
              <p className="meta">
                <strong>{user.followers}</strong> followers · <strong>{user.following}</strong> following
              </p>
            </div>
          </>
        )}
      </section>

      {repos.loading && <Spinner label="Loading repositories…" />}
      {repos.error && <ErrorMessage message={repos.error.message} onRetry={repos.refetch} />}
      {repos.data && summary && (
        <>
          <dl className="stats" aria-label="At a glance">
            <div className="stat">
              <dt>Public repos</dt>
              <dd>{repos.data.length}</dd>
            </div>
            <div className="stat">
              <dt>Languages</dt>
              <dd>{summary.languages.length}</dd>
            </div>
            <div className="stat">
              <dt>Total stars</dt>
              <dd>{summary.stars}</dd>
            </div>
          </dl>

          <h2>Languages across my repos</h2>
          <LanguageBar entries={summary.languages} unit="repos" />

          <h2>Recently updated</h2>
          <ul className="grid">
            {repos.data.slice(0, 3).map((repo) => (
              <RepoCard key={repo.id} repo={repo} />
            ))}
          </ul>
          <p>
            <Link className="btn" to="/projects">
              All {repos.data.length} projects
            </Link>
          </p>
        </>
      )}
    </>
  )
}
