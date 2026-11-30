import { useState } from 'react'
import { NavLink, Outlet, Route, Routes } from 'react-router-dom'
import Exercise1 from './pages/Exercise1.jsx'
import Exercise2, { ReviewDetail } from './pages/Exercise2.jsx'
import Exercise3, { Success } from './pages/Exercise3.jsx'
import Exercise4, { SubHome, SubPage } from './pages/Exercise4.jsx'

const links = [
  { to: '/', label: 'Exercise 1', end: true },
  { to: '/ex2', label: 'Exercise 2' },
  { to: '/ex3', label: 'Exercise 3' },
  { to: '/ex4', label: 'Exercise 4' },
]

// The layout itself is the answer to Exercise 4: shared nav + footer around an <Outlet />.
// Its counter state lives OUTSIDE the Outlet, so it survives <Link> navigation (Exercise 1 shows why that matters).
function Layout() {
  const [count, setCount] = useState(0)

  return (
    <>
      <header className="bar">
        <span className="brand">Router exercises</span>
        <nav aria-label="Exercises">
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
        <span className="counter">
          React state counter: <strong>{count}</strong>
          <button type="button" className="chip" onClick={() => setCount((c) => c + 1)}>
            +1
          </button>
        </span>
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="foot">
        <p>Week 13 Friday · React Router practice exercises 1 to 4</p>
      </footer>
    </>
  )
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Exercise1 />} />
        <Route path="ex2" element={<Exercise2 />} />
        <Route path="products/:productId/reviews/:reviewId" element={<ReviewDetail />} />
        <Route path="ex3" element={<Exercise3 />} />
        <Route path="success" element={<Success />} />
        <Route path="ex4" element={<Exercise4 />}>
          <Route index element={<SubHome />} />
          <Route path="page-a" element={<SubPage name="Page A" />} />
          <Route path="page-b" element={<SubPage name="Page B" />} />
        </Route>
        <Route path="*" element={<p>Not found. Use the nav above.</p>} />
      </Route>
    </Routes>
  )
}
