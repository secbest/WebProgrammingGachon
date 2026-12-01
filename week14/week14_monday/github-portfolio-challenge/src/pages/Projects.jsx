import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ErrorMessage, Spinner } from '../components/Ui.jsx'
import RepoCard from '../components/RepoCard.jsx'
import { useFetch } from '../hooks/useFetch.js'
import { usePageTitle } from '../usePageTitle.js'
import { reposUrl } from '../github.js'

const PAGE_SIZE = 9
const SORTS = {
  updated: { label: 'Recently updated', compare: (a, b) => new Date(b.updated_at) - new Date(a.updated_at) },
  name: { label: 'Name A to Z', compare: (a, b) => a.name.localeCompare(b.name) },
  stars: { label: 'Most stars', compare: (a, b) => b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name) },
}

// The brief: language filter (All | JavaScript | CSS | Python ... built from the data) using .filter on the repos array.
// Extras: search, sort and "Show more" paging, all kept in the URL except the paging.
export default function Projects() {
  usePageTitle('Projects')
  const { data: repos, loading, error, refetch } = useFetch(reposUrl())
  const [params, setParams] = useSearchParams()
  const [shown, setShown] = useState(PAGE_SIZE)
  const lang = params.get('lang') ?? 'All'
  const query = params.get('q') ?? ''
  const sort = SORTS[params.get('sort')] ? params.get('sort') : 'updated'

  function update(key, value, fallback) {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
    setShown(PAGE_SIZE) // a new filter starts again from the first page
  }

  const languages = useMemo(() => {
    const counts = new Map()
    ;(repos ?? []).forEach((r) => r.language && counts.set(r.language, (counts.get(r.language) ?? 0) + 1))
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  }, [repos])

  const matches = (repos ?? [])
    .filter((r) => lang === 'All' || r.language === lang)
    .filter((r) => `${r.name} ${r.description ?? ''}`.toLowerCase().includes(query.toLowerCase()))
    .sort(SORTS[sort].compare)
  const visible = matches.slice(0, shown)

  return (
    <>
      <h1>Projects</h1>
      {loading && <Spinner label="Loading repositories from GitHub…" />}
      {error && <ErrorMessage message={error.message} onRetry={refetch} />}

      {repos && (
        <>
          <div className="chips" role="group" aria-label="Filter by language">
            <button type="button" className="chip" aria-pressed={lang === 'All'} onClick={() => update('lang', 'All', 'All')}>
              All ({repos.length})
            </button>
            {languages.map(([name, count]) => (
              <button key={name} type="button" className="chip" aria-pressed={lang === name} onClick={() => update('lang', name, 'All')}>
                {name} ({count})
              </button>
            ))}
          </div>
          <div className="tools">
            <label>
              Search
              <input type="search" value={query} onChange={(e) => update('q', e.target.value, '')} placeholder="Name or description" />
            </label>
            <label>
              Sort
              <select value={sort} onChange={(e) => update('sort', e.target.value, 'updated')}>
                {Object.entries(SORTS).map(([key, s]) => (
                  <option key={key} value={key}>
                    {s.label}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <p className="meta" role="status">
            Showing {visible.length} of {matches.length} matching repositories ({repos.length} in total)
          </p>
          {matches.length === 0 ? (
            <p>No repositories match these filters.</p>
          ) : (
            <ul className="grid">
              {visible.map((repo) => (
                <RepoCard key={repo.id} repo={repo} />
              ))}
            </ul>
          )}
          {shown < matches.length && (
            <p>
              <button type="button" className="btn ghost" onClick={() => setShown((n) => n + PAGE_SIZE)}>
                Show more ({matches.length - shown} left)
              </button>
            </p>
          )}
        </>
      )}
    </>
  )
}
