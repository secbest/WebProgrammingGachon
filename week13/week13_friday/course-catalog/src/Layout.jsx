import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { useSaved } from './SavedContext.jsx'

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('course-catalog-theme')
      if (saved) return saved
    } catch {
      /* storage blocked */
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('course-catalog-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

export default function Layout() {
  const [theme, toggleTheme] = useTheme()
  const { savedIds } = useSaved()
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus()
  }, [pathname])

  // Bonus requirement: the Navbar highlights the active link (NavLink adds aria-current="page" + our "active" class).
  const cls = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar">
        <NavLink to="/" end className="brand">
          Course Catalog
        </NavLink>
        <nav aria-label="Primary">
          <ul>
            <li>
              <NavLink to="/" end className={cls}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/courses" className={cls}>
                Courses
              </NavLink>
            </li>
            <li>
              <NavLink to="/about" className={cls}>
                About
              </NavLink>
            </li>
            <li>
              <NavLink to="/my-list" className={cls}>
                My list <span className="badge" aria-label={`${savedIds.length} saved`}>{savedIds.length}</span>
              </NavLink>
            </li>
          </ul>
        </nav>
        <button type="button" className="toggle" aria-pressed={theme === 'dark'} onClick={toggleTheme}>
          {theme === 'dark' ? '☀️ Light' : '🌙 Dark'}
        </button>
      </header>
      <main id="main" ref={mainRef} tabIndex={-1}>
        <Outlet />
      </main>
      <footer className="foot">
        <p>Week 13 Friday practice challenge · Course Catalog · React Router v6 · sample data</p>
      </footer>
    </>
  )
}
