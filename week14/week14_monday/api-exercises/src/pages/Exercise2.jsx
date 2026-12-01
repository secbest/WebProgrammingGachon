import { useEffect, useState } from 'react'

// The component from the answer: fetch a post when it mounts, show the title or an error message,
// with an AbortController cleanup. `id` is a small extra so the demo can also show the error path.
function PostDetail({ id }) {
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    setLoading(true)
    setError(null)
    setPost(null)

    const load = async () => {
      try {
        const res = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, { signal: controller.signal })
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const data = await res.json()
        setPost(data)
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        if (!controller.signal.aborted) setLoading(false)
      }
    }
    load()

    return () => controller.abort() // cleanup: cancel the request if the component unmounts or id changes
  }, [id])

  if (loading) return <p role="status">Loading...</p>
  if (error) return <p className="error">Error: {error}</p>
  return <h3 className="post-title">{post.title}</h3>
}

export default function Exercise2() {
  const [id, setId] = useState(1)

  return (
    <section className="card" aria-labelledby="q2">
      <p className="eyebrow">Exercise 2</p>
      <h2 id="q2">Fetch post #1 from JSONPlaceholder</h2>
      <p>Write a component that fetches post #1 from JSONPlaceholder when it mounts, and shows the title or an error message.</p>
      <details open>
        <summary>Show answer</summary>
        <pre>
          <code>{`function PostDetail() {
  const [post, setPost]       = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError]     = useState(null)

  useEffect(() => {
    const controller = new AbortController()
    const load = async () => {
      try {
        const res = await fetch(
          'https://jsonplaceholder.typicode.com/posts/1',
          { signal: controller.signal }
        )
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`)
        const data = await res.json()
        setPost(data)
      } catch (e) {
        if (e.name !== 'AbortError') setError(e.message)
      } finally {
        setLoading(false)
      }
    }
    load()
    return () => controller.abort()
  }, [])

  if (loading) return <p>Loading...</p>
  if (error)   return <p>Error: {error}</p>
  return <h2>{post.title}</h2>
}`}</code>
        </pre>
      </details>
      <div className="demo">
        <h3>Live</h3>
        <label>
          Post to fetch{' '}
          <select value={id} onChange={(e) => setId(Number(e.target.value))}>
            <option value={1}>Post #1</option>
            <option value={2}>Post #2</option>
            <option value={9999}>Post #9999 (does not exist: shows the error path)</option>
          </select>
        </label>
        <PostDetail id={id} />
      </div>
    </section>
  )
}
