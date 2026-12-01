import { useState } from 'react'

const TESTS = [
  { label: 'A normal JSON response', url: 'https://jsonplaceholder.typicode.com/posts/1' },
  { label: 'A missing resource (404)', url: 'https://jsonplaceholder.typicode.com/posts/9999' },
  { label: 'HTTP 200, but the body is HTML, not JSON', url: 'data:text/html,<h1>Hello</h1>' },
]

// Answer, applied: log the status and content-type, check res.ok before parsing, then check the content-type too.
async function inspect(url) {
  const res = await fetch(url)
  const status = res.status // e.g. 200, 404, 500
  const contentType = res.headers.get('content-type') // e.g. "application/json"
  console.log(status, contentType)

  let outcome
  if (!res.ok) outcome = `Stop: HTTP error ${status} (res.ok is false), so the body is not parsed.`
  else if (!contentType || !contentType.includes('application/json')) outcome = `Stop: expected JSON but the server sent "${contentType}". res.json() would throw.`
  else {
    const data = await res.json()
    outcome = `Parsed OK: ${JSON.stringify(data).slice(0, 60)}...`
  }
  return { status, ok: res.ok, contentType, outcome }
}

export default function Exercise4() {
  const [results, setResults] = useState({})
  const [running, setRunning] = useState(null)

  async function run(test) {
    setRunning(test.url)
    try {
      const r = await inspect(test.url)
      setResults((prev) => ({ ...prev, [test.url]: r }))
    } catch (e) {
      setResults((prev) => ({ ...prev, [test.url]: { error: e.message } }))
    } finally {
      setRunning(null)
    }
  }

  return (
    <section className="card" aria-labelledby="q4">
      <p className="eyebrow">Exercise 4</p>
      <h2 id="q4">Your fetch succeeds (HTTP 200) but the data looks wrong</h2>
      <p>
        You add a <code>console.log</code> and see the response body. How would you check the status code and content-type
        programmatically?
      </p>
      <details open>
        <summary>Show answer</summary>
        <pre>
          <code>{`const res = await fetch('/api/data')
console.log(res.status)                       // e.g. 200, 404, 500
console.log(res.headers.get('content-type'))  // e.g. "application/json"
if (!res.ok) throw new Error(\`HTTP error: \${res.status}\`)
const data = await res.json()`}</code>
        </pre>
        <p>
          <code>res.ok</code> is <code>true</code> for status codes 200–299. Always check it before parsing.
        </p>
      </details>

      <div className="demo">
        <h3>Live: inspect three responses</h3>
        <ul className="tests">
          {TESTS.map((test) => {
            const r = results[test.url]
            return (
              <li key={test.url}>
                <button type="button" className="btn ghost" onClick={() => run(test)} disabled={running === test.url}>
                  {running === test.url ? 'Fetching...' : test.label}
                </button>
                <div role="status">
                  {r?.error && <p className="error">Network error: {r.error}</p>}
                  {r?.status !== undefined && (
                    <dl className="inspect">
                      <div>
                        <dt>res.status</dt>
                        <dd>{r.status}</dd>
                      </div>
                      <div>
                        <dt>res.ok</dt>
                        <dd>{String(r.ok)}</dd>
                      </div>
                      <div>
                        <dt>content-type</dt>
                        <dd>{r.contentType ?? 'none'}</dd>
                      </div>
                    </dl>
                  )}
                  {r?.outcome && <p className="outcome">{r.outcome}</p>}
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
