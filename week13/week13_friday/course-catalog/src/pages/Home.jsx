import { Link } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle.js'
import { courses } from '../data.js'

export default function Home() {
  usePageTitle('')
  const totalCredits = courses.reduce((sum, c) => sum + c.credits, 0)

  return (
    <>
      <section className="hero" aria-labelledby="welcome">
        <div>
          <h1 id="welcome">Welcome to the Course Catalog</h1>
          <p className="lead">
            Browse {courses.length} courses ({totalCredits} credits in total), read the details of each one and build your
            own list.
          </p>
          <p className="actions">
            <Link className="btn" to="/courses">
              Browse courses
            </Link>
            <Link className="btn ghost" to="/about">
              About this app
            </Link>
          </p>
        </div>
      </section>
    </>
  )
}
