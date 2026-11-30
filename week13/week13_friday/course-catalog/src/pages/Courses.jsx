import { useSearchParams } from 'react-router-dom'
import CourseCard from '../components/CourseCard.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { courses, creditOptions } from '../data.js'

// Extras on top of the plain list: search, credit filter and sort, all kept in the URL (useSearchParams)
// so a filtered view can be bookmarked or shared, e.g. #/courses?credits=3&sort=title
export default function Courses() {
  usePageTitle('Courses')
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''
  const credits = params.get('credits') ?? 'all'
  const sort = params.get('sort') ?? 'id'

  function update(key, value, fallback) {
    const next = new URLSearchParams(params)
    if (!value || value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { replace: true })
  }

  const visible = courses
    .filter((c) => credits === 'all' || c.credits === Number(credits))
    .filter((c) => `${c.title} ${c.instructor}`.toLowerCase().includes(query.toLowerCase()))
    .sort((a, b) => {
      if (sort === 'title') return a.title.localeCompare(b.title)
      if (sort === 'credits') return b.credits - a.credits || a.title.localeCompare(b.title)
      return a.id - b.id
    })

  const filtering = query || credits !== 'all' || sort !== 'id'

  return (
    <>
      <h1>Courses</h1>
      <div className="tools">
        <label>
          Search
          <input type="search" value={query} onChange={(e) => update('q', e.target.value, '')} placeholder="Title or instructor" />
        </label>
        <label>
          Credits
          <select value={credits} onChange={(e) => update('credits', e.target.value, 'all')}>
            <option value="all">All</option>
            {creditOptions.map((c) => (
              <option key={c} value={c}>
                {c} credits
              </option>
            ))}
          </select>
        </label>
        <label>
          Sort
          <select value={sort} onChange={(e) => update('sort', e.target.value, 'id')}>
            <option value="id">Catalog order</option>
            <option value="title">Title A to Z</option>
            <option value="credits">Most credits</option>
          </select>
        </label>
        {filtering && (
          <button type="button" className="chip" onClick={() => setParams({}, { replace: true })}>
            Clear filters
          </button>
        )}
      </div>

      <p className="meta" role="status">
        Showing {visible.length} of {courses.length} courses
      </p>
      {visible.length === 0 ? (
        <p>No courses match. Try clearing the filters.</p>
      ) : (
        <ul className="grid">
          {visible.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </ul>
      )}
    </>
  )
}
