import { Link, useLocation } from 'react-router-dom'
import { usePageTitle } from '../usePageTitle.js'

// <Route path="*">: shown only when no other route matches. The URL stays as typed (no redirect).
export default function NotFound() {
  usePageTitle('Page not found')
  const { pathname } = useLocation()

  return (
    <>
      <h1>404 · Page not found</h1>
      <p className="lead">Nothing lives at {pathname}.</p>
      <p className="actions">
        <Link className="btn" to="/">
          Go home
        </Link>
        <Link className="btn ghost" to="/projects">
          Browse projects
        </Link>
      </p>
    </>
  )
}
