import { useState } from 'react'

const SAMPLE = '{"id": 1, "title": "hello", "tags": ["a", "b"]}'

export default function Exercise3() {
  const [text, setText] = useState(SAMPLE)
  const [parsed, setParsed] = useState(null) // { ok, value }
  const [compare, setCompare] = useState(null)

  // JSON.parse(text): synchronous, works on a string you already have in memory. Invalid JSON throws a SyntaxError.
  function runParse() {
    try {
      setParsed({ ok: true, value: JSON.stringify(JSON.parse(text), null, 2) })
    } catch (e) {
      setParsed({ ok: false, value: `${e.name}: ${e.message}` })
    }
  }

  // response.json(): asynchronous, reads the response body stream and parses it. Same result as parsing the text yourself.
  async function runCompare() {
    setCompare({ loading: true })
    try {
      const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
      const copy = res.clone() // a body can only be read once, so read two copies
      const viaJson = await res.json() // recommended
      const viaParse = JSON.parse(await copy.text()) // works, but verbose and unnecessary
      setCompare({ same: JSON.stringify(viaJson) === JSON.stringify(viaParse), title: viaJson.title })
    } catch (e) {
      setCompare({ error: e.message })
    }
  }

  return (
    <section className="card" aria-labelledby="q3">
      <p className="eyebrow">Exercise 3</p>
      <h2 id="q3">
        What is the difference between <code>JSON.parse(text)</code> and <code>response.json()</code>?
      </h2>
      <details open>
        <summary>Show answer</summary>
        <p>
          <code>response.json()</code> is a Fetch API method that reads the response body stream and parses it as JSON. It returns a{' '}
          <strong>Promise</strong>.
        </p>
        <p>
          <code>JSON.parse(text)</code> is a <strong>synchronous</strong> method that parses a string you already have in memory.
        </p>
        <p>
          In a fetch workflow, use <code>await res.json()</code> (not <code>JSON.parse(await res.text())</code>), although that also
          works, it's verbose and unnecessary.
        </p>
      </details>

      <div className="demo">
        <h3>Live 1: JSON.parse on a string</h3>
        <label htmlFor="json-text">JSON text (try breaking it, for example delete a quote)</label>
        <textarea id="json-text" rows={3} value={text} onChange={(e) => setText(e.target.value)} />
        <button type="button" className="btn" onClick={runParse}>
          JSON.parse(text)
        </button>
        {parsed && (
          <pre className={parsed.ok ? 'out good-out' : 'out bad-out'} role="status">
            <code>{parsed.value}</code>
          </pre>
        )}
      </div>

      <div className="demo">
        <h3>Live 2: res.json() vs JSON.parse(await res.text())</h3>
        <button type="button" className="btn" onClick={runCompare}>
          Fetch post #1 both ways
        </button>
        <div role="status">
          {compare?.loading && <p>Loading...</p>}
          {compare?.error && <p className="error">Error: {compare.error}</p>}
          {compare?.same !== undefined && (
            <p>
              Both ways gave {compare.same ? 'the same' : 'different'} data: <em>"{compare.title}"</em>
            </p>
          )}
        </div>
      </div>
    </section>
  )
}
