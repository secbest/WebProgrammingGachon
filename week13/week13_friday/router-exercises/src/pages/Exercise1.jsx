import { Link } from 'react-router-dom'

export default function Exercise1() {
  // A plain anchor to the same document with a changed query string forces a real page load (what <a href> does in a
  // normal multi-page site). HashRouter is used here, so the demo link needs the "?full=1" to trigger that reload.
  const plainHref = `${window.location.pathname}?full=${Date.now() % 1000}#/ex2`

  return (
    <>
      <h1>React Router practice exercises</h1>
      <section className="qa" aria-labelledby="q1">
        <h2 id="q1">Exercise 1</h2>
        <p>
          What does <code>&lt;Link to="/profile"&gt;</code> do differently from <code>&lt;a href="/profile"&gt;</code> in a
          React SPA?
        </p>
        <details open>
          <summary>Show answer</summary>
          <p>
            <code>&lt;Link&gt;</code> uses React Router's history API to update the URL and re-render only the matched
            component: no full page reload, no network request, React state is preserved.
          </p>
          <p>
            <code>&lt;a href&gt;</code> causes a full browser navigation: a new HTTP request is sent, the entire page
            (including index.html) is re-fetched and re-parsed, and all React state is lost.
          </p>
        </details>
        <div className="demo">
          <h3>Try it</h3>
          <p>
            Press <strong>+1</strong> in the header a few times, then follow each link.
          </p>
          <ul>
            <li>
              <Link to="/ex2">Link to Exercise 2</Link>: the counter keeps its value.
            </li>
            <li>
              <a href={plainHref}>Plain anchor to Exercise 2</a>: the page reloads and the counter resets to 0.
            </li>
          </ul>
        </div>
      </section>
    </>
  )
}
