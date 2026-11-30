import { useSearchParams } from 'react-router-dom'
import ProjectCard from '../components/ProjectCard.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { allTech, projects } from '../data.js'

// Beyond the brief: filter chips (tech), a search box and a sort order, all stored in the URL with useSearchParams
// (e.g. #/projects?tech=React&q=api&sort=newest) so any filtered view can be bookmarked or shared.
export default function Projects() {
  usePageTitle('Projects')
  const [params, setParams] = useSearchParams()
  const tech = params.get('tech') ?? 'All'
  const query = params.get('q') ?? ''
  const sort = params.get('sort') ?? 'newest'

  function update(key, value, fallback) {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const visible = projects
    .filter((p) => tech === 'All' || p.tags.includes(tech)) // filter by tech (.filter)
    .filter((p) => `${p.title} ${p.summary}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => (sort === 'newest' ? b.year - a.year : a.title.localeCompare(b.title)))

  return (
    <>
      <h1>Projects</h1>

      <div className="chips" role="group" aria-label="Filter by technology">
        {['All', ...allTech].map((t) => (
          <button key={t} type="button" className="chip" aria-pressed={t === tech} onClick={() => update('tech', t, 'All')}>
            {t}
          </button>
        ))}
      </div>

      <div className="tools">
        <label>
          Search
          <input type="search" value={query} onChange={(e) => update('q', e.target.value, '')} placeholder="Search projects" />
        </label>
        <label>
          Sort
          <select value={sort} onChange={(e) => update('sort', e.target.value, 'newest')}>
            <option value="newest">Newest first</option>
            <option value="title">Title A to Z</option>
          </select>
        </label>
      </div>

      <p className="meta" role="status">
        Showing {visible.length} of {projects.length} projects
      </p>
      {visible.length === 0 ? (
        <p>No projects match. Try clearing the filters.</p>
      ) : (
        <ul className="grid">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </ul>
      )}
    </>
  )
}
