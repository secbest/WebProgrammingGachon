import { Link } from 'react-router-dom'
import SaveButton from '../components/SaveButton.jsx'
import { useSaved } from '../SavedContext.jsx'
import { usePageTitle } from '../usePageTitle.js'
import { courses } from '../data.js'

export default function MyList() {
  usePageTitle('My list')
  const { savedIds, clear } = useSaved()
  const saved = courses.filter((c) => savedIds.includes(c.id))
  const totalCredits = saved.reduce((sum, c) => sum + c.credits, 0) // derived from state, never stored

  return (
    <>
      <h1>My list</h1>
      {saved.length === 0 ? (
        <p>
          Nothing saved yet. <Link to="/courses">Browse the courses</Link> and press "Add to my list".
        </p>
      ) : (
        <>
          <p className="lead" role="status">
            {saved.length} {saved.length === 1 ? 'course' : 'courses'} · {totalCredits} credits in total
          </p>
          <ul className="grid">
            {saved.map((c) => (
              <li key={c.id} className="card">
                <p className="meta">
                  {c.credits} credits · {c.instructor}
                </p>
                <h3>
                  <Link to={`/courses/${c.id}`}>{c.title}</Link>
                </h3>
                <p className="row">
                  <SaveButton course={c} className="chip" />
                </p>
              </li>
            ))}
          </ul>
          <p>
            <button type="button" className="btn ghost" onClick={clear}>
              Clear my list
            </button>
          </p>
        </>
      )}
    </>
  )
}
