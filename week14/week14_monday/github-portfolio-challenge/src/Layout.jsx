import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { USERNAME } from './config.js'

function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('gh-portfolio-theme')
      if (saved) return saved
    } catch {
      /* storage blocked */
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('gh-portfolio-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

export default function Layout() {
  const [theme, toggleTheme] = useTheme()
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

  const cls = ({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar">
        <NavLink to="/" end className="brand">
          @{USERNAME}
        </NavLink>
        <nav aria-label="Primary">
          <ul>
            <li>
              <NavLink to="/" end className={cls}>
                Home
              </NavLink>
            </li>
            <li>
              <NavLink to="/projects" className={cls}>
                Projects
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
        <p>Week 14 Monday code challenge · GitHub API portfolio · data fetched live from api.github.com</p>
      </footer>
    </>
  )
}
