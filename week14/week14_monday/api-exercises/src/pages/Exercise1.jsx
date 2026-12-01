import { useEffect, useState } from 'react'

// The CORRECT pattern from the answer: the effect callback is a normal function; the async work lives in an inner function.
function PostTitle() {
  const [title, setTitle] = useState('')
  const [status, setStatus] = useState('Loading…')

  useEffect(() => {
    async function load() {
      // inner async function
      try {
        const res = await fetch('https://jsonplaceholder.typicode.com/posts/1')
        if (!res.ok) throw new Error(`HTTP ${res.status}`)
        const post = await res.json()
        setTitle(post.title)
        setStatus('Loaded')
      } catch (e) {
        setStatus(`Error: ${e.message}`)
      }
    }
    load() // ...called immediately inside the effect
  }, [])

  return (
    <p role="status">
      <strong>{status}</strong>
      {title && <> · post title: "{title}"</>}
    </p>
  )
}

export default function Exercise1() {
  return (
    <section className="card" aria-labelledby="q1">
      <p className="eyebrow">Exercise 1</p>
      <h2 id="q1">Why can't you mark the useEffect callback itself as async?</h2>
      <details open>
        <summary>Show answer</summary>
        <p>
          An async function implicitly returns a <strong>Promise</strong>. React expects the effect callback to return either
          nothing (<code>undefined</code>) or a <strong>cleanup function</strong>. If React receives a Promise, it ignores it, which
          means your cleanup function never runs, causing memory leaks and potential "setState on an unmounted component"
          warnings. The fix: define an inner async function and call it immediately inside the effect.
        </p>
        <div className="two">
          <div>
            <p className="bad">Wrong</p>
            <pre>
              <code>{`useEffect(async () => {   // returns a Promise!
  const res = await fetch(url)
  setData(await res.json())
}, [])`}</code>
            </pre>
          </div>
          <div>
            <p className="good">Right</p>
            <pre>
              <code>{`useEffect(() => {
  async function load() {
    const res = await fetch(url)
    setData(await res.json())
  }
  load()
}, [])`}</code>
            </pre>
          </div>
        </div>
      </details>
      <div className="demo">
        <h3>Live: the correct pattern</h3>
        <PostTitle />
      </div>
    </section>
  )
}
