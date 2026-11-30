import { Link, useLocation } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle.js'

// <Route path="*">: rendered only when no other route matches. It has a link back home, as the challenge requires.
export default function NotFound() {
  usePageTitle('Page not found')
  const { pathname } = useLocation()

  return (
    <>
      <h1>404 · Page not found</h1>
      <p className="lead">There is nothing at {pathname}.</p>
      <p className="actions">
        <Link className="btn" to="/">
          ← Back to home
        </Link>
        <Link className="btn ghost" to="/courses">
          See courses
        </Link>
      </p>
    </>
  )
}
