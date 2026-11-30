import { NavLink, Outlet } from 'react-router-dom'

export function SubHome() {
  return <p>Index route: the default child, shown at /ex4.</p>
}

export function SubPage({ name }) {
  return (
    <p>
      {name}: a child route. Its element appears where the layout puts <code>&lt;Outlet /&gt;</code>.
    </p>
  )
}

export default function Exercise4() {
  return (
    <>
      <h1>Exercise 4</h1>
      <section className="qa" aria-labelledby="q4">
        <h2 id="q4">What is &lt;Outlet /&gt;?</h2>
        <p>
          What is the purpose of the <code>&lt;Outlet /&gt;</code> component, and where does it go?
        </p>
        <details open>
          <summary>Show answer</summary>
          <p>
            <code>&lt;Outlet /&gt;</code> is a placeholder inside a parent (layout) component that tells React Router{' '}
            <em>where</em> to render the matched child route's element.
          </p>
          <p>
            It goes inside the layout component (for example, between a Navbar and a Footer). When the URL matches a child
            route, that child's component renders in place of <code>&lt;Outlet /&gt;</code>.
          </p>
        </details>
        <div className="demo">
          <h3>Try it</h3>
          <p>
            This box is a layout (<code>Exercise4</code>) with its own header, footer and an Outlet. Switch the child routes:
          </p>
          <div className="sub-layout">
            <header>Header (always shown)</header>
            <nav aria-label="Child routes">
              <NavLink to="/ex4" end>
                Index
              </NavLink>
              <NavLink to="page-a">Page A</NavLink>
              <NavLink to="page-b">Page B</NavLink>
            </nav>
            <div className="outlet-slot">
              <Outlet />
            </div>
            <footer>Footer (always shown)</footer>
          </div>
          <p className="meta">The whole app also uses this pattern: the top nav and the footer wrap an Outlet.</p>
        </div>
      </section>
    </>
  )
}
