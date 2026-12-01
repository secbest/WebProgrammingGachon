import { useEffect, useMemo, useState } from 'react'
import { useFetch } from './hooks/useFetch.js'
import { PER_PAGE, isValidUsername, reposUrl } from './github.js'
import RepoCard from './components/RepoCard.jsx'

const RECENT_KEY = 'repo-explorer-recent'

function loadRecent() {
  try {
    const parsed = JSON.parse(localStorage.getItem(RECENT_KEY))
    return Array.isArray(parsed) ? parsed.slice(0, 5) : []
  } catch {
    return []
  }
}

export default function App() {
  const [input, setInput] = useState('')
  const [username, setUsername] = useState('') // what was actually searched: the request only runs on submit
  const [page, setPage] = useState(1)
  const [language, setLanguage] = useState('All') // bonus: language filter dropdown
  const [formError, setFormError] = useState('')
  const [recent, setRecent] = useState(loadRecent)

  // 1. text input  2. fetch ...repos?per_page=10&sort=updated  3. spinner  5. 404 message (all through useFetch)
  const { data: repos, loading, error, refetch } = useFetch(username ? reposUrl(username, page) : null)

  useEffect(() => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify(recent))
    } catch {
      /* storage blocked */
    }
  }, [recent])

  function search(name) {
    const trimmed = name.trim()
    if (!trimmed) {
      setFormError('Type a GitHub username first.')
      return
    }
    if (!isValidUsername(trimmed)) {
      setFormError('That is not a valid GitHub username (letters, digits and single hyphens only).')
      return
    }
    setFormError('')
    setInput(trimmed)
    setUsername(trimmed)
    setPage(1)
    setLanguage('All')
    setRecent((list) => [trimmed, ...list.filter((n) => n.toLowerCase() !== trimmed.toLowerCase())].slice(0, 5))
  }

  const languages = useMemo(
    () => ['All', ...[...new Set((repos ?? []).map((r) => r.language).filter(Boolean))].sort((a, b) => a.localeCompare(b))],
    [repos],
  )
  const visible = (repos ?? []).filter((r) => language === 'All' || r.language === language)

  return (
    <main className="page">
      <h1>GitHub Repository Explorer</h1>
      <p className="muted">Week 14 Monday practice challenge. Type a GitHub username to see their latest public repositories.</p>

      <form
        className="search"
        onSubmit={(e) => {
          e.preventDefault()
          search(input)
        }}
        noValidate
      >
        <label htmlFor="username">GitHub username</label>
        <div className="row">
          <input
            id="username"
            value={input}
            onChange={(e) => {
              setInput(e.target.value)
              setFormError('')
            }}
            placeholder="e.g. secbest"
            autoComplete="off"
            aria-invalid={Boolean(formError)}
            aria-describedby={formError ? 'username-error' : undefined}
          />
          <button type="submit" className="btn" disabled={loading}>
            {loading ? 'Searching…' : 'Search'}
          </button>
        </div>
        {formError && (
          <p id="username-error" className="error" role="alert">
            {formError}
          </p>
        )}
        {recent.length > 0 && (
          <p className="recent">
            Recent:{' '}
            {recent.map((name) => (
              <button key={name} type="button" className="chip" onClick={() => search(name)}>
                {name}
              </button>
            ))}
          </p>
        )}
      </form>

      {/* 3. loading spinner */}
      {loading && (
        <p className="spinner-row" role="status">
          <span className="spinner" aria-hidden="true" />
          Loading repositories for {username}…
        </p>
      )}

      {/* 5. error message for invalid usernames (404); network and rate-limit errors get their own text */}
      {error && (
        <div className="error-box" role="alert">
          <p className="error">
            {error.status === 404 ? `No GitHub user called "${username}" was found. Check the spelling and try again.` : error.message}
          </p>
          {error.status !== 404 && (
            <button type="button" className="btn ghost" onClick={refetch}>
              Try again
            </button>
          )}
        </div>
      )}

      {repos && (
        <section aria-label={`Repositories of ${username}`}>
          <div className="results-head">
            <h2>
              {username}
              <span className="muted"> · page {page}</span>
            </h2>
            {/* bonus: language filter dropdown */}
            <label className="inline">
              Language
              <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                {languages.map((l) => (
                  <option key={l} value={l}>
                    {l === 'All' ? 'All languages' : l}
                  </option>
                ))}
              </select>
            </label>
          </div>

          {repos.length === 0 ? (
            <p>
              {username} has no public repositories{page > 1 ? ' on this page' : ' yet'}.
            </p>
          ) : (
            <>
              <p className="muted" role="status">
                Showing {visible.length} of {repos.length} repositories on this page
              </p>
              {visible.length === 0 ? (
                <p>None of the repositories on this page use {language}.</p>
              ) : (
                <ul className="grid">
                  {visible.map((repo) => (
                    <RepoCard key={repo.id} repo={repo} />
                  ))}
                </ul>
              )}
            </>
          )}

          <nav className="pager" aria-label="Pages">
            <button type="button" className="btn ghost" disabled={page === 1} onClick={() => setPage((p) => p - 1)}>
              ← Previous
            </button>
            <button type="button" className="btn ghost" disabled={repos.length < PER_PAGE} onClick={() => setPage((p) => p + 1)}>
              Next →
            </button>
          </nav>
        </section>
      )}
    </main>
  )
}
