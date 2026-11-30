import { usePageTitle } from '../usePageTitle.js'

export default function About() {
  usePageTitle('About')

  return (
    <>
      <h1>About</h1>
      <p className="lead">
        A small React app for the Week 13 Friday practice challenge. It shows how React Router turns one page into several
        routes without ever reloading.
      </p>
      <ul>
        <li>
          <code>/</code> home, <code>/courses</code> list, <code>/courses/:id</code> detail, <code>/about</code> and a
          catch-all 404 route
        </li>
        <li>
          The navbar uses <code>NavLink</code>, so the current page is highlighted
        </li>
        <li>
          <code>useParams</code> reads the course id; <code>useNavigate(-1)</code> powers the Back button
        </li>
        <li>
          Extras: search, credit filter and sort in the URL, a saved "My list" that survives a refresh, previous/next
          links and dark mode
        </li>
      </ul>
      <p className="meta">All course data is sample data written for this exercise.</p>
    </>
  )
}
