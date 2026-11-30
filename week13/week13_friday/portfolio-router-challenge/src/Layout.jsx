import { useEffect, useRef, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { profile } from './data.js'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about', label: 'About' },
  { to: '/projects', label: 'Projects' },
]

// Theme choice survives a refresh; falls back to the system setting.
function useTheme() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('router-challenge-theme')
      if (saved) return saved
    } catch {
      /* storage blocked */
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  })
  useEffect(() => {
    document.documentElement.dataset.theme = theme
    try {
      localStorage.setItem('router-challenge-theme', theme)
    } catch {
      /* ignore */
    }
  }, [theme])
  return [theme, () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))]
}

// Shared layout: NavBar + <Outlet /> + Footer. Every page renders inside it.
export default function Layout() {
  const [theme, toggleTheme] = useTheme()
  const { pathname } = useLocation()
  const mainRef = useRef(null)
  const first = useRef(true)

  // Client-side navigation does not reset scroll or focus on its own, so do it per route change.
  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo(0, 0)
    mainRef.current?.focus()
  }, [pathname])

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="bar">
        <NavLink to="/" end className="brand">
          {profile.initials}
        </NavLink>
        <nav aria-label="Primary">
          <ul>
            {links.map((l) => (
              <li key={l.to}>
                <NavLink to={l.to} end={l.end} className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
                  {l.label}
                </NavLink>
              </li>
            ))}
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
        <p>
          {profile.name} · Week 13 Friday code challenge · React Router v6
        </p>
      </footer>
    </>
  )
}
